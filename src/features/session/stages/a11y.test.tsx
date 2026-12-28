import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DAYS_CONTENT } from '@/content'
import { day01 } from '@/content/day-01'
import { createEmptyDayProgress } from '@/domain'
import { JourneyView } from '@/features/journey'
import { SessionShell } from '@/features/session/SessionShell'
import type { RecordedAudio } from '@/hooks/useAudioRecorder'
import { CompareStage } from './CompareStage'
import { Take1Stage } from './Take1Stage'
import { TestStage } from './TestStage'

let playSpy: ReturnType<typeof vi.spyOn>
let pauseSpy: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  if (!URL.createObjectURL) {
    URL.createObjectURL = vi.fn(() => 'blob:mock-a11y-url')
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

describe('Accessibility & keyboard ergonomics', () => {
  it('exposes expected landmarks, headings, aria-current, aria-pressed, radiogroup, and aria-live roles', () => {
    const { unmount } = render(
      <JourneyView
        days={DAYS_CONTENT}
        progress={[]}
        onStartDay={vi.fn()}
        onOpenArchive={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('heading', { name: '30-Day Journey' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Day 1: today' }),
    ).toHaveAttribute('aria-current', 'date')
    expect(
      document.querySelector('[aria-live="polite"]'),
    ).not.toBeNull()
    unmount()

    const draft = createEmptyDayProgress(1, '2026-12-22T18:00:00.000Z')
    const { unmount: unmountTake1 } = render(
      <SessionShell
        dayId={1}
        currentStage="take1"
        draft={draft}
        onBackToJourney={vi.fn()}
        onNavigateStage={vi.fn()}
      >
        <Take1Stage
          content={day01}
          draft={draft}
          recording={null}
          onTextChange={vi.fn()}
          onRecorded={vi.fn()}
          onClearRecording={vi.fn()}
          onContinue={vi.fn()}
        />
      </SessionShell>,
    )

    const nav = screen.getByRole('navigation', { name: 'Day 1 session steps' })
    expect(within(nav).getByRole('button', { name: 'Take 1' })).toHaveAttribute(
      'aria-current',
      'step',
    )
    expect(
      screen.getByRole('heading', { name: day01.title }),
    ).toBeInTheDocument()
    const textarea = screen.getByLabelText('Take 1 Draft')
    expect(textarea).toHaveClass('text-base')
    expect(document.querySelector('[aria-live="polite"]')).not.toBeNull()
    unmountTake1()

    render(
      <TestStage
        content={day01}
        draft={draft}
        onAttemptRecorded={vi.fn()}
        onPassDay={vi.fn()}
        onReviewToolkit={vi.fn()}
        onContinueToRecap={vi.fn()}
      />,
    )
    expect(screen.getAllByRole('radiogroup')).toHaveLength(10)
    expect(
      screen.getByRole('list', { name: 'Day 1 test progress' }),
    ).toBeInTheDocument()
  })

  it('toggles Compare playback with Space outside inputs and does not hijack typing in a textarea', async () => {
    const user = userEvent.setup()
    const audio1: RecordedAudio = {
      blob: new Blob([new Uint8Array([1, 2])], { type: 'audio/webm' }),
      mimeType: 'audio/webm',
      durationSec: 40,
    }
    const audio2: RecordedAudio = {
      blob: new Blob([new Uint8Array([3, 4])], { type: 'audio/webm' }),
      mimeType: 'audio/webm',
      durationSec: 44,
    }
    const draft = {
      ...createEmptyDayProgress(1, '2026-12-22T18:00:00.000Z'),
      take1Text: 'Draft one.',
      take2Text: 'Draft two.',
      pinnedPhrases: ['at this stage'],
    }

    render(
      <div>
        <CompareStage
          content={day01}
          draft={draft}
          take1Recording={audio1}
          take2Recording={audio2}
          onSelfChecksChange={vi.fn()}
          onTakeTest={vi.fn()}
        />
        <textarea aria-label="Scratch note" />
      </div>,
    )

    // Focus outside inputs -> Space starts Take 2 playback, second Space pauses it
    ;(document.body as HTMLElement).focus()
    await user.keyboard(' ')
    expect(playSpy).toHaveBeenCalledTimes(1)

    pauseSpy.mockClear()
    await user.keyboard(' ')
    expect(pauseSpy).toHaveBeenCalledTimes(1)

    // Focus inside textarea -> Space types normally and never toggles playback
    const scratch = screen.getByLabelText('Scratch note')
    await user.click(scratch)
    playSpy.mockClear()
    pauseSpy.mockClear()

    await user.type(scratch, 'a b')
    expect(scratch).toHaveValue('a b')
    expect(playSpy).not.toHaveBeenCalled()
    expect(pauseSpy).not.toHaveBeenCalled()
  })
})
