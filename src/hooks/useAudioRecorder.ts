import { useCallback, useEffect, useRef, useState } from 'react'

export const PREFERRED_AUDIO_MIME_TYPES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/mp4',
] as const

export type RecorderStatus =
  | 'idle'
  | 'requesting'
  | 'recording'
  | 'stopped'
  | 'unsupported'
  | 'error'

export interface RecordedAudio {
  blob: Blob
  mimeType: string
  durationSec: number
}

export interface UseAudioRecorderOptions {
  onRecordingComplete?: (audio: RecordedAudio) => void
}

export function selectSupportedMimeType(
  isTypeSupported?: (mimeType: string) => boolean,
): string {
  const probe =
    isTypeSupported ??
    (typeof MediaRecorder !== 'undefined' &&
    typeof MediaRecorder.isTypeSupported === 'function'
      ? (type: string) => MediaRecorder.isTypeSupported(type)
      : undefined)

  if (!probe) {
    return ''
  }

  for (const candidate of PREFERRED_AUDIO_MIME_TYPES) {
    try {
      if (probe(candidate)) {
        return candidate
      }
    } catch {
      // Ignore browser-specific probe errors and try fallback.
    }
  }

  return ''
}

function formatMicError(err: unknown): string {
  if (err instanceof DOMException) {
    if (
      err.name === 'NotAllowedError' ||
      err.name === 'PermissionDeniedError'
    ) {
      return 'Microphone permission was denied. Allow mic access in your browser settings or switch to text-only mode.'
    }
    if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
      return 'No microphone was detected on this device. You can continue in text-only mode.'
    }
    if (err.name === 'NotReadableError') {
      return 'Your microphone is in use by another app. Close it and try again.'
    }
  }
  return 'Could not start audio recording. You can try again or continue in text-only mode.'
}

export function useAudioRecorder(options: UseAudioRecorderOptions = {}) {
  const onCompleteRef = useRef(options.onRecordingComplete)

  useEffect(() => {
    onCompleteRef.current = options.onRecordingComplete
  }, [options.onRecordingComplete])

  const isSupported =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices?.getUserMedia === 'function' &&
    typeof MediaRecorder !== 'undefined'

  const [status, setStatus] = useState<RecorderStatus>(
    isSupported ? 'idle' : 'unsupported',
  )
  const [elapsedSec, setElapsedSec] = useState(0)
  const [error, setError] = useState<string | null>(
    isSupported
      ? null
      : 'Audio recording is unavailable in this browser. Switch to text-only mode to continue.',
  )
  const [result, setResult] = useState<RecordedAudio | null>(null)

  const levelElementRef = useRef<HTMLDivElement | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const rafRef = useRef<number | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startedAtRef = useRef<number>(0)
  const intentionalStopRef = useRef<boolean>(false)

  const setMicLevelVar = useCallback((value: number) => {
    const el = levelElementRef.current
    if (el) {
      el.style.setProperty('--mic-level', value.toFixed(3))
    }
  }, [])

  const cleanupMedia = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (timerRef.current !== null) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop()
      }
      streamRef.current = null
    }
    if (audioContextRef.current) {
      void audioContextRef.current.close().catch(() => undefined)
      audioContextRef.current = null
    }
    analyserRef.current = null
    mediaRecorderRef.current = null
    setMicLevelVar(0)
  }, [setMicLevelVar])

  // Protect against accidentally closing tab mid-recording
  useEffect(() => {
    if (status !== 'recording') {
      return
    }
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [status])

  useEffect(() => {
    return () => {
      intentionalStopRef.current = true
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== 'inactive'
      ) {
        try {
          mediaRecorderRef.current.stop()
        } catch {
          // Ignore teardown errors.
        }
      }
      cleanupMedia()
    }
  }, [cleanupMedia])

  const startMeterLoop = useCallback(
    (stream: MediaStream) => {
      const reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reducedMotion || typeof AudioContext === 'undefined') {
        setMicLevelVar(0)
        return
      }

      try {
        const ctx = new AudioContext()
        const source = ctx.createMediaStreamSource(stream)
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 256
        source.connect(analyser)

        audioContextRef.current = ctx
        analyserRef.current = analyser

        const buffer = new Uint8Array(analyser.frequencyBinCount)

        const tick = () => {
          const currentAnalyser = analyserRef.current
          if (!currentAnalyser) return

          currentAnalyser.getByteTimeDomainData(buffer)
          let sumSquares = 0
          for (let i = 0; i < buffer.length; i += 1) {
            const centered = (buffer[i] - 128) / 128
            sumSquares += centered * centered
          }
          const rms = Math.sqrt(sumSquares / buffer.length)
          const normalized = Math.min(1, rms * 3.2)
          setMicLevelVar(normalized)

          rafRef.current = requestAnimationFrame(tick)
        }

        rafRef.current = requestAnimationFrame(tick)
      } catch {
        setMicLevelVar(0)
      }
    },
    [setMicLevelVar],
  )

  const start = useCallback(async () => {
    if (!isSupported) {
      setStatus('unsupported')
      return
    }
    if (status === 'recording' || status === 'requesting') {
      return
    }

    setError(null)
    setResult(null)
    setElapsedSec(0)
    setStatus('requesting')
    intentionalStopRef.current = false
    chunksRef.current = []

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      const preferredMime = selectSupportedMimeType()
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream)

      const actualMime = recorder.mimeType || preferredMime || 'audio/webm'
      mediaRecorderRef.current = recorder

      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      recorder.onerror = () => {
        intentionalStopRef.current = true
        cleanupMedia()
        setError('Recording was interrupted. Tap to record again or switch to text-only mode.')
        setStatus('error')
      }

      recorder.onstop = () => {
        const durationSec = Math.max(
          0,
          Math.round((Date.now() - startedAtRef.current) / 1000),
        )
        const capturedChunks = [...chunksRef.current]
        chunksRef.current = []
        const interrupted = !intentionalStopRef.current

        cleanupMedia()

        if (capturedChunks.length === 0) {
          setElapsedSec(0)
          setError(
            interrupted
              ? 'Recording ended unexpectedly before audio was captured.'
              : 'No audio was captured. Try speaking closer to the microphone.',
          )
          setStatus('error')
          return
        }

        const blob = new Blob(capturedChunks, { type: actualMime })
        const audio: RecordedAudio = {
          blob,
          mimeType: actualMime,
          durationSec,
        }

        setElapsedSec(durationSec)
        setResult(audio)
        setStatus('stopped')
        if (interrupted) {
          setError('Recording stopped automatically (for example after switching apps). Your captured audio was saved.')
        }
        onCompleteRef.current?.(audio)
      }

      // Handle unexpected track ending (e.g. Bluetooth disconnect or mobile call)
      for (const track of stream.getAudioTracks()) {
        track.addEventListener('ended', () => {
          if (recorder.state !== 'inactive') {
            recorder.stop()
          }
        })
      }

      startedAtRef.current = Date.now()
      recorder.start(250)
      startMeterLoop(stream)

      timerRef.current = setInterval(() => {
        setElapsedSec(Math.floor((Date.now() - startedAtRef.current) / 1000))
      }, 250)

      setStatus('recording')
    } catch (err) {
      cleanupMedia()
      setError(formatMicError(err))
      setStatus('error')
    }
  }, [cleanupMedia, isSupported, startMeterLoop, status])

  const stop = useCallback(() => {
    const recorder = mediaRecorderRef.current
    if (!recorder || recorder.state === 'inactive') {
      return
    }
    intentionalStopRef.current = true
    try {
      recorder.stop()
    } catch {
      cleanupMedia()
      setStatus('error')
      setError('Unable to finalize recording cleanly.')
    }
  }, [cleanupMedia])

  const reset = useCallback(() => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== 'inactive'
    ) {
      intentionalStopRef.current = true
      try {
        mediaRecorderRef.current.stop()
      } catch {
        // Ignore stop errors during reset.
      }
    }
    cleanupMedia()
    chunksRef.current = []
    setElapsedSec(0)
    setResult(null)
    setError(null)
    setStatus(isSupported ? 'idle' : 'unsupported')
  }, [cleanupMedia, isSupported])

  return {
    status,
    elapsedSec,
    error,
    result,
    isSupported,
    levelElementRef,
    start,
    stop,
    reset,
  }
}
