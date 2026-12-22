import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type RefObject,
} from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/ui'
import { formatDuration } from './formatDuration'

export interface AudioPlayerHandle {
  play: () => void
  pause: () => void
  toggle: () => void
}

export interface AudioPlayerBarProps {
  blob: Blob
  durationSec?: number
  label?: string
  forcePause?: boolean
  onPlayStart?: () => void
  onPause?: () => void
  className?: string
  testId?: string
  playerRef?: RefObject<AudioPlayerHandle | null>
}

export function AudioPlayerBar({
  blob,
  durationSec = 0,
  label = 'Audio recording',
  forcePause = false,
  onPlayStart,
  onPause,
  className,
  testId,
  playerRef,
}: AudioPlayerBarProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playback, setPlayback] = useState<{ blob: Blob; playing: boolean }>({
    blob,
    playing: false,
  })
  const [timeState, setTimeState] = useState<{ blob: Blob; value: number }>({
    blob,
    value: 0,
  })
  const [loadedDuration, setLoadedDuration] = useState<{
    blob: Blob
    value: number
  } | null>(null)

  const isPlaying = playback.blob === blob && playback.playing
  const currentTime = timeState.blob === blob ? timeState.value : 0
  const mediaDuration =
    loadedDuration?.blob === blob ? loadedDuration.value : 0

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || typeof URL.createObjectURL !== 'function') {
      return
    }
    const url = URL.createObjectURL(blob)
    audio.src = url
    if (typeof audio.load === 'function') {
      try {
        audio.load()
      } catch {
        // Ignore unimplemented load() in minimal DOM environments.
      }
    }

    return () => {
      try {
        audio.pause()
      } catch {
        // Ignore unimplemented pause() in minimal DOM environments.
      }
      audio.removeAttribute('src')
      URL.revokeObjectURL(url)
    }
  }, [blob])

  useEffect(() => {
    if (forcePause) {
      try {
        audioRef.current?.pause()
      } catch {
        // Ignore unimplemented pause() in minimal DOM environments.
      }
    }
  }, [forcePause])

  const effectiveDuration = Math.max(mediaDuration, durationSec, currentTime, 0)
  const progress =
    effectiveDuration > 0
      ? Math.min(1, Math.max(0, currentTime / effectiveDuration))
      : 0

  const startPlayback = async () => {
    const audio = audioRef.current
    if (!audio) return
    onPlayStart?.()
    try {
      await audio.play()
      setPlayback({ blob, playing: true })
    } catch {
      setPlayback({ blob, playing: false })
    }
  }

  const pausePlayback = () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      audio.pause()
    } catch {
      // Ignore unimplemented pause() in minimal DOM environments.
    }
    setPlayback({ blob, playing: false })
    onPause?.()
  }

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback()
      return
    }
    void startPlayback()
  }

  useImperativeHandle(playerRef, () => ({
    play: () => {
      void startPlayback()
    },
    pause: () => {
      pausePlayback()
    },
    toggle: () => {
      togglePlay()
    },
  }))

  const seekTo = (nextTime: number) => {
    const audio = audioRef.current
    if (!audio || effectiveDuration <= 0) return
    const clamped = Math.min(effectiveDuration, Math.max(0, nextTime))
    audio.currentTime = clamped
    setTimeState({ blob, value: clamped })
  }

  return (
    <div
      data-testid={testId}
      className={cn(
        'flex items-center gap-3 rounded-md border border-border-hairline bg-smoke/75 px-3 py-2',
        className,
      )}
    >
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const rawDuration = event.currentTarget.duration
          if (Number.isFinite(rawDuration) && rawDuration > 0) {
            setLoadedDuration({ blob, value: rawDuration })
          }
        }}
        onTimeUpdate={(event) => {
          setTimeState({ blob, value: event.currentTarget.currentTime })
        }}
        onPlay={() => {
          setPlayback({ blob, playing: true })
        }}
        onPause={() => {
          setPlayback({ blob, playing: false })
        }}
        onEnded={() => {
          setPlayback({ blob, playing: false })
          setTimeState({ blob, value: 0 })
          onPause?.()
        }}
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={isPlaying}
        className={cn(
          'inline-flex min-h-control-min min-w-control-min shrink-0 cursor-pointer items-center justify-center',
          'rounded-md border border-border-hairline bg-smoke-elevated text-text',
          'transition-colors duration-150 hover:border-border-copper hover:text-accent',
        )}
      >
        {isPlaying ? (
          <Pause aria-hidden="true" className="size-4 stroke-[1.75]" />
        ) : (
          <Play aria-hidden="true" className="size-4 stroke-[1.75]" />
        )}
      </button>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="truncate font-medium tracking-wide text-text/85">
            {label}
          </span>
          <span className="tabular shrink-0 text-muted">
            {formatDuration(currentTime)} / {formatDuration(effectiveDuration)}
          </span>
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label={`Seek ${label}`}
          aria-valuemin={0}
          aria-valuemax={Math.round(effectiveDuration)}
          aria-valuenow={Math.round(currentTime)}
          onClick={(event) => {
            if (effectiveDuration <= 0) return
            const rect = event.currentTarget.getBoundingClientRect()
            const ratio =
              rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0
            seekTo(ratio * effectiveDuration)
          }}
          onKeyDown={(event) => {
            if (effectiveDuration <= 0) return
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              seekTo(currentTime + 5)
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault()
              seekTo(currentTime - 5)
            }
          }}
          className="relative flex h-4 cursor-pointer items-center"
        >
          <div className="h-[2px] w-full overflow-hidden rounded-sm bg-border-hairline">
            <div
              className="h-full w-full origin-left bg-accent transition-transform duration-75 ease-linear"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
