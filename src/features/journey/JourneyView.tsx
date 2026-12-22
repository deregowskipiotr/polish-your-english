import type { ReactNode } from 'react'
import { Database } from 'lucide-react'
import {
  deriveAllDayStates,
  getActiveDayId,
  type DayContent,
  type DayProgress,
} from '@/domain'
import type { SessionStage } from '@/hooks/useHashRoute'
import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/ui'
import { DayGrid } from './DayGrid'
import { DayHeroCard } from './DayHeroCard'
import { getResumeStage, STAGE_LABELS } from './resumeStage'

export interface JourneyViewProps {
  days: ReadonlyArray<DayContent>
  progress: ReadonlyArray<DayProgress>
  onStartDay: (dayId: number, stage: SessionStage) => void
  onOpenArchive: (dayId: number) => void
  backupSlot?: ReactNode
}

export function JourneyView({
  days,
  progress,
  onStartDay,
  onOpenArchive,
  backupSlot,
}: JourneyViewProps) {
  const dayStates = deriveAllDayStates(progress)
  const activeDayId = getActiveDayId(progress)
  const activeEntry = dayStates.find((entry) => entry.dayId === activeDayId)
  const activeState = activeEntry?.state ?? 'today'
  const activeProgress = progress.find((item) => item.dayId === activeDayId)
  const activeContent = days.find((day) => day.dayId === activeDayId)

  const yesterdayNote =
    activeDayId > 1
      ? progress.find((item) => item.dayId === activeDayId - 1)?.futureNote
      : undefined

  const resumeStage = getResumeStage(activeProgress)
  const primaryActionLabel =
    activeState === 'passed'
      ? `Review ${STAGE_LABELS[resumeStage]}`
      : activeState === 'in_progress'
        ? `Resume ${STAGE_LABELS[resumeStage]}`
        : 'Start Take 1'

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <header className="flex items-center justify-between gap-4 border-b border-border-hairline pb-4">
        <div className="flex items-baseline gap-3">
          <span className="font-primary text-lg font-light tracking-normal text-text">
            Polish your English
          </span>
          <span className="hidden text-xs tracking-wider uppercase text-muted sm:inline">
            30-Day Studio
          </span>
        </div>

        {backupSlot ?? (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="smoked"
                size="sm"
                leftIcon={<Database />}
                className="min-h-control-min"
              >
                Backup
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end">
              <p className="text-xs font-medium tracking-wider uppercase text-accent">
                Local Storage
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                All progress stays in this browser. JSON export, restore, and
                audio cleanup controls connect here in Section 7.
              </p>
            </PopoverContent>
          </Popover>
        )}
      </header>

      <main className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
        <DayHeroCard
          dayId={activeDayId}
          dayState={activeState}
          content={activeContent}
          yesterdayNote={yesterdayNote}
          primaryActionLabel={primaryActionLabel}
          onStart={() => {
            if (activeState === 'passed') {
              onOpenArchive(activeDayId)
              return
            }
            onStartDay(activeDayId, resumeStage)
          }}
        />

        <DayGrid
          dayStates={dayStates}
          onOpenArchive={onOpenArchive}
          onSelectActiveDay={(dayId) => {
            const record = progress.find((item) => item.dayId === dayId)
            onStartDay(dayId, getResumeStage(record))
          }}
        />
      </main>
    </div>
  )
}
