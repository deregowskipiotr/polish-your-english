import { useState } from 'react'
import { Check } from 'lucide-react'
import {
  getPrerequisiteDayId,
  type DerivedDayState,
} from '@/domain'
import { cn } from '@/ui'

export interface DayGridProps {
  dayStates: ReadonlyArray<DerivedDayState>
  onOpenArchive: (dayId: number) => void
  onSelectActiveDay: (dayId: number) => void
  className?: string
}

function getSpecialDayLabel(dayId: number): string | null {
  if (dayId === 7 || dayId === 14 || dayId === 21 || dayId === 28) {
    return 'Review'
  }
  if (dayId === 30) {
    return 'Retake 1'
  }
  return null
}

export function DayGrid({
  dayStates,
  onOpenArchive,
  onSelectActiveDay,
  className,
}: DayGridProps) {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null)

  const handleTileClick = (entry: DerivedDayState) => {
    if (entry.state === 'passed') {
      setLockedNotice(null)
      onOpenArchive(entry.dayId)
      return
    }
    if (entry.state === 'today' || entry.state === 'in_progress') {
      setLockedNotice(null)
      onSelectActiveDay(entry.dayId)
      return
    }

    const prereq = getPrerequisiteDayId(entry.dayId)
    setLockedNotice(
      prereq ? `Complete Day ${prereq} to unlock` : 'Day is locked',
    )
  }

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-secondary text-xs font-medium tracking-wider uppercase text-muted">
          30-Day Journey
        </h2>
        <span className="tabular text-xs text-muted">
          {dayStates.filter((entry) => entry.state === 'passed').length} /{' '}
          {dayStates.length} passed
        </span>
      </div>

      <div
        role="list"
        aria-label="30-day progress grid"
        className="grid grid-cols-5 gap-2 sm:grid-cols-6"
      >
        {dayStates.map((entry) => {
          const specialLabel = getSpecialDayLabel(entry.dayId)
          const isCurrent =
            entry.state === 'today' || entry.state === 'in_progress'
          const isPassed = entry.state === 'passed'
          const isLocked = entry.state === 'locked'

          const stateDescription = isPassed
            ? 'passed'
            : entry.state === 'in_progress'
              ? 'in progress'
              : entry.state === 'today'
                ? 'today'
                : 'locked'

          return (
            <div key={entry.dayId} role="listitem">
              <button
                type="button"
                aria-label={`Day ${entry.dayId}${specialLabel ? ` (${specialLabel})` : ''}: ${stateDescription}`}
                aria-current={isCurrent ? 'date' : undefined}
                aria-disabled={isLocked || undefined}
                data-day-id={entry.dayId}
                data-state={entry.state}
                onClick={() => handleTileClick(entry)}
                className={cn(
                  'relative flex min-h-control-min w-full cursor-pointer flex-col items-center justify-center gap-0.5',
                  'rounded-md border px-1 py-2 text-center',
                  'transition-[background-color,border-color,color] duration-150 ease-out',
                  isCurrent &&
                    'border-border-copper bg-match-wash text-text hover:border-accent',
                  isPassed &&
                    'border-border-hairline bg-smoke/85 text-muted hover:border-border-strong hover:text-text',
                  isLocked &&
                    'border-border-hairline bg-smoke/35 text-subtle hover:border-border-hairline',
                )}
              >
                <span className="tabular flex items-center gap-1 text-sm font-medium leading-none">
                  <span>{entry.dayId}</span>
                  {isPassed && (
                    <Check
                      aria-hidden="true"
                      className="size-3 shrink-0 stroke-[2] text-muted"
                    />
                  )}
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-[1px] bg-accent"
                    />
                  )}
                </span>

                {specialLabel && (
                  <span
                    className={cn(
                      'text-[10px] font-medium leading-none tracking-wide',
                      isCurrent ? 'text-accent' : isLocked ? 'text-subtle' : 'text-muted',
                    )}
                  >
                    {specialLabel}
                  </span>
                )}
              </button>
            </div>
          )
        })}
      </div>

      <p
        aria-live="polite"
        className="min-h-5 text-xs tracking-wide text-muted"
      >
        {lockedNotice ?? 'Select a completed day to review it in your archive.'}
      </p>
    </div>
  )
}
