import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProgressSegments } from './ProgressSegments'

describe('ProgressSegments', () => {
  it('always renders exactly 6 segments with accurate accessible labels and states', () => {
    render(
      <ProgressSegments
        segments={['passed', 'missed', 'passed', 'pending']}
        label="Day 1 test progress"
      />,
    )

    const group = screen.getByRole('list', { name: 'Day 1 test progress' })
    const items = within(group).getAllByRole('listitem')

    expect(items).toHaveLength(6)
    expect(items[0]).toHaveAttribute('data-status', 'passed')
    expect(items[0]).toHaveAttribute('aria-label', 'Question 1 of 6: passed')
    expect(items[0].querySelector('svg')).toBeNull()

    expect(items[1]).toHaveAttribute('data-status', 'missed')
    expect(items[1]).toHaveAttribute('aria-label', 'Question 2 of 6: missed')
    expect(items[1].querySelector('svg')).not.toBeNull()

    expect(items[2]).toHaveAttribute('data-status', 'passed')
    expect(items[2]).toHaveAttribute('aria-label', 'Question 3 of 6: passed')

    expect(items[3]).toHaveAttribute('data-status', 'pending')
    expect(items[3]).toHaveAttribute('aria-label', 'Question 4 of 6: pending')
    expect(items[3].querySelector('svg')).toBeNull()

    expect(items[4]).toHaveAttribute('data-status', 'pending')
    expect(items[4]).toHaveAttribute('aria-label', 'Question 5 of 6: pending')

    expect(items[5]).toHaveAttribute('data-status', 'pending')
    expect(items[5]).toHaveAttribute('aria-label', 'Question 6 of 6: pending')
  })

  it('caps segment rendering at 6 items even when extra statuses are supplied', () => {
    render(
      <ProgressSegments
        segments={[
          'passed',
          'passed',
          'passed',
          'passed',
          'passed',
          'passed',
          'missed',
        ]}
      />,
    )

    const group = screen.getByRole('list', { name: 'Test progress' })
    const items = within(group).getAllByRole('listitem')

    expect(items).toHaveLength(6)
    expect(items.every((item) => item.getAttribute('data-status') === 'passed')).toBe(
      true,
    )
  })
})
