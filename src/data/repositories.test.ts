import 'fake-indexeddb/auto'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createEmptyDayProgress, type BackupManifest, type TestAttempt } from '@/domain'
import { SecondTakeDB } from './db'
import {
  clearAudioOnly,
  getAllProgress,
  getDayProgress,
  getMeta,
  getRecording,
  passDayAtomically,
  replaceAllProgress,
  saveRecording,
  setMeta,
  upsertDraft,
} from './repositories'

let testDb: SecondTakeDB
let dbCounter = 0

beforeEach(() => {
  dbCounter += 1
  testDb = new SecondTakeDB(`second-take-test-${dbCounter}`)
})

afterEach(async () => {
  testDb.close()
  await testDb.delete()
})

describe('Dexie repositories', () => {
  it('passDayAtomically persists passed status and passedAt without wiping existing drafts or pins', async () => {
    const pinned = [
      'I would hold off on',
      'My main concern is that',
      'at this stage',
    ]

    await upsertDraft(
      1,
      {
        take1Text: 'Maybe we should wait on the extra features.',
        take2Text:
          'I would hold off on the extra features. My main concern is that we slip at this stage.',
        pinnedPhrases: pinned,
        selfChecks: [true, true, false],
        futureNote: 'Lead with the recommendation sooner.',
      },
      testDb,
    )

    const attempts: TestAttempt[] = [
      {
        attemptNumber: 1,
        score: 5,
        total: 6,
        passed: false,
        missedIds: ['d1-t4'],
        completedAt: '2026-12-22T18:10:00.000Z',
      },
      {
        attemptNumber: 2,
        score: 6,
        total: 6,
        passed: true,
        missedIds: [],
        completedAt: '2026-12-22T18:12:00.000Z',
      },
    ]

    const result = await passDayAtomically(1, attempts, testDb)
    expect(result.status).toBe('passed')
    expect(result.passedAt).not.toBeNull()

    const persisted = await getDayProgress(1, testDb)
    expect(persisted).toBeDefined()
    expect(persisted?.status).toBe('passed')
    expect(persisted?.passedAt).toBe(result.passedAt)
    expect(persisted?.take1Text).toBe('Maybe we should wait on the extra features.')
    expect(persisted?.take2Text).toBe(
      'I would hold off on the extra features. My main concern is that we slip at this stage.',
    )
    expect(persisted?.pinnedPhrases).toEqual(pinned)
    expect(persisted?.selfChecks).toEqual([true, true, false])
    expect(persisted?.futureNote).toBe('Lead with the recommendation sooner.')
    expect(persisted?.testAttempts).toEqual(attempts)
  })

  it('clearAudioOnly removes all recording blobs while leaving progress and meta untouched', async () => {
    await upsertDraft(
      1,
      { take1Text: 'Keep this text safe.', pinnedPhrases: ['at this stage'] },
      testDb,
    )
    await setMeta('lastBackupAt', '2026-12-22T18:00:00.000Z', testDb)

    const sampleBlob = new Blob([new Uint8Array([1, 2, 3, 4])], {
      type: 'audio/webm;codecs=opus',
    })
    await saveRecording(
      1,
      1,
      { blob: sampleBlob, mimeType: 'audio/webm;codecs=opus', durationSec: 42 },
      testDb,
    )
    await saveRecording(
      1,
      2,
      { blob: sampleBlob, mimeType: 'audio/webm;codecs=opus', durationSec: 51 },
      testDb,
    )

    expect(await getRecording(1, 1, testDb)).toBeDefined()
    expect(await getRecording(1, 2, testDb)).toBeDefined()

    await clearAudioOnly(testDb)

    expect(await getRecording(1, 1, testDb)).toBeUndefined()
    expect(await getRecording(1, 2, testDb)).toBeUndefined()

    const progress = await getDayProgress(1, testDb)
    expect(progress?.take1Text).toBe('Keep this text safe.')
    expect(progress?.pinnedPhrases).toEqual(['at this stage'])
    expect(await getMeta('lastBackupAt', testDb)).toBe('2026-12-22T18:00:00.000Z')
  })

  it('replaceAllProgress atomically replaces stored progress from a Zod-validated backup manifest', async () => {
    await upsertDraft(1, { take1Text: 'Old day 1 draft.' }, testDb)
    await upsertDraft(2, { take1Text: 'Old day 2 draft.' }, testDb)

    const restoredDay1 = {
      ...createEmptyDayProgress(1, '2026-12-20T10:00:00.000Z'),
      status: 'passed' as const,
      take1Text: 'Restored take 1.',
      take2Text: 'Restored take 2.',
      passedAt: '2026-12-20T10:30:00.000Z',
    }
    const restoredDay3 = {
      ...createEmptyDayProgress(3, '2026-12-21T09:00:00.000Z'),
      status: 'in_progress' as const,
      take1Text: 'Restored day 3 draft.',
    }

    const manifest: BackupManifest = {
      version: 1,
      exportedAt: '2026-12-22T17:00:00.000Z',
      progress: [restoredDay3, restoredDay1],
    }

    await replaceAllProgress(manifest, testDb)

    const all = await getAllProgress(testDb)
    expect(all.map((record) => record.dayId)).toEqual([1, 3])
    expect(all[0]).toEqual(restoredDay1)
    expect(all[1]).toEqual(restoredDay3)
    expect(await getDayProgress(2, testDb)).toBeUndefined()
  })

  it('rejects malformed backup manifests without mutating existing progress', async () => {
    await upsertDraft(1, { take1Text: 'Must stay intact.' }, testDb)

    const invalidManifest = {
      version: 99,
      exportedAt: 'not-a-date',
      progress: [],
    } as unknown as BackupManifest

    await expect(replaceAllProgress(invalidManifest, testDb)).rejects.toThrow()

    const existing = await getDayProgress(1, testDb)
    expect(existing?.take1Text).toBe('Must stay intact.')
  })
})
