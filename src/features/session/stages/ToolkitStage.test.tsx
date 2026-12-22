import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { day01 } from '@/content/day-01'
import { createEmptyDayProgress } from '@/domain'
import { ToolkitStage } from './ToolkitStage'

describe('ToolkitStage', () => {
  it('enforces selecting up to 3 pinned phrases and enables Go to Take 2 once 3 are pinned', async () => {
    const user = userEvent.setup()
    const onContinue = vi.fn()

    function ControlledToolkit() {
      const [pinned, setPinned] = useState<string[]>([])
      const draft = {
        ...createEmptyDayProgress(1, '2026-12-22T18:00:00.000Z'),
        pinnedPhrases: pinned,
      }
      return (
        <ToolkitStage
          content={day01}
          draft={draft}
          take1Recording={null}
          onPinnedChange={setPinned}
          onContinue={onContinue}
        />
      )
    }

    render(<ControlledToolkit />)

    const goButton = screen.getByRole('button', { name: 'Go to Take 2' })
    expect(goButton).toBeDisabled()
    expect(screen.getByTestId('pinned-counter')).toHaveTextContent('0 / 3 pinned')

    const chip1 = screen.getByRole('button', { name: day01.phrases[0] })
    const chip2 = screen.getByRole('button', { name: day01.phrases[1] })
    const chip3 = screen.getByRole('button', { name: day01.phrases[2] })
    const chip4 = screen.getByRole('button', { name: day01.phrases[3] })

    await user.click(chip1)
    await user.click(chip2)
    expect(goButton).toBeDisabled()
    expect(screen.getByTestId('pinned-counter')).toHaveTextContent('2 / 3 pinned')

    await user.click(chip3)
    expect(screen.getByTestId('pinned-counter')).toHaveTextContent('3 / 3 pinned')
    expect(goButton).toBeEnabled()
    expect(chip4).toBeDisabled()

    // Unpinning one re-enables other chips and disables Go to Take 2 again
    await user.click(chip2)
    expect(screen.getByTestId('pinned-counter')).toHaveTextContent('2 / 3 pinned')
    expect(goButton).toBeDisabled()
    expect(chip4).toBeEnabled()

    await user.click(chip4)
    expect(goButton).toBeEnabled()
    await user.click(goButton)
    expect(onContinue).toHaveBeenCalledTimes(1)
  })
})
