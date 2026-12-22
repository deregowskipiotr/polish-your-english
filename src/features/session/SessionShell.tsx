import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, Check, ChevronDown } from 'lucide-react'
import type { DayProgress } from '@/domain'
import { STAGE_LABELS } from '@/features/journey'
import { SESSION_STAGES, type SessionStage } from '@/hooks/useHashRoute'
import {
  attachSessionFlushListeners,
  type SaveStatus,
} from '@/state/sessionStore'
import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  cn,
} from '@/ui'
import { getMaxReachedStageIndex, type StageReachOptions } from './stageReach'

export interface SessionShellProps {
  dayId: number
  currentStage: SessionStage
  draft?: DayProgress | null
  saveStatus?: SaveStatus
  statusMessage?: string
  reachOptions?: StageReachOptions
  onBackToJourney: () => void
  onNavigateStage: (stage: SessionStage) => void
  footer?: ReactNode
  children: ReactNode
}

const SAVE_STATUS_LABEL: Record<SaveStatus, string> = {
  idle: '',
  saving: 'Saving…',
  saved: 'Saved',
  error: 'Save failed',
}

export function SessionShell({
  dayId,
  currentStage,
  draft = null,
  saveStatus = 'idle',
  statusMessage,
  reachOptions,
  onBackToJourney,
  onNavigateStage,
  footer,
  children,
}: SessionShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => attachSessionFlushListeners(), [])

  const currentIndex = SESSION_STAGES.indexOf(currentStage)
  const maxReachedIndex = getMaxReachedStageIndex(
    draft,
    currentStage,
    reachOptions,
  )

  const handleStageSelect = (stage: SessionStage) => {
    setMobileMenuOpen(false)
    onNavigateStage(stage)
  }

  return (
    <div className="flex min-h-dvh w-full flex-col">
      <header className="sticky top-0 z-30 border-b border-border-hairline bg-main/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
          <Button
            variant="smoked"
            size="sm"
            leftIcon={<ArrowLeft />}
            onClick={onBackToJourney}
            className="min-h-control-min shrink-0"
          >
            Journey
          </Button>

          {/* Desktop 6-step linear text navigation */}
          <nav
            aria-label={`Day ${dayId} session steps`}
            className="hidden items-center gap-1 md:flex"
          >
            {SESSION_STAGES.map((stage, index) => {
              const isActive = stage === currentStage
              const isCompleted = index < currentIndex
              const isDisabled = index > maxReachedIndex

              return (
                <div key={stage} className="flex items-center">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="px-1.5 text-xs text-subtle"
                    >
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={isDisabled}
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => handleStageSelect(stage)}
                    className={cn(
                      'inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-sm px-2 text-xs tracking-wide',
                      'transition-colors duration-150',
                      isActive && 'font-medium text-accent',
                      !isActive &&
                        !isDisabled &&
                        isCompleted &&
                        'text-text/85 hover:text-accent',
                      !isActive &&
                        !isDisabled &&
                        !isCompleted &&
                        'text-muted hover:text-text',
                      isDisabled && 'cursor-not-allowed text-subtle',
                    )}
                  >
                    {isCompleted && (
                      <Check
                        aria-hidden="true"
                        className="size-3 shrink-0 stroke-[2.25] text-muted"
                      />
                    )}
                    <span>{STAGE_LABELS[stage]}</span>
                  </button>
                </div>
              )
            })}
          </nav>

          {/* Mobile step summary + jump popover */}
          <div className="md:hidden">
            <Popover open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label={`Day ${dayId}, Step ${currentIndex + 1} of ${SESSION_STAGES.length}: ${STAGE_LABELS[currentStage]}`}
                  className={cn(
                    'tabular inline-flex min-h-control-min cursor-pointer items-center gap-1.5 rounded-md border border-border-hairline bg-smoke/80 px-3 text-xs font-medium text-text',
                    'transition-colors duration-150 hover:border-border-strong',
                  )}
                >
                  <span>
                    Day {dayId} · Step {currentIndex + 1} of{' '}
                    {SESSION_STAGES.length}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-muted stroke-[1.75]"
                  />
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-56 p-2">
                <nav
                  aria-label={`Day ${dayId} steps`}
                  className="flex flex-col gap-0.5"
                >
                  {SESSION_STAGES.map((stage, index) => {
                    const isActive = stage === currentStage
                    const isCompleted = index < currentIndex
                    const isDisabled = index > maxReachedIndex

                    return (
                      <button
                        key={stage}
                        type="button"
                        disabled={isDisabled}
                        aria-current={isActive ? 'step' : undefined}
                        onClick={() => handleStageSelect(stage)}
                        className={cn(
                          'flex min-h-control-min w-full cursor-pointer items-center justify-between rounded-sm px-3 text-left text-sm',
                          'transition-colors duration-150',
                          isActive &&
                            'bg-match-wash font-medium text-accent',
                          !isActive &&
                            !isDisabled &&
                            'text-text/90 hover:bg-smoke',
                          isDisabled && 'cursor-not-allowed text-subtle',
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <span className="tabular text-xs text-muted">
                            {index + 1}.
                          </span>
                          <span>{STAGE_LABELS[stage]}</span>
                        </span>
                        {isCompleted && (
                          <Check
                            aria-hidden="true"
                            className="size-3.5 stroke-[2.25] text-muted"
                          />
                        )}
                      </button>
                    )
                  })}
                </nav>
              </PopoverContent>
            </Popover>
          </div>

          <span
            aria-live="polite"
            className={cn(
              'hidden min-w-16 text-right text-xs sm:inline',
              saveStatus === 'error' ? 'text-accent' : 'text-muted',
            )}
          >
            {SAVE_STATUS_LABEL[saveStatus]}
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        {children}
      </main>

      {(footer || statusMessage) && (
        <footer className="sticky bottom-0 z-20 border-t border-border-hairline bg-main/92 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
            <p
              aria-live="polite"
              className="tabular text-xs tracking-wide text-muted"
            >
              {statusMessage ?? ''}
            </p>
            {footer && (
              <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
                {footer}
              </div>
            )}
          </div>
        </footer>
      )}
    </div>
  )
}
