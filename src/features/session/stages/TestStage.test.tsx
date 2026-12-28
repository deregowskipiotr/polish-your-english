import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { day01 } from '@/content/day-01'
import {
  createEmptyDayProgress,
  type DayProgress,
  type TestAttempt,
} from '@/domain'
import { TestStage } from './TestStage'

function createFixedRng(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 0x100000000
  }
}

describe('TestStage', () => {
  it('shows instant retry on 6/10 without unlocking Day N+1, then passes on 7/10', async () => {
    const user = userEvent.setup()
    const onPassDay = vi.fn().mockResolvedValue(undefined)
    const onContinueToRecap = vi.fn()
    const onReviewToolkit = vi.fn()
    const recordedAttempts: TestAttempt[][] = []

    function ControlledTestStage() {
      const [draft, setDraft] = useState<DayProgress>(
        createEmptyDayProgress(1, '2026-12-22T18:00:00.000Z'),
      )

      return (
        <TestStage
          content={day01}
          draft={draft}
          rng={createFixedRng(123)}
          onAttemptRecorded={(attempts) => {
            recordedAttempts.push(attempts)
            setDraft((prev) => ({ ...prev, testAttempts: attempts }))
          }}
          onPassDay={onPassDay}
          onReviewToolkit={onReviewToolkit}
          onContinueToRecap={onContinueToRecap}
        />
      )
    }

    render(<ControlledTestStage />)

    const visibleGroups = screen.getAllByRole('radiogroup')
    expect(visibleGroups).toHaveLength(10)

    // Answer 6 correctly, 4 intentionally wrong (fails 7/10 threshold)
    let wrongCount = 0
    for (const group of visibleGroups) {
      const radios = within(group).getAllByRole('radio')
      const matchingItem = day01.testBank.find((item) =>
        radios.some((r) => r.textContent === item.options[item.correctIndex]),
      )!
      const correctText = matchingItem.options[matchingItem.correctIndex]
      const wrongText = matchingItem.options.find((opt) => opt !== correctText)!

      if (wrongCount < 4) {
        wrongCount += 1
        await user.click(within(group).getByRole('radio', { name: wrongText }))
      } else {
        await user.click(within(group).getByRole('radio', { name: correctText }))
      }
    }

    // Prompts containing blanks render selected options inline
    expect(
      document.querySelectorAll('[data-blank-filled="true"]').length,
    ).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: 'Check answers' }))

    expect(screen.getByText('6 of 10. One more to pass.')).toBeInTheDocument()
    expect(onPassDay).not.toHaveBeenCalled()
    expect(onContinueToRecap).not.toHaveBeenCalled()
    expect(recordedAttempts).toHaveLength(1)
    expect(recordedAttempts[0][0].passed).toBe(false)

    // Retry and answer 7 correctly, 3 wrong (passes 7/10 threshold)
    await user.click(screen.getByRole('button', { name: 'Retry 10 questions' }))
    expect(screen.getByText('Attempt 2')).toBeInTheDocument()

    const retryGroups = screen.getAllByRole('radiogroup')
    let retryWrong = 0
    for (const group of retryGroups) {
      const radios = within(group).getAllByRole('radio')
      const matchingItem = day01.testBank.find((item) =>
        radios.some((r) => r.textContent === item.options[item.correctIndex]),
      )!
      const correctText = matchingItem.options[matchingItem.correctIndex]
      const wrongText = matchingItem.options.find((opt) => opt !== correctText)!
      if (retryWrong < 3) {
        retryWrong += 1
        await user.click(within(group).getByRole('radio', { name: wrongText }))
      } else {
        await user.click(within(group).getByRole('radio', { name: correctText }))
      }
    }

    await user.click(screen.getByRole('button', { name: 'Check answers' }))

    // Score and wrong answers stay visible on screen before moving to Recap
    expect(screen.getByText('7 of 10. Day passed.')).toBeInTheDocument()
    expect(screen.getAllByText('Wrong')).toHaveLength(3)
    expect(onPassDay).toHaveBeenCalledTimes(1)
    expect(onPassDay.mock.calls[0][0]).toHaveLength(2)
    expect(onPassDay.mock.calls[0][0][1].score).toBe(7)
    expect(onPassDay.mock.calls[0][0][1].passed).toBe(true)
    expect(onContinueToRecap).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Go to Recap' }))
    expect(onContinueToRecap).toHaveBeenCalledTimes(1)
  })
})
