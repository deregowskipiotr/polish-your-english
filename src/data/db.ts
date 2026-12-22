import Dexie, { type Table } from 'dexie'
import type { DayProgress } from '@/domain'

export const DEFAULT_DB_NAME = 'second-take-db'

export type TakeNumber = 1 | 2

export interface RecordingRecord {
  dayId: number
  take: TakeNumber
  blob: Blob
  mimeType: string
  durationSec: number
  createdAt: string
}

export type MetaKey = 'lastBackupAt' | 'storagePersisted'

export interface MetaRecord {
  key: MetaKey
  value: string | boolean
}

export class SecondTakeDB extends Dexie {
  progress!: Table<DayProgress, number>
  recordings!: Table<RecordingRecord, [number, TakeNumber]>
  meta!: Table<MetaRecord, MetaKey>

  constructor(name = DEFAULT_DB_NAME) {
    super(name)

    this.version(1).stores({
      progress: 'dayId, status, updatedAt',
      recordings: '[dayId+take], dayId, createdAt',
      meta: 'key',
    })
  }
}

export const db = new SecondTakeDB()
