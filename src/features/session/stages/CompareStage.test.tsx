import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { day01 } from '@/content/day-01'
import { createEmptyDayProgress } from '@/domain'
import type { RecordedAudio } from '@/hooks/useAudioRecorder'
import { CompareStage } from './CompareStage'

let playSpy: ReturnType<typeof vi.spyOn>
let pauseSpy: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  if (!URL.createObjectURL) {
    URL.createObjectURL = vi.fn(() => 'blob:mock-url')
  }
  if (!URL.revokeObjectURL) {
    URL.revokeObjectURL = vi.fn()
  }
  playSpy = vi
    .spyOn(HTMLMediaElement.prototype, 'play')
    .mockResolvedValue(undefined)
  pauseSpy = vi
    .spyOn(HTMLMediaElement.prototype, 'pause')
    .mockImplementation(() => undefined)
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('CompareStage', () => {
  it('highlights exact pinned phrases in Take 2 and pauses Take 1 when Take 2 starts playing', async () => {
    const user = userEvent.setup()
    const audio1: RecordedAudio = {
      blob: new Blob([new Uint8Array([1, 2])], { type: 'audio/webm' }),
      mimeType: 'audio/webm',
      durationSec: 45,
    }
    const audio2: RecordedAudio = {
      blob: new Blob([new Uint8Array([3, 4])], { type: 'audio/webm' }),
      mimeType: 'audio/webm',
      durationSec: 52,
    }

    const draft = {
      ...createEmptyDayProgress(1, '2026-12-22T18:00:00.000Z'),
      take1Text: 'Maybe we can wait on those features.',
      take2Text:
        'I would hold off on those features. My main concern is that we protect the launch window.',
      pinnedPhrases: [
        'I would hold off on',
        'my main concern is that',
        'revisit this once we ship',
      ],
    }

    render(
      <CompareStage
        content={day01}
        draft={draft}
        take1Recording={audio1}
        take2Recording={audio2}
        onSelfChecksChange={vi.fn()}
        onTakeTest={vi.fn()}
      />,
    )

    // Verify exact substring matches highlighted (case-insensitive)
    const take2Container = screen.getByTestId('take2-highlighted')
    const marks = take2Container.querySelectorAll('mark[data-match="true"]')
    expect(marks).toHaveLength(2)
    expect(marks[0].textContent).toBe('I would hold off on')
    expect(marks[1].textContent).toBe('My main concern is that')
    expect(screen.getByText(/Exact phrase matches: 2 \/ 3/)).toBeInTheDocument()

    // Mutually exclusive playback: playing Take 2 forces Take 1 to pause
    const player1 = screen.getByTestId('player-take1')
    const player2 = screen.getByTestId('player-take2')

    const playTake1 = within(player1).getByRole('button', {
      name: 'Play Take 1 audio',
    })
    const playTake2 = within(player2).getByRole('button', {
      name: 'Play Take 2 audio',
    })

    await user.click(playTake1)
    expect(playSpy).toHaveBeenCalledTimes(1)
    expect(playTake1).toHaveAttribute('aria-pressed', 'true')

    pauseSpy.mockClear()
    await user.click(playTake2)
    expect(playSpy).toHaveBeenCalledTimes(2)
    expect(pauseSpy).toHaveBeenCalled()
    expect(playTake2).toHaveAttribute('aria-pressed', 'true')
  })
})
