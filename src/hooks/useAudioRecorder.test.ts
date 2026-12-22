import { describe, expect, it } from 'vitest'
import { selectSupportedMimeType } from './useAudioRecorder'

describe('selectSupportedMimeType', () => {
  it('prefers audio/webm;codecs=opus when supported', () => {
    expect(
      selectSupportedMimeType((mime) => mime === 'audio/webm;codecs=opus' || mime === 'audio/mp4'),
    ).toBe('audio/webm;codecs=opus')
  })

  it('falls back to audio/mp4 for Safari when webm is unsupported', () => {
    expect(selectSupportedMimeType((mime) => mime === 'audio/mp4')).toBe(
      'audio/mp4',
    )
  })

  it('returns empty string when no preferred codec is supported', () => {
    expect(selectSupportedMimeType(() => false)).toBe('')
  })
})
