import { Fragment, useState } from 'react'
import { ArrowRight, BookOpen, Check, RotateCcw, X } from 'lucide-react'
import {
  PASS_THRESHOLD,
  TEST_SET_SIZE,
  drawTestSet,
  gradeTest,
  type DayContent,
  type DayProgress,
  type DrawnTestQuestion,
  type TestAttempt,
  type TestGradeResult,
} from '@/domain'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ProgressSegments,
  cn,
  type SegmentStatus,
} from '@/ui'
import { StageActionBar } from './StageActionBar'

export interface TestStageProps {
  content: DayContent
  draft: DayProgress
  onAttemptRecorded: (nextAttempts: TestAttempt[]) => void
  onPassDay: (nextAttempts: TestAttempt[]) => Promise<void> | void
  onReviewToolkit: () => void
  onContinueToRecap: () => void
  rng?: () => number
}

const BLANK_PATTERN = /_{3,}/g

function renderPromptWithBlanks(
  prompt: string,
  selectedOption: string | undefined,
  submitted: boolean,
  isCorrect: boolean,
) {
  const blanks = prompt.match(BLANK_PATTERN)
  if (!blanks) {
    return prompt
  }

  const parts = prompt.split(BLANK_PATTERN)
  const optionParts =
    selectedOption && blanks.length > 1
      ? selectedOption.split(' / ').map((part) => part.trim())
      : null
  const splitMatchesBlanks =
    optionParts !== null && optionParts.length === blanks.length

  return parts.map((part, index) => {
    const isBeforeBlank = index < blanks.length
    const filledValue = splitMatchesBlanks
      ? optionParts[index]
      : selectedOption

    return (
      <Fragment key={index}>
        {part}
        {isBeforeBlank &&
          (filledValue ? (
            <span
              data-blank-filled="true"
              className={cn(
                'mx-0.5 inline-block rounded-sm border px-1.5 py-0.5 align-baseline text-sm font-medium leading-tight',
                'transition-[background-color,border-color,color] duration-150 ease-out',
                !submitted &&
                  'border-border-copper bg-match-wash text-accent',
                submitted &&
                  isCorrect &&
                  'border-border-copper bg-match-wash text-accent',
                submitted &&
                  !isCorrect &&
                  'border-muted/70 bg-smoke-elevated text-muted line-through decoration-muted/60',
              )}
            >
              {filledValue}
            </span>
          ) : (
            <span
              aria-label="blank"
              className="mx-0.5 inline-block min-w-12 border-b border-muted/60 px-1 text-center align-baseline text-transparent select-none"
            >
              {blanks[index]}
            </span>
          ))}
      </Fragment>
    )
  })
}

export function TestStage({
  content,
  draft,
  onAttemptRecorded,
  onPassDay,
  onReviewToolkit,
  onContinueToRecap,
  rng,
}: TestStageProps) {
  const initialMissed = draft.testAttempts.at(-1)?.missedIds ?? []

  const [questions, setQuestions] = useState<DrawnTestQuestion[]>(() =>
    drawTestSet(content.testBank, initialMissed, rng),
  )
  const [answers, setAnswers] = useState<Array<number | null>>(() =>
    Array.from({ length: TEST_SET_SIZE }, () => null),
  )
  const [result, setResult] = useState<TestGradeResult | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submitted = result !== null
  const answeredCount = answers.filter((value) => value !== null).length
  const allAnswered = answeredCount === questions.length
  const displayAttemptNumber = submitted
    ? draft.testAttempts.length
    : draft.testAttempts.length + 1

  const segments: SegmentStatus[] = questions.map((question, index) => {
    if (!submitted) {
      return answers[index] !== null ? 'passed' : 'pending'
    }
    return answers[index] === question.correctIndex ? 'passed' : 'missed'
  })

  const selectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return
    setAnswers((prev) => {
      const next = [...prev]
      next[questionIndex] = optionIndex
      return next
    })
  }

  const handleSubmit = async () => {
    if (!allAnswered || submitted || isSubmitting) return

    const grade = gradeTest(questions, answers)
    const attempt: TestAttempt = {
      attemptNumber: draft.testAttempts.length + 1,
      score: grade.score,
      total: grade.total,
      passed: grade.passed,
      missedIds: grade.missedIds,
      completedAt: new Date().toISOString(),
    }
    const nextAttempts = [...draft.testAttempts, attempt]

    setResult(grade)

    if (grade.passed) {
      setIsSubmitting(true)
      try {
        await onPassDay(nextAttempts)
      } finally {
        setIsSubmitting(false)
      }
    } else {
      onAttemptRecorded(nextAttempts)
    }
  }

  const handleRetry = () => {
    const missedIds = result?.missedIds ?? draft.testAttempts.at(-1)?.missedIds ?? []
    setQuestions(drawTestSet(content.testBank, missedIds, rng))
    setAnswers(Array.from({ length: TEST_SET_SIZE }, () => null))
    setResult(null)
  }

  const feedbackHeading = result
    ? result.passed
      ? `${result.score} of ${result.total}. Day passed.`
      : result.score === PASS_THRESHOLD - 1
        ? `${result.score} of ${result.total}. One more to pass.`
        : `${result.score} of ${result.total}. Reach ${PASS_THRESHOLD} to pass—review the missed items and retry.`
    : null

  const feedbackDetail = result
    ? result.missedIds.length === 0
      ? 'Every answer was correct. Continue to Recap when you are ready.'
      : result.passed
        ? `Review the ${result.missedIds.length} wrong ${result.missedIds.length === 1 ? 'answer' : 'answers'} marked below, then continue to Recap.`
        : `${result.missedIds.length} wrong — marked below with the correct answers and notes.`
    : null

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Badge className="tabular">DAY {content.dayId}</Badge>
            <span className="text-xs font-medium tracking-wider uppercase text-muted">
              Test · {PASS_THRESHOLD} of {TEST_SET_SIZE} to Unlock Next Day
            </span>
          </div>
          <span className="tabular text-xs font-medium tracking-wider uppercase text-accent">
            Attempt {displayAttemptNumber}
          </span>
        </div>

        <ProgressSegments
          segments={segments}
          label={`Day ${content.dayId} test progress`}
        />

        {feedbackHeading && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col gap-1 rounded-md border border-border-copper bg-match-wash px-4 py-3 text-sm text-text"
          >
            <p className="tabular font-medium">{feedbackHeading}</p>
            {feedbackDetail && (
              <p className="text-xs leading-relaxed text-muted">
                {feedbackDetail}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {questions.map((question, qIndex) => {
          const picked = answers[qIndex]
          const isQuestionCorrect = submitted && picked === question.correctIndex
          const isQuestionMissed = submitted && picked !== question.correctIndex
          const labelId = `question-${question.id}-label`

          return (
            <Card
              key={question.id}
              className={cn(
                isQuestionMissed && 'border-muted/60',
                isQuestionCorrect && 'border-border-copper/60',
              )}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle id={labelId} className="text-base font-normal text-text">
                    <span className="tabular mr-2 text-xs font-medium tracking-wider uppercase text-muted">
                      Q{qIndex + 1}
                    </span>
                    <span>
                      {renderPromptWithBlanks(
                        question.prompt,
                        picked !== null ? question.options[picked] : undefined,
                        submitted,
                        isQuestionCorrect,
                      )}
                    </span>
                  </CardTitle>

                  {submitted &&
                    (isQuestionCorrect ? (
                      <Badge
                        icon={<Check />}
                        className="shrink-0 border-border-copper bg-match-wash text-text hover:border-border-copper hover:bg-match-wash"
                      >
                        Correct
                      </Badge>
                    ) : (
                      <Badge className="shrink-0 border-muted/65 bg-smoke-elevated text-muted hover:border-muted/65 hover:bg-smoke-elevated hover:text-muted">
                        <X
                          aria-hidden="true"
                          className="size-3 shrink-0 stroke-[2.25]"
                        />
                        <span>Wrong</span>
                      </Badge>
                    ))}
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-2 pb-6">
                <div
                  role="radiogroup"
                  aria-labelledby={labelId}
                  className="flex flex-col gap-2"
                >
                  {question.options.map((option, optIndex) => {
                    const isSelected = picked === optIndex
                    const isCorrectOption = optIndex === question.correctIndex

                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={submitted}
                        onClick={() => selectAnswer(qIndex, optIndex)}
                        onKeyDown={(event) => {
                          if (submitted) return
                          let nextIndex: number | null = null
                          if (
                            event.key === 'ArrowDown' ||
                            event.key === 'ArrowRight'
                          ) {
                            event.preventDefault()
                            nextIndex = (optIndex + 1) % question.options.length
                          } else if (
                            event.key === 'ArrowUp' ||
                            event.key === 'ArrowLeft'
                          ) {
                            event.preventDefault()
                            nextIndex =
                              (optIndex - 1 + question.options.length) %
                              question.options.length
                          }

                          if (nextIndex !== null) {
                            selectAnswer(qIndex, nextIndex)
                            const group = event.currentTarget.closest(
                              '[role="radiogroup"]',
                            )
                            const radios =
                              group?.querySelectorAll<HTMLButtonElement>(
                                '[role="radio"]',
                              )
                            radios?.[nextIndex]?.focus()
                          }
                        }}
                        className={cn(
                          'flex min-h-control-min w-full cursor-pointer items-center justify-between gap-3 rounded-md border px-3.5 py-2 text-left text-sm leading-snug',
                          'transition-[background-color,border-color,color] duration-150 ease-out',
                          !submitted &&
                            !isSelected &&
                            'border-border-hairline bg-smoke/70 text-text/85 hover:border-border-strong hover:text-text',
                          !submitted &&
                            isSelected &&
                            'border-border-copper bg-match-wash text-text',
                          submitted &&
                            isCorrectOption &&
                            'border-border-copper bg-match-wash text-text',
                          submitted &&
                            isSelected &&
                            !isCorrectOption &&
                            'border-muted/70 bg-smoke-elevated text-muted',
                          submitted &&
                            !isSelected &&
                            !isCorrectOption &&
                            'border-border-hairline bg-smoke/40 text-muted',
                          submitted && 'cursor-default',
                        )}
                      >
                        <span>{option}</span>
                        {submitted && isCorrectOption && (
                          <Check
                            aria-hidden="true"
                            className="size-4 shrink-0 text-accent stroke-[2.25]"
                          />
                        )}
                        {submitted && isSelected && !isCorrectOption && (
                          <X
                            aria-hidden="true"
                            className="size-4 shrink-0 text-muted stroke-[2.25]"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>

                {submitted && (
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {question.rationale}
                  </p>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <StageActionBar
        status={
          submitted
            ? `${result.score} / ${result.total} correct`
            : `${answeredCount} / ${questions.length} answered`
        }
      >
        {submitted && !result.passed ? (
          <>
            <Button
              variant="smoked"
              size="lg"
              leftIcon={<BookOpen />}
              onClick={onReviewToolkit}
              className="min-h-control-min w-full sm:w-auto"
            >
              Review the toolkit
            </Button>
            <Button
              variant="smoked"
              size="lg"
              leftIcon={<RotateCcw />}
              onClick={handleRetry}
              className="min-h-control-min w-full sm:w-auto"
            >
              Retry {TEST_SET_SIZE} questions
            </Button>
          </>
        ) : (
          <Button
            variant="smoked"
            size="lg"
            disabled={result?.passed ? isSubmitting : !allAnswered || isSubmitting}
            rightIcon={<ArrowRight />}
            onClick={() => {
              if (result?.passed) {
                onContinueToRecap()
                return
              }
              void handleSubmit()
            }}
            className="min-h-control-min w-full sm:w-auto"
          >
            {result?.passed ? 'Go to Recap' : 'Check answers'}
          </Button>
        )}
      </StageActionBar>
    </div>
  )
}
