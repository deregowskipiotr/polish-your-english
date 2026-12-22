import { create } from 'zustand'
import {
  getDayProgress,
  upsertDraft,
  type DayProgressDraftPatch,
  type SecondTakeDB,
} from '@/data'
import { createEmptyDayProgress, type DayProgress } from '@/domain'
import { useAppStore } from './appStore'

export const SESSION_DEBOUNCE_MS = 500

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

export interface SessionStoreState {
  dayId: number | null
  draft: DayProgress | null
  saveStatus: SaveStatus
  lastError: string | null
  openDay: (dayId: number, database?: SecondTakeDB) => Promise<void>
  updateDraft: (
    partial: DayProgressDraftPatch,
    database?: SecondTakeDB,
  ) => void
  flushNow: (database?: SecondTakeDB) => Promise<DayProgress | null>
  syncSavedRecord: (record: DayProgress) => void
  reset: () => void
}

let pendingDayId: number | null = null
let pendingPatch: DayProgressDraftPatch | null = null
let pendingDatabase: SecondTakeDB | undefined
let debounceTimer: ReturnType<typeof setTimeout> | null = null
let activeFlushPromise: Promise<DayProgress | null> | null = null

function getPendingState(): {
  dayId: number | null
  patch: DayProgressDraftPatch | null
} {
  return { dayId: pendingDayId, patch: pendingPatch }
}

function clearDebounceTimer() {
  if (debounceTimer !== null) {
    clearTimeout(debounceTimer)
    debounceTimer = null
  }
}

export const useSessionStore = create<SessionStoreState>((set, get) => ({
  dayId: null,
  draft: null,
  saveStatus: 'idle',
  lastError: null,

  openDay: async (dayId, database) => {
    const currentDayId = get().dayId
    if (
      currentDayId !== null &&
      currentDayId !== dayId &&
      pendingPatch !== null
    ) {
      await get().flushNow(pendingDatabase)
    }

    pendingDatabase = database
    const existing = await getDayProgress(dayId, database)
    const draft = existing ?? createEmptyDayProgress(dayId)

    // Guard against stale async read if another day was opened meanwhile
    if (pendingDayId !== null && pendingDayId !== dayId) {
      return
    }

    set({
      dayId,
      draft,
      saveStatus: 'idle',
      lastError: null,
    })
  },

  updateDraft: (partial, database) => {
    const currentState = get()
    const targetDayId = currentState.dayId
    if (targetDayId === null || !currentState.draft) {
      return
    }

    if (database !== undefined) {
      pendingDatabase = database
    }

    const nowIso = new Date().toISOString()
    const nextStatus =
      partial.status ??
      (currentState.draft.status === 'passed' ? 'passed' : 'in_progress')

    const mergedDraft: DayProgress = {
      ...currentState.draft,
      ...partial,
      dayId: targetDayId,
      status: nextStatus,
      updatedAt: nowIso,
    }

    pendingDayId = targetDayId
    pendingPatch = {
      ...(pendingPatch ?? {}),
      ...partial,
    }

    set({
      draft: mergedDraft,
      saveStatus: 'saving',
      lastError: null,
    })

    clearDebounceTimer()
    debounceTimer = setTimeout(() => {
      debounceTimer = null
      void get().flushNow(pendingDatabase)
    }, SESSION_DEBOUNCE_MS)
  },

  flushNow: async (database) => {
    clearDebounceTimer()

    if (activeFlushPromise) {
      await activeFlushPromise
    }

    if (pendingDayId === null || pendingPatch === null) {
      return get().draft
    }

    const targetDayId = pendingDayId
    const patchToWrite = pendingPatch
    const targetDb = database ?? pendingDatabase

    pendingDayId = null
    pendingPatch = null

    set({ saveStatus: 'saving', lastError: null })

    const run = (async (): Promise<DayProgress | null> => {
      try {
        const saved = await upsertDraft(targetDayId, patchToWrite, targetDb)
        useAppStore.getState().syncDayRecord(saved)

        const latest = get()
        const pendingAfterWrite = getPendingState()
        const queuedPatch =
          pendingAfterWrite.dayId === targetDayId
            ? pendingAfterWrite.patch
            : null
        const hasNewerPending = queuedPatch !== null

        if (latest.dayId === targetDayId) {
          set({
            draft: queuedPatch ? { ...saved, ...queuedPatch } : saved,
            saveStatus: hasNewerPending ? 'saving' : 'saved',
            lastError: null,
          })
        }

        return saved
      } catch (err) {
        // Restore failed patch underneath any newer edits so nothing is dropped.
        const pendingOnError = getPendingState()
        if (
          pendingOnError.dayId === null ||
          pendingOnError.dayId === targetDayId
        ) {
          pendingDayId = targetDayId
          pendingPatch = {
            ...patchToWrite,
            ...(pendingOnError.patch ?? {}),
          }
        }
        set({
          saveStatus: 'error',
          lastError:
            err instanceof Error
              ? err.message
              : 'Failed to save draft locally.',
        })
        return null
      } finally {
        activeFlushPromise = null
      }
    })()

    activeFlushPromise = run
    return run
  },

  syncSavedRecord: (record) => {
    useAppStore.getState().syncDayRecord(record)
    set((state) =>
      state.dayId === record.dayId
        ? { draft: record, saveStatus: 'saved', lastError: null }
        : state,
    )
  },

  reset: () => {
    clearDebounceTimer()
    pendingDayId = null
    pendingPatch = null
    pendingDatabase = undefined
    activeFlushPromise = null
    set({
      dayId: null,
      draft: null,
      saveStatus: 'idle',
      lastError: null,
    })
  },
}))

export function attachSessionFlushListeners(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => undefined
  }

  const handleBlur = () => {
    void useSessionStore.getState().flushNow()
  }

  const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      void useSessionStore.getState().flushNow()
    }
  }

  window.addEventListener('blur', handleBlur)
  document.addEventListener('visibilitychange', handleVisibilityChange)

  return () => {
    window.removeEventListener('blur', handleBlur)
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
}
