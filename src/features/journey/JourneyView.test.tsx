import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { day01 } from '@/content/day-01'
import { day02 } from '@/content/day-02'
import { createEmptyDayProgress } from '@/domain'
import { JourneyView } from './JourneyView'

const SEED_DAYS = [day01, day02]

describe('JourneyView', () => {
  it('renders Day 1 as Today on fresh state and explains how to unlock locked days', async () => {
    const user = userEvent.setup()
    const onStartDay = vi.fn()
    const onOpenArchive = vi.fn()

    render(
      <JourneyView
        days={SEED_DAYS}
        progress={[]}
        onStartDay={onStartDay}
        onOpenArchive={onOpenArchive}
      />,
    )

    const day1Tile = screen.getByRole('button', { name: 'Day 1: today' })
    expect(day1Tile).toHaveAttribute('aria-current', 'date')
    expect(screen.getByText('Start Take 1')).toBeInTheDocument()

    // Special day labels exist on 7, 14, 21, 28, and 30
    expect(
      screen.getByRole('button', { name: 'Day 7 (Review): locked' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Day 30 (Retake 1): locked' }),
    ).toBeInTheDocument()

    const day2Tile = screen.getByRole('button', { name: 'Day 2: locked' })
    await user.click(day2Tile)
    expect(screen.getByText('Complete Day 1 to unlock')).toBeInTheDocument()
    expect(onOpenArchive).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Start Take 1' }))
    expect(onStartDay).toHaveBeenCalledWith(1, 'take1')
  })

  it('displays yesterday futureNote on Day 2 and opens Archive when clicking passed Day 1 tile', async () => {
    const user = userEvent.setup()
    const onStartDay = vi.fn()
    const onOpenArchive = vi.fn()

    const day1Passed = {
      ...createEmptyDayProgress(1, '2026-12-21T10:00:00.000Z'),
      status: 'passed' as const,
      passedAt: '2026-12-21T10:30:00.000Z',
      futureNote: 'Open with the recommendation in sentence one.',
    }

    render(
      <JourneyView
        days={SEED_DAYS}
        progress={[day1Passed]}
        onStartDay={onStartDay}
        onOpenArchive={onOpenArchive}
      />,
    )

    expect(screen.getByTestId('yesterday-note')).toHaveTextContent(
      'Open with the recommendation in sentence one.',
    )
    expect(
      screen.getByRole('button', { name: 'Day 2: today' }),
    ).toHaveAttribute('aria-current', 'date')

    const day1Tile = screen.getByRole('button', { name: 'Day 1: passed' })
    await user.click(day1Tile)
    expect(onOpenArchive).toHaveBeenCalledWith(1)
  })
})
