import { AlertCircle, Mic, RotateCcw, Square } from 'lucide-react'
import {
  useAudioRecorder,
  type RecordedAudio,
} from '@/hooks/useAudioRecorder'
import { Button, cn } from '@/ui'
import { AudioPlayerBar } from './AudioPlayerBar'
import { formatDuration } from './formatDuration'

export interface RecordControlProps {
  label?: string
  initialRecording?: RecordedAudio | null
  onRecorded: (audio: RecordedAudio) => void
  onClear?: () => void
  disabled?: boolean
  className?: string
}

export function RecordControl({
  label = 'Voice take',
  initialRecording = null,
  onRecorded,
  onClear,
  disabled = false,
  className,
}: RecordControlProps) {
  const {
    status,
    elapsedSec,
    error,
    result,
    levelElementRef,
    start,
    stop,
    reset,
  } = useAudioRecorder({
    onRecordingComplete: onRecorded,
  })

  const activeRecording = result ?? initialRecording
  const isRecording = status === 'recording'
  const isRequesting = status === 'requesting'
  const displayDuration = isRecording
    ? elapsedSec
    : activeRecording?.durationSec ?? elapsedSec

  const statusText = isRecording
    ? 'Recording live'
    : isRequesting
      ? 'Requesting microphone'
      : activeRecording
        ? 'Take captured'
        : status === 'unsupported'
          ? 'Microphone unavailable'
          : 'Ready to record'

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <div className="flex items-center gap-4">
        {/* Sole rounded-full exception in the app: studio RecordControl */}
        <div
          ref={levelElementRef}
          className="relative flex size-16 shrink-0 items-center justify-center"
        >
          <span
            aria-hidden="true"
            className="record-halo pointer-events-none absolute inset-0 rounded-full"
          />
          <button
            type="button"
            disabled={disabled || isRequesting || status === 'unsupported'}
            onClick={() => {
              if (isRecording) {
                stop()
              } else {
                void start()
              }
            }}
            aria-label={isRecording ? `Stop recording ${label}` : `Record ${label}`}
            aria-pressed={isRecording}
            className={cn(
              'relative z-10 inline-flex size-14 cursor-pointer items-center justify-center rounded-full border',
              'transition-[background-color,border-color,color] duration-200 ease-out',
              isRecording
                ? 'border-accent bg-decor/30 text-accent hover:border-accent hover:bg-decor/40'
                : 'border-border-strong bg-smoke-elevated text-text hover:border-border-copper hover:text-accent',
              'disabled:cursor-not-allowed disabled:border-subtle/40 disabled:text-subtle disabled:opacity-60',
            )}
          >
            {isRecording ? (
              <Square aria-hidden="true" className="size-4 fill-current stroke-[1.75]" />
            ) : (
              <Mic aria-hidden="true" className="size-5 stroke-[1.75]" />
            )}
          </button>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-baseline gap-2.5">
            <span className="tabular text-xl font-light text-text">
              {formatDuration(displayDuration)}
            </span>
            <span
              className={cn(
                'text-xs font-medium tracking-wider uppercase',
                isRecording ? 'text-accent' : 'text-muted',
              )}
            >
              {statusText}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted">
            {isRecording
              ? 'Speak naturally, then tap stop when you finish.'
              : activeRecording
                ? 'Play back below or record another take to replace it.'
                : 'Tap the mic to speak your response before writing.'}
          </p>
        </div>

        {activeRecording && !isRecording && onClear && (
          <Button
            variant="smoked"
            size="sm"
            leftIcon={<RotateCcw />}
            onClick={() => {
              reset()
              onClear()
            }}
            className="min-h-control-min shrink-0"
          >
            Retake
          </Button>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-border-copper bg-match-wash px-3.5 py-2.5 text-xs leading-relaxed text-text"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-accent stroke-[1.75]"
          />
          <span>{error}</span>
        </div>
      )}

      {activeRecording && !isRecording && (
        <AudioPlayerBar
          blob={activeRecording.blob}
          durationSec={activeRecording.durationSec}
          label={`${label} preview`}
        />
      )}
    </div>
  )
}
