import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { parseHashRoute, useHashRoute } from './useHashRoute'

beforeEach(() => {
  window.history.replaceState(null, '', '#/')
})

describe('useHashRoute', () => {
  it('parses valid journey, day, and archive routes and falls back on invalid hashes', () => {
    expect(parseHashRoute('')).toEqual({ name: 'journey' })
    expect(parseHashRoute('#/')).toEqual({ name: 'journey' })
    expect(parseHashRoute('#/day/1/take1')).toEqual({
      name: 'day',
      dayId: 1,
      stage: 'take1',
    })
    expect(parseHashRoute('#/day/14/compare')).toEqual({
      name: 'day',
      dayId: 14,
      stage: 'compare',
    })
    expect(parseHashRoute('#/archive/3/recap')).toEqual({
      name: 'archive',
      dayId: 3,
      tab: 'recap',
    })

    // Out-of-range / unknown routes safely fall back to Journey
    expect(parseHashRoute('#/day/0/take1')).toEqual({ name: 'journey' })
    expect(parseHashRoute('#/day/31/take1')).toEqual({ name: 'journey' })
    expect(parseHashRoute('#/day/1/unknown')).toEqual({ name: 'journey' })
    expect(parseHashRoute('#/archive/1/take1')).toEqual({ name: 'journey' })
    expect(parseHashRoute('#/nonsense')).toEqual({ name: 'journey' })
  })

  it('blocks navigation into locked days by redirecting to #/', () => {
    window.history.replaceState(null, '', '#/day/2/take1')

    const { result } = renderHook(() => useHashRoute([], true))

    expect(result.current.route).toEqual({ name: 'journey' })
    expect(window.location.hash).toBe('#/')
  })

  it('allows unlocked days and blocks archive views for unpassed days', () => {
    const progress = [{ dayId: 1, status: 'passed' as const }]

    window.history.replaceState(null, '', '#/day/2/toolkit')
    const { result: dayResult } = renderHook(() =>
      useHashRoute(progress, true),
    )
    expect(dayResult.current.route).toEqual({
      name: 'day',
      dayId: 2,
      stage: 'toolkit',
    })

    act(() => {
      dayResult.current.navigate({ name: 'archive', dayId: 1, tab: 'compare' })
    })
    expect(dayResult.current.route).toEqual({
      name: 'archive',
      dayId: 1,
      tab: 'compare',
    })

    window.history.replaceState(null, '', '#/archive/2/compare')
    const { result: archiveGuard } = renderHook(() =>
      useHashRoute(progress, true),
    )
    expect(archiveGuard.current.route).toEqual({ name: 'journey' })
    expect(window.location.hash).toBe('#/')
  })
})
