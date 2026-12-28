import 'fake-indexeddb/auto'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { day01 } from '@/content/day-01'
import { SecondTakeDB, passDayAtomically } from '@/data'
import type { TestAttempt } from '@/domain'
import type { ArchiveTab } from '@/hooks/useHashRoute'
import { ArchiveDayView } from './ArchiveDayView'

let testDb: SecondTakeDB
let dbCounter = 0

beforeEach(() => {
  dbCounter += 1
  testDb = new SecondTakeDB(`second-take-archive-test-${dbCounter}`)
})

afterEach(async () => {
  testDb.close()
  await testDb.delete()
})

describe('ArchiveDayView', () => {
  it('renders Compare, Toolkit, Test, Recap tabs and displays recorded test answers', async () => {
    const user = userEvent.setup()
    const attempt1: TestAttempt = {
      attemptNumber: 1,
      score: 6,
      total: 10,
      passed: false,
      missedIds: ['d1-t1', 'd1-t2', 'd1-t3', 'd1-t4'],
      completedAt: '2026-12-27T10:00:00.000Z',
    }
    const attempt2: TestAttempt = {
      attemptNumber: 2,
      score: 9,
      total: 10,
      passed: true,
      missedIds: ['d1-t1'],
      responses: day01.testBank.map((item) => {
        const pickedWrong = item.id === 'd1-t1'
        const selectedOption = pickedWrong
          ? item.options.find((_, idx) => idx !== item.correctIndex)!
          : item.options[item.correctIndex]
        return {
          questionId: item.id,
          selectedOption,
          correct: !pickedWrong,
        }
      }),
      completedAt: '2026-12-27T10:05:00.000Z',
    }

    await passDayAtomically(1, [attempt1, attempt2], testDb)

    function ControlledArchive() {
      const [tab, setTab] = useState<ArchiveTab>('compare')
      return (
        <ArchiveDayView
          dayId={1}
          tab={tab}
          content={day01}
          database={testDb}
          onChangeTab={setTab}
          onBackToJourney={() => undefined}
        />
      )
    }

    render(<ControlledArchive />)

    const tablist = await screen.findByRole('tablist', {
      name: 'Day 1 archive tabs',
    })
    const tabs = within(tablist).getAllByRole('tab')
    expect(tabs.map((el) => el.textContent)).toEqual([
      'Compare',
      'Toolkit',
      'Test',
      'Recap',
    ])

    await user.click(within(tablist).getByRole('tab', { name: 'Test' }))

    // Defaults to passing Attempt 2 (9/10) with exact recorded answers
    expect(
      await screen.findByText(/9 of 10 correct · Passed/),
    ).toBeInTheDocument()
    expect(screen.getAllByText('Wrong')).toHaveLength(1)
    expect(screen.getAllByText('Correct')).toHaveLength(9)
    expect(screen.getAllByText('(your answer)')).toHaveLength(10)

    // Switch to older Attempt 1 (no saved responses) -> falls back cleanly via missedIds
    await user.click(
      screen.getByRole('button', { name: 'Attempt 1 (6/10)' }),
    )
    expect(
      screen.getByText(/6 of 10 correct · Did not pass/),
    ).toBeInTheDocument()
    expect(screen.getAllByText('Wrong')).toHaveLength(4)
    expect(screen.getAllByText('Correct')).toHaveLength(6)
    expect(
      screen.getByText('Your score and correct answers are shown below for review.'),
    ).toBeInTheDocument()
  })
})
