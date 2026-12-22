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

function getOptionForPrompt(prompt: string, answerText: string) {
  const heading = screen.getByText(prompt)
  const card = heading.closest('[class*="group"]') ?? heading.parentElement!.parentElement!.parentElement!
  return within(card as HTMLElement).getByRole('radio', { name: answerText })
}

describe('TestStage', () => {
  it('shows instant retry on 5/6 without unlocking Day N+1, then passes on 6/6', async () => {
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
    expect(visibleGroups).toHaveLength(6)

    // Answer 5 correctly, 1 intentionally wrong
    let wrongUsed = false
    for (const group of visibleGroups) {
      const radios = within(group).getAllByRole('radio')
      const matchingItem = day01.testBank.find((item) =>
        radios.some((r) => r.textContent === item.options[item.correctIndex]),
      )!
      const correctText = matchingItem.options[matchingItem.correctIndex]
      const wrongText = matchingItem.options.find((opt) => opt !== correctText)!

      if (!wrongUsed) {
        wrongUsed = true
        await user.click(getOptionForPrompt(matchingItem.prompt, wrongText))
      } else {
        await user.click(getOptionForPrompt(matchingItem.prompt, correctText))
      }
    }

    await user.click(screen.getByRole('button', { name: 'Check answers' }))

    expect(screen.getByText('5 of 6. One to go.')).toBeInTheDocument()
    expect(onPassDay).not.toHaveBeenCalled()
    expect(onContinueToRecap).not.toHaveBeenCalled()
    expect(recordedAttempts).toHaveLength(1)
    expect(recordedAttempts[0][0].passed).toBe(false)

    // Retry and answer all 6 correctly
    await user.click(screen.getByRole('button', { name: 'Retry 6 questions' }))
    expect(screen.getByText('Attempt 2')).toBeInTheDocument()

    const retryGroups = screen.getAllByRole('radiogroup')
    for (const group of retryGroups) {
      const radios = within(group).getAllByRole('radio')
      const matchingItem = day01.testBank.find((item) =>
        radios.some((r) => r.textContent === item.options[item.correctIndex]),
      )!
      const correctText = matchingItem.options[matchingItem.correctIndex]
      await user.click(within(group).getByRole('radio', { name: correctText }))
    }

    await user.click(screen.getByRole('button', { name: 'Check answers' }))

    expect(onPassDay).toHaveBeenCalledTimes(1)
    expect(onPassDay.mock.calls[0][0]).toHaveLength(2)
    expect(onPassDay.mock.calls[0][0][1].passed).toBe(true)
    expect(onContinueToRecap).toHaveBeenCalledTimes(1)
  })
})
