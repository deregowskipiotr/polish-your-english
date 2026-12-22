import { describe, expect, it } from 'vitest'
import {
  deriveAllDayStates,
  deriveDayState,
  getActiveDayId,
  isDayUnlocked,
} from './unlockRules'

describe('unlockRules', () => {
  it('unlocks only Day 1 as today on a fresh start', () => {
    const states = deriveAllDayStates([])

    expect(states).toHaveLength(30)
    expect(states[0]).toEqual({ dayId: 1, state: 'today' })
    expect(states[1]).toEqual({ dayId: 2, state: 'locked' })
    expect(states[29]).toEqual({ dayId: 30, state: 'locked' })
    expect(isDayUnlocked(1, [])).toBe(true)
    expect(isDayUnlocked(2, [])).toBe(false)
    expect(getActiveDayId([])).toBe(1)
  })

  it('derives passed, in_progress, and locked correctly mid-journey', () => {
    const progress = [
      { dayId: 1, status: 'passed' as const },
      { dayId: 2, status: 'passed' as const },
      { dayId: 3, status: 'passed' as const },
      { dayId: 4, status: 'in_progress' as const },
      // Guard: even if Day 6 claims in_progress without Day 5 passed, it stays locked
      { dayId: 6, status: 'in_progress' as const },
    ]

    expect(deriveDayState(1, progress)).toBe('passed')
    expect(deriveDayState(3, progress)).toBe('passed')
    expect(deriveDayState(4, progress)).toBe('in_progress')
    expect(deriveDayState(5, progress)).toBe('locked')
    expect(deriveDayState(6, progress)).toBe('locked')
    expect(getActiveDayId(progress)).toBe(4)
  })

  it('handles full 30-day completion cleanly', () => {
    const allPassed = Array.from({ length: 30 }, (_, index) => ({
      dayId: index + 1,
      status: 'passed' as const,
    }))

    const states = deriveAllDayStates(allPassed)
    expect(states.every((entry) => entry.state === 'passed')).toBe(true)
    expect(getActiveDayId(allPassed)).toBe(30)
  })
})
