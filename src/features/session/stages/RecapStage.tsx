import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import {
  TOTAL_DAYS,
  countWords,
  getMatchedPinnedPhrases,
  type DayContent,
  type DayProgress,
} from '@/domain'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/ui'
import { StageActionBar } from './StageActionBar'

export interface RecapStageProps {
  content: DayContent
  draft: DayProgress
  onSaveFutureNote: (note: string) => void
  onStopForToday: () => void
  onStartNextDay?: (nextDayId: number) => void
  readOnly?: boolean
}

export function RecapStage({
  content,
  draft,
  onSaveFutureNote,
  onStopForToday,
  onStartNextDay,
  readOnly = false,
}: RecapStageProps) {
  const [note, setNote] = useState(draft.futureNote)
  const [noteSaved, setNoteSaved] = useState(false)

  const take1Words = countWords(draft.take1Text)
  const take2Words = countWords(draft.take2Text)
  const matchedCount = getMatchedPinnedPhrases(
    draft.take2Text,
    draft.pinnedPhrases,
  ).length
  const attemptsCount = draft.testAttempts.length
  const latestPassedAttempt = [...draft.testAttempts]
    .reverse()
    .find((attempt) => attempt.passed)
  const scoredAttempt = latestPassedAttempt ?? draft.testAttempts.at(-1)
  const hasNextDay = content.dayId < TOTAL_DAYS && Boolean(onStartNextDay)

  const handleBlur = () => {
    if (readOnly) return
    onSaveFutureNote(note)
    setNoteSaved(true)
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <Badge indicator className="tabular">
            DAY {content.dayId}
          </Badge>
          <span className="text-xs font-medium tracking-wider uppercase text-accent">
            Recap · Complete
          </span>
        </div>
        <h1 className="text-2xl font-light text-text sm:text-3xl">
          {content.title}
        </h1>
      </div>

      <Card className="surface-smoked-copper border-border-copper">
        <CardHeader className="pb-3">
          <span className="text-xs font-medium tracking-wider uppercase text-accent">
            Key Takeaway
          </span>
          <CardTitle className="text-lg">What clicked today</CardTitle>
          <CardDescription className="text-base leading-relaxed text-text/90">
            {content.recapSummary}
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-md border border-border-hairline bg-smoke/75 px-4 py-3">
          <p className="text-xs font-medium tracking-wider uppercase text-muted">
            Take 1
          </p>
          <p className="tabular mt-1 text-xl font-light text-text">
            {take1Words} <span className="text-xs text-muted">words</span>
          </p>
        </div>
        <div className="rounded-md border border-border-hairline bg-smoke/75 px-4 py-3">
          <p className="text-xs font-medium tracking-wider uppercase text-muted">
            Take 2
          </p>
          <p className="tabular mt-1 text-xl font-light text-text">
            {take2Words} <span className="text-xs text-muted">words</span>
          </p>
        </div>
        <div className="rounded-md border border-border-hairline bg-smoke/75 px-4 py-3">
          <p className="text-xs font-medium tracking-wider uppercase text-muted">
            Matches
          </p>
          <p className="tabular mt-1 text-xl font-light text-text">
            {matchedCount} / {draft.pinnedPhrases.length}
          </p>
        </div>
        <div
          data-testid="recap-test-score"
          className="rounded-md border border-border-hairline bg-smoke/75 px-4 py-3"
        >
          <p className="text-xs font-medium tracking-wider uppercase text-muted">
            Test score
          </p>
          <p className="tabular mt-1 text-xl font-light text-text">
            {scoredAttempt ? (
              <>
                {scoredAttempt.score} / {scoredAttempt.total}{' '}
                <span className="text-xs text-muted">correct</span>
              </>
            ) : (
              <span className="text-sm text-muted">—</span>
            )}
          </p>
        </div>
        <div className="col-span-2 rounded-md border border-border-hairline bg-smoke/75 px-4 py-3 sm:col-span-1">
          <p className="text-xs font-medium tracking-wider uppercase text-muted">
            Attempts
          </p>
          <p className="tabular mt-1 text-xl font-light text-text">
            {attemptsCount}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="future-note-input"
              className="text-xs font-medium tracking-wider uppercase text-muted"
            >
              One note to your future self
            </label>
            {noteSaved && (
              <span
                aria-live="polite"
                className="inline-flex items-center gap-1 text-xs font-medium text-accent"
              >
                <Check aria-hidden="true" className="size-3.5 stroke-[2.25]" />
                Saved
              </span>
            )}
          </div>
          <CardDescription className="text-xs text-muted">
            Shown on tomorrow’s Journey card before you start Day{' '}
            {Math.min(content.dayId + 1, TOTAL_DAYS)}.
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-6">
          <textarea
            id="future-note-input"
            rows={3}
            readOnly={readOnly}
            value={note}
            onChange={(event) => {
              setNote(event.target.value)
              setNoteSaved(false)
            }}
            onBlur={handleBlur}
            placeholder="Example: Open with my recommendation before giving background context."
            className="w-full resize-y rounded-md border border-border-hairline bg-smoke/80 px-4 py-3 text-base font-normal leading-relaxed text-text placeholder:text-muted/65 transition-[background-color,border-color] duration-150 hover:border-border-strong focus:border-border-copper focus:bg-smoke-elevated/85"
          />
        </CardContent>
      </Card>

      {!readOnly && (
        <StageActionBar
          status={
            hasNextDay
              ? `Day ${content.dayId + 1} is now unlocked`
              : 'All 30 days completed'
          }
        >
          <Button
            variant="smoked"
            size="lg"
            onClick={() => {
              if (note !== draft.futureNote) {
                onSaveFutureNote(note)
              }
              onStopForToday()
            }}
            className="min-h-control-min w-full sm:w-auto"
          >
            Stop for today
          </Button>
          {hasNextDay && onStartNextDay && (
            <Button
              variant="smoked"
              size="lg"
              rightIcon={<ArrowRight />}
              onClick={() => {
                if (note !== draft.futureNote) {
                  onSaveFutureNote(note)
                }
                onStartNextDay(content.dayId + 1)
              }}
              className="min-h-control-min w-full sm:w-auto"
            >
              Start day {content.dayId + 1}
            </Button>
          )}
        </StageActionBar>
      )}
    </div>
  )
}
