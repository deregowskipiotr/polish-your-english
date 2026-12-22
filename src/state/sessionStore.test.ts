import 'fake-indexeddb/auto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import * as repositories from '@/data/repositories'
import { SecondTakeDB } from '@/data/db'
import { useAppStore } from './appStore'
import { SESSION_DEBOUNCE_MS, useSessionStore } from './sessionStore'

let testDb: SecondTakeDB
let dbCounter = 0

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  dbCounter += 1
  testDb = new SecondTakeDB(`second-take-session-test-${dbCounter}`)
  useSessionStore.getState().reset()
  useAppStore.setState({ progress: [], isHydrated: false, isLoading: false, error: null })
})

afterEach(async () => {
  vi.restoreAllMocks()
  vi.useRealTimers()
  useSessionStore.getState().reset()
  testDb.close()
  await testDb.delete()
})

describe('sessionStore', () => {
  it('debounces rapid text edits into a single Dexie write', async () => {
    const upsertSpy = vi.spyOn(repositories, 'upsertDraft')

    await useSessionStore.getState().openDay(1, testDb)

    useSessionStore.getState().updateDraft({ take1Text: 'H' })
    useSessionStore.getState().updateDraft({ take1Text: 'He' })
    useSessionStore.getState().updateDraft({ take1Text: 'Hello' })
    useSessionStore.getState().updateDraft({ take1Text: 'Hello world' })

    expect(upsertSpy).not.toHaveBeenCalled()
    expect(useSessionStore.getState().saveStatus).toBe('saving')
    expect(useSessionStore.getState().draft?.take1Text).toBe('Hello world')

    await vi.advanceTimersByTimeAsync(SESSION_DEBOUNCE_MS)

    expect(upsertSpy).toHaveBeenCalledTimes(1)
    await vi.waitFor(() => {
      expect(useSessionStore.getState().saveStatus).toBe('saved')
    })

    const stored = await repositories.getDayProgress(1, testDb)
    expect(stored?.take1Text).toBe('Hello world')
    expect(stored?.status).toBe('in_progress')
  })

  it('flushes pending edits immediately on flushNow() before debounce elapses', async () => {
    const upsertSpy = vi.spyOn(repositories, 'upsertDraft')

    await useSessionStore.getState().openDay(1, testDb)
    useSessionStore.getState().updateDraft({
      take2Text: 'I would hold off on adding extra scope.',
      pinnedPhrases: ['I would hold off on'],
    })

    expect(upsertSpy).not.toHaveBeenCalled()

    await useSessionStore.getState().flushNow(testDb)

    expect(upsertSpy).toHaveBeenCalledTimes(1)
    expect(useSessionStore.getState().saveStatus).toBe('saved')

    const stored = await repositories.getDayProgress(1, testDb)
    expect(stored?.take2Text).toBe('I would hold off on adding extra scope.')
    expect(stored?.pinnedPhrases).toEqual(['I would hold off on'])

    // Advancing past the original debounce should not trigger a duplicate write
    await vi.advanceTimersByTimeAsync(SESSION_DEBOUNCE_MS * 2)
    expect(upsertSpy).toHaveBeenCalledTimes(1)
  })
})
