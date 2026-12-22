import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, X } from 'lucide-react'
import { AudioPlayerBar, PhraseChip } from '@/components/studio'
import {
  MAX_PINNED_PHRASES,
  type DayContent,
  type DayProgress,
} from '@/domain'
import type { RecordedAudio } from '@/hooks/useAudioRecorder'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn,
} from '@/ui'
import { StageActionBar } from './StageActionBar'

export interface ToolkitStageProps {
  content: DayContent
  draft: DayProgress
  take1Recording: RecordedAudio | null
  onPinnedChange: (nextPinned: string[]) => void
  onContinue: () => void
}

export function ToolkitStage({
  content,
  draft,
  take1Recording,
  onPinnedChange,
  onContinue,
}: ToolkitStageProps) {
  const [replayOpen, setReplayOpen] = useState(false)
  const [tryItAnswers, setTryItAnswers] = useState<Record<string, number>>({})

  const pinned = draft.pinnedPhrases
  const atLimit = pinned.length >= MAX_PINNED_PHRASES
  const readyForTake2 = pinned.length === MAX_PINNED_PHRASES

  const togglePhrase = (phrase: string) => {
    const isAlreadyPinned = pinned.includes(phrase)
    if (isAlreadyPinned) {
      onPinnedChange(pinned.filter((item) => item !== phrase))
      return
    }
    if (pinned.length >= MAX_PINNED_PHRASES) {
      return
    }
    onPinnedChange([...pinned, phrase])
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <Badge className="tabular">DAY {content.dayId}</Badge>
          <span className="text-xs font-medium tracking-wider uppercase text-muted">
            Toolkit · Upgrade &amp; Pin
          </span>
        </div>
        <h1 className="text-2xl font-light text-text sm:text-3xl">
          {content.grammarTitle}
        </h1>
      </div>

      {take1Recording && (
        <div className="rounded-md border border-border-hairline bg-smoke/65">
          <button
            type="button"
            aria-expanded={replayOpen}
            onClick={() => setReplayOpen((open) => !open)}
            className="flex min-h-control-min w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-150 hover:bg-smoke-elevated/70"
          >
            <span className="text-xs font-medium tracking-wider uppercase text-muted">
              Replay Take 1 audio
            </span>
            <ChevronDown
              aria-hidden="true"
              className={cn(
                'size-4 text-muted stroke-[1.75] transition-transform duration-200',
                replayOpen && 'rotate-180 text-text',
              )}
            />
          </button>
          {replayOpen && (
            <div className="border-t border-border-hairline p-3">
              <AudioPlayerBar
                blob={take1Recording.blob}
                durationSec={take1Recording.durationSec}
                label="Take 1 recording"
              />
            </div>
          )}
        </div>
      )}

      <Card>
        <CardHeader className="pb-3">
          <span className="text-xs font-medium tracking-wider uppercase text-accent">
            Grammar Contrast
          </span>
          <CardTitle className="text-lg">{content.grammarTitle}</CardTitle>
          <CardDescription className="text-sm leading-relaxed text-text/85">
            {content.grammarNote}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-5 pb-6 pt-2">
          {content.tryIt.map((item, idx) => {
            const selected = tryItAnswers[item.id]
            const answered = selected !== undefined
            const isCorrect = selected === item.correctIndex

            return (
              <div
                key={item.id}
                className="flex flex-col gap-2.5 border-t border-border-hairline pt-4"
              >
                <p className="text-sm font-medium text-text">
                  <span className="tabular mr-2 text-xs tracking-wider uppercase text-muted">
                    Try it {idx + 1}
                  </span>
                  {item.prompt}
                </p>

                <div className="flex flex-col gap-2">
                  {item.options.map((option, optionIndex) => {
                    const isPicked = selected === optionIndex
                    const isOptionCorrect = optionIndex === item.correctIndex

                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={isPicked}
                        onClick={() =>
                          setTryItAnswers((prev) => ({
                            ...prev,
                            [item.id]: optionIndex,
                          }))
                        }
                        className={cn(
                          'flex min-h-control-min w-full cursor-pointer items-center justify-between gap-3 rounded-md border px-3.5 py-2 text-left text-sm leading-snug',
                          'transition-[background-color,border-color,color] duration-150 ease-out',
                          !isPicked &&
                            'border-border-hairline bg-smoke/70 text-text/85 hover:border-border-strong hover:text-text',
                          isPicked &&
                            isOptionCorrect &&
                            'border-border-copper bg-match-wash text-text',
                          isPicked &&
                            !isOptionCorrect &&
                            'border-muted/70 bg-smoke-elevated text-muted',
                        )}
                      >
                        <span>{option}</span>
                        {isPicked &&
                          (isOptionCorrect ? (
                            <Check
                              aria-hidden="true"
                              className="size-4 shrink-0 text-accent stroke-[2]"
                            />
                          ) : (
                            <X
                              aria-hidden="true"
                              className="size-4 shrink-0 text-muted stroke-[2]"
                            />
                          ))}
                      </button>
                    )
                  })}
                </div>

                {answered && (
                  <p
                    aria-live="polite"
                    className={cn(
                      'text-xs leading-relaxed',
                      isCorrect ? 'text-accent' : 'text-muted',
                    )}
                  >
                    {isCorrect ? 'Strong pick. ' : 'Try another angle. '}
                    {item.rationale}
                  </p>
                )}
              </div>
            )
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium tracking-wider uppercase text-accent">
              Pin three phrases
            </span>
            <span
              data-testid="pinned-counter"
              aria-live="polite"
              className={cn(
                'tabular text-xs font-medium tracking-wide',
                readyForTake2 ? 'text-accent' : 'text-muted',
              )}
            >
              {pinned.length} / {MAX_PINNED_PHRASES} pinned
            </span>
          </div>
          <CardTitle className="text-lg">
            Choose the three lines you will weave into Take 2
          </CardTitle>
        </CardHeader>

        <CardContent className="pb-6">
          <div className="flex flex-wrap gap-2.5">
            {content.phrases.map((phrase) => {
              const selected = pinned.includes(phrase)
              return (
                <PhraseChip
                  key={phrase}
                  phrase={phrase}
                  selected={selected}
                  disabled={atLimit && !selected}
                  onToggle={togglePhrase}
                />
              )
            })}
          </div>
        </CardContent>
      </Card>

      <StageActionBar
        status={
          readyForTake2
            ? `${MAX_PINNED_PHRASES} / ${MAX_PINNED_PHRASES} pinned · Ready for Take 2`
            : `Pin ${MAX_PINNED_PHRASES - pinned.length} more ${MAX_PINNED_PHRASES - pinned.length === 1 ? 'phrase' : 'phrases'} to continue`
        }
      >
        <Button
          variant="smoked"
          size="lg"
          disabled={!readyForTake2}
          rightIcon={<ArrowRight />}
          onClick={onContinue}
          className="min-h-control-min w-full sm:w-auto"
        >
          Go to Take 2
        </Button>
      </StageActionBar>
    </div>
  )
}
