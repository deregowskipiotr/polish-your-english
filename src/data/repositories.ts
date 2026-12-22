import {
  BackupManifestSchema,
  DayProgressSchema,
  createEmptyDayProgress,
  type BackupManifest,
  type DayProgress,
  type TestAttempt,
} from '@/domain'
import {
  db,
  type MetaKey,
  type RecordingRecord,
  type SecondTakeDB,
  type TakeNumber,
} from './db'

export type DayProgressDraftPatch = Partial<
  Omit<DayProgress, 'dayId' | 'updatedAt'>
>

export interface SaveRecordingPayload {
  blob: Blob
  mimeType: string
  durationSec: number
  createdAt?: string
}

const persistenceAttempted = new WeakSet<SecondTakeDB>()

async function requestStoragePersistenceOnce(
  database: SecondTakeDB,
): Promise<void> {
  if (persistenceAttempted.has(database)) {
    return
  }
  persistenceAttempted.add(database)

  try {
    const existingFlag = await database.meta.get('storagePersisted')
    if (existingFlag?.value === true) {
      return
    }

    const storage =
      typeof navigator !== 'undefined' ? navigator.storage : undefined
    if (!storage || typeof storage.persist !== 'function') {
      return
    }

    const persisted = await storage.persist()
    await database.meta.put({ key: 'storagePersisted', value: persisted })
  } catch {
    // Persistence hint is best-effort and must never break local writes.
  }
}

export async function getAllProgress(
  database: SecondTakeDB = db,
): Promise<DayProgress[]> {
  return database.progress.orderBy('dayId').toArray()
}

export async function getDayProgress(
  dayId: number,
  database: SecondTakeDB = db,
): Promise<DayProgress | undefined> {
  return database.progress.get(dayId)
}

export async function upsertDraft(
  dayId: number,
  partial: DayProgressDraftPatch,
  database: SecondTakeDB = db,
): Promise<DayProgress> {
  const nowIso = new Date().toISOString()

  const saved = await database.transaction(
    'rw',
    database.progress,
    async () => {
      const existing = await database.progress.get(dayId)
      const base = existing ?? createEmptyDayProgress(dayId, nowIso)
      const nextStatus =
        partial.status ??
        (base.status === 'passed' ? 'passed' : 'in_progress')

      const nextRecord = DayProgressSchema.parse({
        ...base,
        ...partial,
        dayId,
        status: nextStatus,
        updatedAt: nowIso,
      })

      await database.progress.put(nextRecord)
      return nextRecord
    },
  )

  void requestStoragePersistenceOnce(database)
  return saved
}

export async function saveRecording(
  dayId: number,
  take: TakeNumber,
  payload: SaveRecordingPayload,
  database: SecondTakeDB = db,
): Promise<RecordingRecord> {
  const record: RecordingRecord = {
    dayId,
    take,
    blob: payload.blob,
    mimeType: payload.mimeType,
    durationSec: payload.durationSec,
    createdAt: payload.createdAt ?? new Date().toISOString(),
  }

  await database.recordings.put(record)
  void requestStoragePersistenceOnce(database)
  return record
}

export async function getRecording(
  dayId: number,
  take: TakeNumber,
  database: SecondTakeDB = db,
): Promise<RecordingRecord | undefined> {
  return database.recordings.get([dayId, take])
}

export async function getRecordingsForDay(
  dayId: number,
  database: SecondTakeDB = db,
): Promise<RecordingRecord[]> {
  return database.recordings.where('dayId').equals(dayId).toArray()
}

export async function deleteRecording(
  dayId: number,
  take: TakeNumber,
  database: SecondTakeDB = db,
): Promise<void> {
  await database.recordings.delete([dayId, take])
}

export async function passDayAtomically(
  dayId: number,
  testAttempts: ReadonlyArray<TestAttempt>,
  database: SecondTakeDB = db,
): Promise<DayProgress> {
  const nowIso = new Date().toISOString()

  const passedRecord = await database.transaction(
    'rw',
    database.progress,
    async () => {
      const existing = await database.progress.get(dayId)
      const base = existing ?? createEmptyDayProgress(dayId, nowIso)

      const nextRecord = DayProgressSchema.parse({
        ...base,
        dayId,
        status: 'passed',
        testAttempts: [...testAttempts],
        passedAt: base.passedAt ?? nowIso,
        updatedAt: nowIso,
      })

      await database.progress.put(nextRecord)
      return nextRecord
    },
  )

  void requestStoragePersistenceOnce(database)
  return passedRecord
}

export async function clearAudioOnly(
  database: SecondTakeDB = db,
): Promise<void> {
  await database.recordings.clear()
}

export async function replaceAllProgress(
  validatedManifest: BackupManifest,
  database: SecondTakeDB = db,
): Promise<void> {
  const parsed = BackupManifestSchema.parse(validatedManifest)

  await database.transaction('rw', database.progress, async () => {
    await database.progress.clear()
    if (parsed.progress.length > 0) {
      await database.progress.bulkPut(parsed.progress)
    }
  })

  void requestStoragePersistenceOnce(database)
}

export async function getMeta(
  key: MetaKey,
  database: SecondTakeDB = db,
): Promise<string | boolean | undefined> {
  const entry = await database.meta.get(key)
  return entry?.value
}

export async function setMeta(
  key: MetaKey,
  value: string | boolean,
  database: SecondTakeDB = db,
): Promise<void> {
  await database.meta.put({ key, value })
}
