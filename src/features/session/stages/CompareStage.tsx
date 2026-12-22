import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AudioPlayerBar, type AudioPlayerHandle } from '@/components/studio'
import {
  countWords,
  getMatchedPinnedPhrases,
  matchPinnedPhrases,
  type DayContent,
  type DayProgress,
} from '@/domain'
import type { RecordedAudio } from '@/hooks/useAudioRecorder'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
} from '@/ui'
import { StageActionBar } from './StageActionBar'

export interface CompareStageProps {
  content: DayContent
  draft: DayProgress
  take1Recording: RecordedAudio | null
  take2Recording: RecordedAudio | null
  baselineLabel?: string
  baselineText?: string
  onSelfChecksChange: (nextChecks: boolean[]) => void
  onTakeTest: () => void
  readOnly?: boolean
}

export function CompareStage({
  content,
  draft,
  take1Recording,
  take2Recording,
  baselineLabel = 'Take 1',
  baselineText,
  onSelfChecksChange,
  onTakeTest,
  readOnly = false,
}: CompareStageProps) {
  const [activePlayer, setActivePlayer] = useState<'take1' | 'take2' | null>(
    null,
  )
  const take1PlayerRef = useRef<AudioPlayerHandle | null>(null)
  const take2PlayerRef = useRef<AudioPlayerHandle | null>(null)

  const resolvedBaseline = baselineText ?? draft.take1Text
  const segments = matchPinnedPhrases(draft.take2Text, draft.pinnedPhrases)
  const matchedPhrases = getMatchedPinnedPhrases(
    draft.take2Text,
    draft.pinnedPhrases,
  )

  // Space toggles Compare playback when focus is outside interactive inputs/controls
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== ' ' || event.repeat) return
      const target = event.target as HTMLElement | null
      if (target) {
        const tag = target.tagName.toLowerCase()
        const role = target.getAttribute('role')
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          tag === 'button' ||
          target.isContentEditable ||
          role === 'checkbox' ||
          role === 'slider' ||
          role === 'radio'
        ) {
          return
        }
      }
      if (!take1Recording && !take2Recording) return
      event.preventDefault()

      if (activePlayer === 'take1') {
        take1PlayerRef.current?.pause()
      } else if (activePlayer === 'take2') {
        take2PlayerRef.current?.pause()
      } else if (take2Recording) {
        take2PlayerRef.current?.play()
      } else {
        take1PlayerRef.current?.play()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activePlayer, take1Recording, take2Recording])

  const handleSelfCheckToggle = (index: number, checked: boolean) => {
    const next = [...draft.selfChecks]
    next[index] = checked
    onSelfChecksChange(next)
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Badge className="tabular">DAY {content.dayId}</Badge>
            <span className="text-xs font-medium tracking-wider uppercase text-muted">
              Compare · Take 1 vs Take 2
            </span>
          </div>
          <span className="tabular text-xs font-medium tracking-wide text-accent">
            Exact phrase matches: {matchedPhrases.length} /{' '}
            {draft.pinnedPhrases.length}
          </span>
        </div>
        <h1 className="text-2xl font-light text-text sm:text-3xl">
          Notice what sharpened between takes
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Baseline / Take 1 — dimmed surface, text floored at --color-muted */}
        <Card className="border-border-hairline bg-smoke/55">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium tracking-wider uppercase text-muted">
                {baselineLabel}
              </span>
              <span className="tabular text-xs text-muted">
                {countWords(resolvedBaseline)} words
              </span>
            </div>
            <CardTitle className="text-lg text-muted">Baseline</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pb-6">
            {take1Recording && (
              <AudioPlayerBar
                playerRef={take1PlayerRef}
                testId="player-take1"
                blob={take1Recording.blob}
                durationSec={take1Recording.durationSec}
                label={`${baselineLabel} audio`}
                forcePause={activePlayer !== null && activePlayer !== 'take1'}
                onPlayStart={() => setActivePlayer('take1')}
                onPause={() =>
                  setActivePlayer((current) =>
                    current === 'take1' ? null : current,
                  )
                }
              />
            )}
            <p className="whitespace-pre-wrap text-base leading-relaxed text-muted">
              {resolvedBaseline.trim() || 'No written draft recorded for this take.'}
            </p>
          </CardContent>
        </Card>

        {/* Take 2 — copper-washed elevated surface */}
        <Card className="surface-smoked-copper border-border-copper">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium tracking-wider uppercase text-accent">
                Take 2
              </span>
              <span className="tabular text-xs text-muted">
                {countWords(draft.take2Text)} words
              </span>
            </div>
            <CardTitle className="text-lg">Upgraded response</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pb-6">
            {take2Recording && (
              <AudioPlayerBar
                playerRef={take2PlayerRef}
                testId="player-take2"
                blob={take2Recording.blob}
                durationSec={take2Recording.durationSec}
                label="Take 2 audio"
                forcePause={activePlayer !== null && activePlayer !== 'take2'}
                onPlayStart={() => setActivePlayer('take2')}
                onPause={() =>
                  setActivePlayer((current) =>
                    current === 'take2' ? null : current,
                  )
                }
              />
            )}

            <p
              data-testid="take2-highlighted"
              className="whitespace-pre-wrap text-base leading-relaxed text-text"
            >
              {segments.length === 0
                ? 'No written draft recorded for Take 2.'
                : segments.map((segment, idx) =>
                    segment.matched ? (
                      <mark
                        key={idx}
                        data-match="true"
                        className="rounded-sm border border-border-copper bg-match-wash px-1 py-0.5 text-text"
                      >
                        {segment.text}
                      </mark>
                    ) : (
                      <span key={idx}>{segment.text}</span>
                    ),
                  )}
            </p>

            <div className="border-t border-border-hairline pt-3">
              <p className="text-xs font-medium tracking-wider uppercase text-muted">
                Exact phrase matches
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {draft.pinnedPhrases.map((phrase) => {
                  const found = matchedPhrases.includes(phrase)
                  return (
                    <Badge
                      key={phrase}
                      indicator={found}
                      className={
                        found
                          ? 'border-border-copper bg-match-wash normal-case tracking-wide text-text'
                          : 'border-border-hairline bg-smoke/60 normal-case tracking-wide text-muted'
                      }
                    >
                      {phrase}
                    </Badge>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <span className="text-xs font-medium tracking-wider uppercase text-muted">
            Optional Self-Checks
          </span>
          <CardTitle className="text-lg">Verify your structure</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3.5 pb-6 pt-2">
          {content.selfChecks.map((checkLabel, index) => (
            <Checkbox
              key={checkLabel}
              checked={draft.selfChecks[index] ?? false}
              disabled={readOnly}
              label={checkLabel}
              onCheckedChange={(checked) =>
                handleSelfCheckToggle(index, checked)
              }
            />
          ))}
        </CardContent>
      </Card>

      {!readOnly && (
        <StageActionBar
          status={`${draft.selfChecks.filter(Boolean).length} / ${content.selfChecks.length} checks ticked (optional)`}
        >
          <Button
            variant="smoked"
            size="lg"
            rightIcon={<ArrowRight />}
            onClick={onTakeTest}
            className="min-h-control-min w-full sm:w-auto"
          >
            Take the test
          </Button>
        </StageActionBar>
      )}
    </div>
  )
}
