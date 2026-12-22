import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('toggles aria-checked on click (uncontrolled)', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()

    render(
      <Checkbox
        label="Used target phrase"
        onCheckedChange={onCheckedChange}
      />,
    )

    const checkbox = screen.getByRole('checkbox', { name: 'Used target phrase' })
    expect(checkbox).toHaveAttribute('aria-checked', 'false')

    await user.click(checkbox)
    expect(checkbox).toHaveAttribute('aria-checked', 'true')
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)

    await user.click(checkbox)
    expect(checkbox).toHaveAttribute('aria-checked', 'false')
    expect(onCheckedChange).toHaveBeenLastCalledWith(false)
  })

  it('toggles aria-checked via keyboard Space', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()

    render(
      <Checkbox
        aria-label="Kept natural pacing"
        onCheckedChange={onCheckedChange}
      />,
    )

    const checkbox = screen.getByRole('checkbox', { name: 'Kept natural pacing' })
    checkbox.focus()
    expect(checkbox).toHaveFocus()
    expect(checkbox).toHaveAttribute('aria-checked', 'false')

    await user.keyboard(' ')
    expect(checkbox).toHaveAttribute('aria-checked', 'true')
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)

    fireEvent.keyDown(checkbox, { key: ' ' })
    expect(checkbox).toHaveAttribute('aria-checked', 'false')
    expect(onCheckedChange).toHaveBeenLastCalledWith(false)
  })

  it('supports controlled state and respects disabled', async () => {
    const user = userEvent.setup()

    function ControlledWrapper() {
      const [checked, setChecked] = useState(true)
      return (
        <Checkbox
          checked={checked}
          onCheckedChange={setChecked}
          label="Controlled check"
        />
      )
    }

    const { rerender } = render(<ControlledWrapper />)
    const controlled = screen.getByRole('checkbox', { name: 'Controlled check' })
    expect(controlled).toHaveAttribute('aria-checked', 'true')

    await user.click(screen.getByText('Controlled check'))
    expect(controlled).toHaveAttribute('aria-checked', 'false')

    const onDisabledChange = vi.fn()
    rerender(
      <Checkbox
        disabled
        checked={false}
        onCheckedChange={onDisabledChange}
        label="Locked check"
      />,
    )
    const disabledBox = screen.getByRole('checkbox', { name: 'Locked check' })
    expect(disabledBox).toBeDisabled()
    await user.click(disabledBox)
    expect(onDisabledChange).not.toHaveBeenCalled()
  })
})
