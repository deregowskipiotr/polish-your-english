import {
  useId,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { Check } from 'lucide-react'
import { cn } from './cn'

export interface CheckboxProps
  extends Omit<
    ComponentProps<'button'>,
    'onChange' | 'checked' | 'defaultChecked'
  > {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: ReactNode
  description?: ReactNode
}

export function Checkbox({
  id,
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  onClick,
  onKeyDown,
  disabled = false,
  label,
  description,
  'aria-describedby': ariaDescribedBy,
  ...props
}: CheckboxProps) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  const descriptionId = `${controlId}-description`
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked)

  const isControlled = checked !== undefined
  const isChecked = isControlled ? checked : uncontrolledChecked

  const toggle = () => {
    if (disabled) return
    const next = !isChecked
    if (!isControlled) {
      setUncontrolledChecked(next)
    }
    onCheckedChange?.(next)
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    toggle()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (event.key === ' ') {
      event.preventDefault()
      if (!event.repeat) {
        toggle()
      }
    }
  }

  const describedBy =
    [description ? descriptionId : undefined, ariaDescribedBy]
      .filter(Boolean)
      .join(' ') || undefined

  const control = (
    <button
      id={controlId}
      type="button"
      role="checkbox"
      aria-checked={isChecked}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm border',
        'transition-[background-color,border-color,color] duration-150 ease-out',
        "after:absolute after:-inset-2 after:content-['']",
        isChecked
          ? 'border-accent bg-accent text-main hover:border-accent/85 hover:bg-accent/90'
          : 'border-border-hairline bg-smoke/80 text-transparent hover:border-border-strong hover:bg-smoke-elevated',
        'disabled:cursor-not-allowed disabled:border-subtle/40 disabled:bg-smoke/40 disabled:opacity-55',
        !label && className,
      )}
      {...props}
    >
      <Check
        aria-hidden="true"
        className={cn(
          'size-3.5 shrink-0 stroke-[2.5] transition-opacity duration-150',
          isChecked ? 'opacity-100' : 'opacity-0',
        )}
      />
    </button>
  )

  if (!label) {
    return control
  }

  return (
    <div className={cn('flex items-start gap-3', className)}>
      <div className="pt-0.5">{control}</div>
      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={controlId}
          className={cn(
            'select-none text-sm leading-snug text-text',
            disabled ? 'cursor-not-allowed text-subtle' : 'cursor-pointer',
          )}
        >
          {label}
        </label>
        {description && (
          <p id={descriptionId} className="text-xs leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
