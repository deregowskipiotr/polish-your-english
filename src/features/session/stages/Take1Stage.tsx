import { useState } from 'react'
import { ArrowRight, Keyboard, Mic } from 'lucide-react'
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

export interface Take1StageProps {
  content: DayContent
  draft: DayProgress
  recording: RecordedAudio | null
  onTextChange: (text: string) => void
  onRecorded: (audio: RecordedAudio) => void
  onClearRecording: () => void
  onContinue: () => void
}

export function Take1Stage({
  content,
  draft,
  recording,
  onTextChange,
  onRecorded,
  onClearRecording,
  onContinue,
}: Take1StageProps) {
  const micSupported =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices?.getUserMedia === 'function' &&
    typeof MediaRecorder !== 'undefined'

  const [textOnlyMode, setTextOnlyMode] = useState(!micSupported)
  const wordCount = countWords(draft.take1Text)
  const hasText = draft.take1Text.trim().length > 0
  const hasAudio = recording !== null
  const canContinue = hasText || hasAudio

  const audioStatus = textOnlyMode
    ? 'Text-only mode'
    : recording
      ? `Audio ${formatDuration(recording.durationSec)}`
      : 'No audio yet'

  const readiness = `${audioStatus} · ${wordCount} / ${content.wordTarget} words`

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Badge indicator className="tabular">
              DAY {content.dayId}
            </Badge>
            <span className="text-xs font-medium tracking-wider uppercase text-muted">
              Take 1 · Baseline
            </span>
          </div>

          <Button
            variant="smoked"
            size="sm"
            leftIcon={textOnlyMode ? <Mic /> : <Keyboard />}
            onClick={() => setTextOnlyMode((current) => !current)}
            className="min-h-control-min"
          >
            {textOnlyMode ? 'Use microphone' : 'Text-only mode'}
          </Button>
        </div>

        <h1 className="text-2xl font-light text-text sm:text-3xl">
          {content.title}
        </h1>
      </div>

      <PromptReminder
        prompt={content.prompt}
        defaultOpen={!hasText && !hasAudio}
      />

      {!textOnlyMode && (
        <Card>
          <CardHeader className="pb-2">
            <span className="tabular text-xs font-medium tracking-wider uppercase text-accent">
              01 · Say it
            </span>
            <CardTitle className="text-lg">Speak your first take</CardTitle>
          </CardHeader>
          <CardContent className="pb-6">
            <RecordControl
              label="Take 1"
              initialRecording={recording}
              onRecorded={onRecorded}
              onClear={onClearRecording}
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="pb-2">
          <span className="tabular text-xs font-medium tracking-wider uppercase text-accent">
            {textOnlyMode ? '01 · Write it' : '02 · Write it'}
          </span>
          <CardTitle className="text-lg">Draft your response</CardTitle>
        </CardHeader>
        <CardContent className="pb-6">
          <WordCountTextarea
            label="Take 1 Draft"
            value={draft.take1Text}
            onValueChange={onTextChange}
            wordTarget={content.wordTarget}
            placeholder="Write what you would naturally say or send right now—no need to polish yet."
            helperText={
              textOnlyMode
                ? 'Commute mode active: your written draft is enough to move into the Toolkit.'
                : 'Capture your first instinct so you can clearly measure your upgrade in Compare.'
            }
          />
        </CardContent>
      </Card>

      <StageActionBar status={readiness}>
        <Button
          variant="smoked"
          size="lg"
          disabled={!canContinue}
          rightIcon={<ArrowRight />}
          onClick={onContinue}
          className="min-h-control-min w-full sm:w-auto"
        >
          Continue to Toolkit
        </Button>
      </StageActionBar>
    </div>
  )
}
