import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProgressSegments } from './ProgressSegments'

describe('ProgressSegments', () => {
  it('always renders exactly 10 segments with accurate accessible labels and states', () => {
    render(
      <ProgressSegments
        segments={['passed', 'missed', 'passed', 'pending']}
        label="Day 1 test progress"
      />,
    )

    const group = screen.getByRole('list', { name: 'Day 1 test progress' })
    const items = within(group).getAllByRole('listitem')

    expect(items).toHaveLength(10)
    expect(items[0]).toHaveAttribute('data-status', 'passed')
    expect(items[0]).toHaveAttribute('aria-label', 'Question 1 of 10: passed')
    expect(items[0].querySelector('svg')).toBeNull()

    expect(items[1]).toHaveAttribute('data-status', 'missed')
    expect(items[1]).toHaveAttribute('aria-label', 'Question 2 of 10: missed')
    expect(items[1].querySelector('svg')).not.toBeNull()

    expect(items[2]).toHaveAttribute('data-status', 'passed')
    expect(items[2]).toHaveAttribute('aria-label', 'Question 3 of 10: passed')

    for (let i = 3; i < 10; i += 1) {
      expect(items[i]).toHaveAttribute('data-status', 'pending')
      expect(items[i]).toHaveAttribute(
        'aria-label',
        `Question ${i + 1} of 10: pending`,
      )
      expect(items[i].querySelector('svg')).toBeNull()
    }
  })

  it('caps segment rendering at 10 items even when extra statuses are supplied', () => {
    render(
      <ProgressSegments
        segments={[
          'passed',
          'passed',
          'passed',
          'passed',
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

    expect(items).toHaveLength(10)
    expect(items.every((item) => item.getAttribute('data-status') === 'passed')).toBe(
      true,
    )
  })
})
