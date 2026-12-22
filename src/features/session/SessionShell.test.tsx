import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { createEmptyDayProgress } from '@/domain'
import { SessionShell } from './SessionShell'

describe('SessionShell', () => {
  it('marks the active stage with aria-current="step" and disables unreached future steps', () => {
    const draft = createEmptyDayProgress(1, '2026-12-22T18:00:00.000Z')

    render(
      <SessionShell
        dayId={1}
        currentStage="take1"
        draft={draft}
        onBackToJourney={vi.fn()}
        onNavigateStage={vi.fn()}
      >
        <div>Stage body</div>
      </SessionShell>,
    )

    const nav = screen.getByRole('navigation', { name: 'Day 1 session steps' })
    const take1 = within(nav).getByRole('button', { name: 'Take 1' })
    const toolkit = within(nav).getByRole('button', { name: 'Toolkit' })
    const take2 = within(nav).getByRole('button', { name: 'Take 2' })
    const compare = within(nav).getByRole('button', { name: 'Compare' })
    const testStep = within(nav).getByRole('button', { name: 'Test' })
    const recap = within(nav).getByRole('button', { name: 'Recap' })

    expect(take1).toHaveAttribute('aria-current', 'step')
    expect(take1).toBeEnabled()
    expect(toolkit).toBeDisabled()
    expect(take2).toBeDisabled()
    expect(compare).toBeDisabled()
    expect(testStep).toBeDisabled()
    expect(recap).toBeDisabled()
  })

  it('allows clicking reached previous steps while keeping unreached later steps disabled', async () => {
    const user = userEvent.setup()
    const onNavigateStage = vi.fn()
    const draft = {
      ...createEmptyDayProgress(1, '2026-12-22T18:00:00.000Z'),
      status: 'in_progress' as const,
      take1Text: 'Initial draft text',
      pinnedPhrases: ['at this stage', 'I would hold off on', 'to keep the scope tight'],
    }

    render(
      <SessionShell
        dayId={1}
        currentStage="take2"
        draft={draft}
        onBackToJourney={vi.fn()}
        onNavigateStage={onNavigateStage}
      >
        <div>Take 2 body</div>
      </SessionShell>,
    )

    const nav = screen.getByRole('navigation', { name: 'Day 1 session steps' })
    expect(
      within(nav).getByRole('button', { name: 'Take 2' }),
    ).toHaveAttribute('aria-current', 'step')
    expect(within(nav).getByRole('button', { name: 'Compare' })).toBeDisabled()
    expect(within(nav).getByRole('button', { name: 'Test' })).toBeDisabled()
    expect(within(nav).getByRole('button', { name: 'Recap' })).toBeDisabled()

    await user.click(within(nav).getByRole('button', { name: 'Toolkit' }))
    expect(onNavigateStage).toHaveBeenCalledWith('toolkit')
  })
})
