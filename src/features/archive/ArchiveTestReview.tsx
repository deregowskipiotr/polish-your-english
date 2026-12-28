import { useState } from 'react'
import { Check, X } from 'lucide-react'
import type { DayContent, TestAttempt } from '@/domain'
import { renderPromptWithBlanks } from '@/features/session'
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ProgressSegments,
  cn,
  type SegmentStatus,
} from '@/ui'

export interface ArchiveTestReviewProps {
  content: DayContent
  attempts: ReadonlyArray<TestAttempt>
}

export function ArchiveTestReview({
  content,
  attempts,
}: ArchiveTestReviewProps) {
  const defaultIndex = (() => {
    for (let i = attempts.length - 1; i >= 0; i -= 1) {
      if (attempts[i].passed) return i
    }
    return Math.max(0, attempts.length - 1)
  })()

  const [selectedIndex, setSelectedIndex] = useState(defaultIndex)

  if (attempts.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium tracking-wider uppercase text-muted">
            Test Review · Read-only
          </span>
          <h1 className="text-2xl font-light text-text sm:text-3xl">
            No saved test attempts yet
          </h1>
        </div>
        <Card>
          <CardHeader className="pb-6">
            <p className="text-sm leading-relaxed text-muted">
              Complete the test for Day {content.dayId} to review your score and
              answers here.
            </p>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const safeIndex = Math.min(selectedIndex, attempts.length - 1)
  const attempt = attempts[safeIndex]
  const missedSet = new Set(attempt.missedIds)
  const hasRecordedResponses =
    Array.isArray(attempt.responses) && attempt.responses.length > 0

  const responseById = new Map(
    (attempt.responses ?? []).map((entry) => [entry.questionId, entry]),
  )

  const orderedItems = hasRecordedResponses
    ? (attempt.responses ?? [])
        .map((response) =>
          content.testBank.find((item) => item.id === response.questionId),
        )
        .filter((item): item is NonNullable<typeof item> => item !== undefined)
    : content.testBank.slice(0, attempt.total)

  const segments: SegmentStatus[] = orderedItems.map((item) => {
    const response = responseById.get(item.id)
    const isCorrect = response ? response.correct : !missedSet.has(item.id)
    return isCorrect ? 'passed' : 'missed'
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Badge className="tabular">DAY {content.dayId}</Badge>
            <span className="text-xs font-medium tracking-wider uppercase text-muted">
              Test Review · Read-only
            </span>
          </div>

          {attempts.length > 1 ? (
            <div
              role="group"
              aria-label="Select test attempt"
              className="flex flex-wrap items-center gap-1 rounded-md border border-border-hairline bg-smoke/75 p-1"
            >
              {attempts.map((item, idx) => (
                <button
                  key={item.attemptNumber}
                  type="button"
                  aria-pressed={idx === safeIndex}
                  onClick={() => setSelectedIndex(idx)}
                  className={cn(
                    'tabular min-h-8 cursor-pointer rounded-sm px-2.5 text-xs font-medium tracking-wide transition-colors duration-150',
                    idx === safeIndex
                      ? 'bg-match-wash text-accent'
                      : 'text-muted hover:text-text',
                  )}
                >
                  Attempt {item.attemptNumber} ({item.score}/{item.total})
                </button>
              ))}
            </div>
          ) : (
            <span className="tabular text-xs font-medium tracking-wider uppercase text-accent">
              Attempt {attempt.attemptNumber}
            </span>
          )}
        </div>

        <ProgressSegments
          segments={segments}
          label={`Day ${content.dayId} attempt ${attempt.attemptNumber} results`}
        />

        <div
          role="status"
          aria-live="polite"
          className="flex flex-col gap-1 rounded-md border border-border-copper bg-match-wash px-4 py-3 text-sm text-text"
        >
          <p className="tabular font-medium">
            {attempt.score} of {attempt.total} correct ·{' '}
            {attempt.passed ? 'Passed' : 'Did not pass'}
          </p>
          {!hasRecordedResponses && (
            <p className="text-xs leading-relaxed text-muted">
              Exact picked choices were not stored for this earlier attempt—wrong
              items and correct answers are still shown below. Future tests will
              record your exact selection on every question.
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {orderedItems.map((item, index) => {
          const response = responseById.get(item.id)
          const isCorrect = response
            ? response.correct
            : !missedSet.has(item.id)
          const selectedOption = response
            ? response.selectedOption
            : isCorrect
              ? item.options[item.correctIndex]
              : undefined

          return (
            <Card
              key={item.id}
              className={cn(
                isCorrect ? 'border-border-copper/60' : 'border-muted/60',
              )}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-base font-normal text-text">
                    <span className="tabular mr-2 text-xs font-medium tracking-wider uppercase text-muted">
                      Q{index + 1}
                    </span>
                    <span>
                      {renderPromptWithBlanks(
                        item.prompt,
                        selectedOption,
                        true,
                        isCorrect,
                      )}
                    </span>
                  </CardTitle>

                  {isCorrect ? (
                    <Badge
                      icon={<Check />}
                      className="shrink-0 border-border-copper bg-match-wash text-text hover:border-border-copper hover:bg-match-wash"
                    >
                      Correct
                    </Badge>
                  ) : (
                    <Badge
                      icon={<X />}
                      className="shrink-0 border-muted/65 bg-smoke-elevated text-muted hover:border-muted/65 hover:bg-smoke-elevated hover:text-muted [&>span:first-child]:text-muted"
                    >
                      Wrong
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-2 pb-6">
                <ul className="flex flex-col gap-2">
                  {item.options.map((option, optIndex) => {
                    const isCorrectOption = optIndex === item.correctIndex
                    const isPicked =
                      response !== undefined &&
                      response.selectedOption === option

                    return (
                      <li
                        key={option}
                        data-picked={isPicked ? 'true' : undefined}
                        className={cn(
                          'flex min-h-control-min w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2 text-left text-sm leading-snug',
                          isCorrectOption &&
                            'border-border-copper bg-match-wash text-text',
                          isPicked &&
                            !isCorrectOption &&
                            'border-text/25 bg-smoke-elevated text-text/85',
                          !isPicked &&
                            !isCorrectOption &&
                            'border-border-hairline bg-smoke/40 text-muted',
                        )}
                      >
                        <span>
                          {option}
                          {isPicked && !isCorrectOption && (
                            <span className="ml-2 text-xs text-muted">
                              (your answer)
                            </span>
                          )}
                          {isPicked && isCorrectOption && (
                            <span className="ml-2 text-xs text-accent">
                              (your answer)
                            </span>
                          )}
                        </span>
                        {isCorrectOption && (
                          <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent">
                            <span>correct answer</span>
                            <Check
                              aria-hidden="true"
                              className="size-4 shrink-0 text-accent stroke-[2.25]"
                            />
                          </span>
                        )}
                        {isPicked && !isCorrectOption && (
                          <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
                            <span>wrong answer</span>
                            <X
                              aria-hidden="true"
                              className="size-4 shrink-0 text-muted stroke-[2.25]"
                            />
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>

                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.rationale}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
