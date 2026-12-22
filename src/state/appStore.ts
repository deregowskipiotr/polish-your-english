import { create } from 'zustand'
import { getAllProgress, type SecondTakeDB } from '@/data'
import type { DayProgress } from '@/domain'

export interface AppStoreState {
  progress: DayProgress[]
  isHydrated: boolean
  isLoading: boolean
  error: string | null
  hydrate: (database?: SecondTakeDB) => Promise<void>
  refresh: (database?: SecondTakeDB) => Promise<void>
  syncDayRecord: (record: DayProgress) => void
}

function upsertSorted(
  list: ReadonlyArray<DayProgress>,
  record: DayProgress,
): DayProgress[] {
  const next = list.filter((item) => item.dayId !== record.dayId)
  next.push(record)
  next.sort((a, b) => a.dayId - b.dayId)
  return next
}

export const useAppStore = create<AppStoreState>((set) => ({
  progress: [],
  isHydrated: false,
  isLoading: false,
  error: null,

  hydrate: async (database) => {
    set({ isLoading: true, error: null })
    try {
      const records = await getAllProgress(database)
      set({ progress: records, isHydrated: true, isLoading: false, error: null })
    } catch (err) {
      set({
        isHydrated: true,
        isLoading: false,
        error:
          err instanceof Error
            ? err.message
            : 'Unable to load local progress.',
      })
    }
  },

  refresh: async (database) => {
    set({ isLoading: true, error: null })
    try {
      const records = await getAllProgress(database)
      set({ progress: records, isHydrated: true, isLoading: false, error: null })
    } catch (err) {
      set({
        isLoading: false,
        error:
          err instanceof Error
            ? err.message
            : 'Unable to refresh local progress.',
      })
    }
  },

  syncDayRecord: (record) => {
    set((state) => ({
      progress: upsertSorted(state.progress, record),
    }))
  },
}))
