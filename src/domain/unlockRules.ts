import { TOTAL_DAYS, type DayProgress, type DayUnlockState } from './schemas'

export type DayProgressSummary = Pick<DayProgress, 'dayId' | 'status'>

export interface DerivedDayState {
  dayId: number
  state: DayUnlockState
}

export function deriveAllDayStates(
  progressList: ReadonlyArray<DayProgressSummary>,
  totalDays = TOTAL_DAYS,
): DerivedDayState[] {
  const statusByDay = new Map<number, DayProgress['status']>()
  for (const record of progressList) {
    statusByDay.set(record.dayId, record.status)
  }

  const states: DerivedDayState[] = []

  for (let dayId = 1; dayId <= totalDays; dayId += 1) {
    const status = statusByDay.get(dayId) ?? 'not_started'
    const previousPassed =
      dayId === 1 || statusByDay.get(dayId - 1) === 'passed'

    let state: DayUnlockState
    if (status === 'passed') {
      state = 'passed'
    } else if (!previousPassed) {
      state = 'locked'
    } else if (status === 'in_progress') {
      state = 'in_progress'
    } else {
      state = 'today'
    }

    states.push({ dayId, state })
  }

  return states
}

export function deriveDayState(
  dayId: number,
  progressList: ReadonlyArray<DayProgressSummary>,
  totalDays = TOTAL_DAYS,
): DayUnlockState {
  if (dayId < 1 || dayId > totalDays) {
    return 'locked'
  }
  const allStates = deriveAllDayStates(progressList, totalDays)
  return allStates[dayId - 1]?.state ?? 'locked'
}

export function isDayUnlocked(
  dayId: number,
  progressList: ReadonlyArray<DayProgressSummary>,
  totalDays = TOTAL_DAYS,
): boolean {
  return deriveDayState(dayId, progressList, totalDays) !== 'locked'
}

export function getActiveDayId(
  progressList: ReadonlyArray<DayProgressSummary>,
  totalDays = TOTAL_DAYS,
): number {
  const states = deriveAllDayStates(progressList, totalDays)
  const current = states.find(
    (entry) => entry.state === 'in_progress' || entry.state === 'today',
  )
  return current?.dayId ?? totalDays
}

export function getPrerequisiteDayId(dayId: number): number | null {
  return dayId > 1 ? dayId - 1 : null
}
