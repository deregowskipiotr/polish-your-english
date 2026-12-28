import { useCallback, useEffect, useState } from 'react'
import {
  TOTAL_DAYS,
  deriveDayState,
  isDayUnlocked,
  type DayProgressSummary,
} from '@/domain'

export const SESSION_STAGES = [
  'take1',
  'toolkit',
  'take2',
  'compare',
  'test',
  'recap',
] as const

export type SessionStage = (typeof SESSION_STAGES)[number]

export const ARCHIVE_TABS = ['compare', 'toolkit', 'test', 'recap'] as const

export type ArchiveTab = (typeof ARCHIVE_TABS)[number]

export type AppRoute =
  | { name: 'journey' }
  | { name: 'day'; dayId: number; stage: SessionStage }
  | { name: 'archive'; dayId: number; tab: ArchiveTab }

const JOURNEY_ROUTE: AppRoute = { name: 'journey' }

function parseDayId(raw: string | undefined): number | null {
  if (!raw || !/^\d+$/.test(raw)) {
    return null
  }
  const value = Number(raw)
  if (!Number.isInteger(value) || value < 1 || value > TOTAL_DAYS) {
    return null
  }
  return value
}

function isSessionStage(value: string | undefined): value is SessionStage {
  return value !== undefined && (SESSION_STAGES as readonly string[]).includes(value)
}

function isArchiveTab(value: string | undefined): value is ArchiveTab {
  return value !== undefined && (ARCHIVE_TABS as readonly string[]).includes(value)
}

export function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '').trim()
  if (!cleaned || cleaned === '/') {
    return JOURNEY_ROUTE
  }

  const parts = cleaned.split('/').filter(Boolean)

  if (parts[0] === 'day' && parts.length === 3) {
    const dayId = parseDayId(parts[1])
    const stage = parts[2]
    if (dayId !== null && isSessionStage(stage)) {
      return { name: 'day', dayId, stage }
    }
  }

  if (parts[0] === 'archive' && parts.length === 3) {
    const dayId = parseDayId(parts[1])
    const tab = parts[2]
    if (dayId !== null && isArchiveTab(tab)) {
      return { name: 'archive', dayId, tab }
    }
  }

  return JOURNEY_ROUTE
}

export function formatHashRoute(route: AppRoute): string {
  switch (route.name) {
    case 'journey':
      return '#/'
    case 'day':
      return `#/day/${route.dayId}/${route.stage}`
    case 'archive':
      return `#/archive/${route.dayId}/${route.tab}`
  }
}

function isRouteAllowed(
  route: AppRoute,
  progressList: ReadonlyArray<DayProgressSummary>,
): boolean {
  if (route.name === 'journey') {
    return true
  }
  if (route.name === 'day') {
    return isDayUnlocked(route.dayId, progressList)
  }
  return deriveDayState(route.dayId, progressList) === 'passed'
}

export function useHashRoute(
  progressList: ReadonlyArray<DayProgressSummary>,
  isHydrated = true,
) {
  const [rawRoute, setRawRoute] = useState<AppRoute>(() =>
    typeof window === 'undefined'
      ? JOURNEY_ROUTE
      : parseHashRoute(window.location.hash),
  )

  useEffect(() => {
    const handleHashChange = () => {
      setRawRoute(parseHashRoute(window.location.hash))
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const allowed = !isHydrated || isRouteAllowed(rawRoute, progressList)

  useEffect(() => {
    if (!allowed && typeof window !== 'undefined') {
      const target = formatHashRoute(JOURNEY_ROUTE)
      if (window.location.hash !== target) {
        window.history.replaceState(null, '', target)
      }
      window.dispatchEvent(new Event('hashchange'))
    }
  }, [allowed])

  const navigate = useCallback((next: AppRoute, options?: { replace?: boolean }) => {
    const hash = formatHashRoute(next)
    if (typeof window !== 'undefined') {
      if (options?.replace) {
        window.history.replaceState(null, '', hash)
      } else if (window.location.hash !== hash) {
        window.location.hash = hash
      }
    }
    setRawRoute(next)
  }, [])

  return {
    route: allowed ? rawRoute : JOURNEY_ROUTE,
    navigate,
  }
}
