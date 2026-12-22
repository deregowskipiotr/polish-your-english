import { useEffect, useState } from 'react'
import { ArrowRight, Copy, Pin } from 'lucide-react'
import {
  PromptReminder,
  RecordControl,
  WordCountTextarea,
  formatDuration,
} from '@/components/studio'
import { countWords, type DayContent, type DayProgress } from '@/domain'
import type { RecordedAudio } from '@/hooks/useAudioRecorder'
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@/ui'
import { StageActionBar } from './StageActionBar'

export interface Take2StageProps {
  content: DayContent
  draft: DayProgress
  recording: RecordedAudio | null
  onTextChange: (text: string) => void
  onRecorded: (audio: RecordedAudio) => void
  onClearRecording: () => void
  onSaveAndCompare: () => void
}

export function Take2Stage({
  content,
  draft,
  recording,
  onTextChange,
  onRecorded,
  onClearRecording,
  onSaveAndCompare,
}: Take2StageProps) {
  const wordCount = countWords(draft.take2Text)
  const canCompare = draft.take2Text.trim().length > 0 || recording !== null
  const canCopyTake1 =
    draft.take1Text.trim().length > 0 && draft.take2Text !== draft.take1Text
  const [viewportOffsetTop, setViewportOffsetTop] = useState(0)

  // Keep the sticky pinned-phrase strip aligned inside visualViewport on mobile keyboards
  useEffect(() => {
    const vv =
      typeof window !== 'undefined' ? window.visualViewport : null
    if (!vv) return

    const syncOffset = () => {
      setViewportOffsetTop(Math.max(0, Math.round(vv.offsetTop)))
    }
    vv.addEventListener('resize', syncOffset)
    vv.addEventListener('scroll', syncOffset)
    return () => {
      vv.removeEventListener('resize', syncOffset)
      vv.removeEventListener('scroll', syncOffset)
    }
  }, [])

  const readiness = `${recording ? `Audio ${formatDuration(recording.durationSec)}` : 'No audio yet'} · ${wordCount} / ${content.wordTarget} words`

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <Badge indicator className="tabular">
            DAY {content.dayId}
          </Badge>
          <span className="text-xs font-medium tracking-wider uppercase text-muted">
            Take 2 · Upgrade
          </span>
        </div>
        <h1 className="text-2xl font-light text-text sm:text-3xl">
          Deliver your second take with your pinned phrases
        </h1>
      </div>

      {/* Compact sticky pinned-phrase strip for mobile soft-keyboard ergonomics */}
      <div
        aria-label="Pinned phrases to include"
        style={
          viewportOffsetTop > 0
            ? { top: `calc(4.25rem + ${viewportOffsetTop}px)` }
            : undefined
        }
        className="sticky top-[4.25rem] z-20 flex flex-wrap items-center gap-2 rounded-md border border-border-copper bg-smoke-elevated/95 px-3 py-2.5 backdrop-blur-md"
      >
        <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-medium tracking-wider uppercase text-accent">
          <Pin aria-hidden="true" className="size-3.5 stroke-[1.75]" />
          <span>Pinned</span>
        </span>
        {draft.pinnedPhrases.map((phrase) => (
          <Badge key={phrase} className="normal-case tracking-wide">
            {phrase}
          </Badge>
        ))}
      </div>

      <PromptReminder prompt={content.prompt} />

      <Card>
        <CardHeader className="pb-2">
          <span className="tabular text-xs font-medium tracking-wider uppercase text-accent">
            01 · Say it again
          </span>
          <CardTitle className="text-lg">Record your upgraded take</CardTitle>
        </CardHeader>
        <CardContent className="pb-6">
          <RecordControl
            label="Take 2"
            initialRecording={recording}
            onRecorded={onRecorded}
            onClear={onClearRecording}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="tabular text-xs font-medium tracking-wider uppercase text-accent">
              02 · Rewrite it
            </span>
            {canCopyTake1 && (
              <button
                type="button"
                onClick={() => onTextChange(draft.take1Text)}
                className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-sm px-2 text-xs font-medium text-muted transition-colors duration-150 hover:text-accent"
              >
                <Copy aria-hidden="true" className="size-3.5 stroke-[1.75]" />
                <span>Copy Take 1 to edit</span>
              </button>
            )}
          </div>
          <CardTitle className="text-lg">Write your refined version</CardTitle>
        </CardHeader>
        <CardContent className="pb-6">
          <WordCountTextarea
            label="Take 2 Draft"
            value={draft.take2Text}
            onValueChange={onTextChange}
            wordTarget={content.wordTarget}
            placeholder="Weave your three pinned phrases naturally into your response."
          />
        </CardContent>
      </Card>

      <StageActionBar status={readiness}>
        <Button
          variant="smoked"
          size="lg"
          disabled={!canCompare}
          rightIcon={<ArrowRight />}
          onClick={onSaveAndCompare}
          className="min-h-control-min w-full sm:w-auto"
        >
          Save and compare
        </Button>
      </StageActionBar>
    </div>
  )
}
