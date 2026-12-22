import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/ui'

export interface PromptReminderProps {
  prompt: string
  label?: string
  defaultOpen?: boolean
  className?: string
}

export function PromptReminder({
  prompt,
  label = 'Brief',
  defaultOpen = false,
  className,
}: PromptReminderProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div
      className={cn(
        'rounded-md border border-border-hairline bg-smoke/65',
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-control-min w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-150 hover:bg-smoke-elevated/70"
      >
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="shrink-0 text-xs font-medium tracking-wider uppercase text-accent">
            {label}
          </span>
          {!open && (
            <span className="truncate text-sm text-muted">{prompt}</span>
          )}
        </div>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 text-muted stroke-[1.75] transition-transform duration-200',
            open && 'rotate-180 text-text',
          )}
        />
      </button>

      {open && (
        <div className="border-t border-border-hairline px-4 py-3 text-sm leading-relaxed text-text/90">
          {prompt}
        </div>
      )}
    </div>
  )
}
