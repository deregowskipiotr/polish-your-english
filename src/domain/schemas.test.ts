import { describe, expect, it } from 'vitest'
import { day01 } from '@/content/day-01'
import { day02 } from '@/content/day-02'
import {
  BackupManifestSchema,
  DayContentSchema,
  DayProgressSchema,
  countWords,
  createEmptyDayProgress,
} from './index'

describe('schemas and wordCounter', () => {
  it('validates seed days day-01 and day-02 against DayContentSchema', () => {
    expect(DayContentSchema.safeParse(day01).success).toBe(true)
    expect(DayContentSchema.safeParse(day02).success).toBe(true)
  })

  it('rejects invalid DayContent where correctIndex is out of bounds', () => {
    const invalid = {
      ...day01,
      testBank: day01.testBank.map((item, idx) =>
        idx === 0 ? { ...item, correctIndex: 99 } : item,
      ),
    }
    expect(DayContentSchema.safeParse(invalid).success).toBe(false)
  })

  it('validates DayProgress and BackupManifest schemas and rejects duplicates', () => {
    const empty = createEmptyDayProgress(1, '2026-12-22T18:00:00.000Z')
    expect(DayProgressSchema.safeParse(empty).success).toBe(true)

    const validManifest = {
      version: 1,
      exportedAt: '2026-12-22T18:00:00.000Z',
      progress: [empty],
    }
    expect(BackupManifestSchema.safeParse(validManifest).success).toBe(true)

    const duplicateManifest = {
      ...validManifest,
      progress: [empty, empty],
    }
    expect(BackupManifestSchema.safeParse(duplicateManifest).success).toBe(false)
  })

  it('counts words accurately across extra whitespace and newlines', () => {
    expect(countWords('')).toBe(0)
    expect(countWords('   \n\t  ')).toBe(0)
    expect(countWords('  I would\thold   off\non this. ')).toBe(6)
  })
})
