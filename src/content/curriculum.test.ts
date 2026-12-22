import { describe, expect, it } from 'vitest'
import { DayContentSchema, TOTAL_DAYS } from '@/domain'
import { DAYS_CONTENT } from './index'

describe('30-day curriculum integrity', () => {
  it('validates all 30 days against DayContentSchema with unique IDs 1..30', () => {
    expect(DAYS_CONTENT).toHaveLength(TOTAL_DAYS)

    const ids = new Set<number>()

    for (const day of DAYS_CONTENT) {
      const parsed = DayContentSchema.safeParse(day)
      expect(
        parsed.success,
        `Day ${day.dayId} failed schema: ${parsed.success ? '' : JSON.stringify(parsed.error.issues)}`,
      ).toBe(true)

      expect(ids.has(day.dayId)).toBe(false)
      ids.add(day.dayId)
      expect(day.phrases.length).toBeGreaterThanOrEqual(5)
      expect(day.testBank.length).toBeGreaterThanOrEqual(6)
      expect(day.testBank.length).toBeLessThanOrEqual(10)
    }

    expect(Array.from(ids).sort((a, b) => a - b)).toEqual(
      Array.from({ length: TOTAL_DAYS }, (_, idx) => idx + 1),
    )
  })

  it('marks Days 7, 14, 21, 28 as review and Day 30 as retake', () => {
    for (const reviewDay of [7, 14, 21, 28]) {
      expect(DAYS_CONTENT[reviewDay - 1].dayType).toBe('review')
    }
    expect(DAYS_CONTENT[29].dayType).toBe('retake')
  })
})
