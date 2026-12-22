import { useId, type ComponentProps } from 'react'
import { countWords } from '@/domain'
import { cn } from '@/ui'

export interface WordCountTextareaProps
  extends Omit<ComponentProps<'textarea'>, 'value' | 'onChange'> {
  value: string
  onValueChange: (value: string) => void
  wordTarget: number
  label?: string
  helperText?: string
}

export function WordCountTextarea({
  id,
  value,
  onValueChange,
  wordTarget,
  label,
  helperText,
  className,
  rows = 6,
  ...props
}: WordCountTextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const words = countWords(value)
  const targetReached = words >= wordTarget

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-baseline justify-between gap-3">
        {label ? (
          <label
            htmlFor={textareaId}
            className="text-xs font-medium tracking-wider uppercase text-muted"
          >
            {label}
          </label>
        ) : (
          <span />
        )}
        <span
          aria-live="polite"
          className={cn(
            'tabular text-xs font-medium tracking-wide',
            targetReached ? 'text-accent' : 'text-muted',
          )}
        >
          {words} / {wordTarget} words
        </span>
      </div>

      <textarea
        id={textareaId}
        rows={rows}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(
          'w-full resize-y rounded-md border border-border-hairline bg-smoke/80 px-4 py-3',
          'text-base font-normal leading-relaxed text-text placeholder:text-muted/65',
          'transition-[background-color,border-color] duration-150 ease-out',
          'hover:border-border-strong focus:border-border-copper focus:bg-smoke-elevated/85',
        )}
        {...props}
      />

      {helperText && (
        <p className="text-xs leading-relaxed text-muted">{helperText}</p>
      )}
    </div>
  )
}
