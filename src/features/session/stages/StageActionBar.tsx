import type { ReactNode } from 'react'
import { cn } from '@/ui'

export interface StageActionBarProps {
  status?: string
  children: ReactNode
  className?: string
}

export function StageActionBar({
  status,
  children,
  className,
}: StageActionBarProps) {
  return (
    <div
      className={cn(
        'mt-auto -mx-4 flex flex-col gap-3 border-t border-border-hairline bg-main/92 px-4 py-3.5 backdrop-blur-md',
        'sm:-mx-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:-mx-10 lg:px-10',
        'sticky bottom-0 z-20',
        className,
      )}
    >
      <p
        aria-live="polite"
        className="tabular text-xs tracking-wide text-muted"
      >
        {status ?? ''}
      </p>
      <div className="flex w-full flex-wrap items-center justify-end gap-2.5 sm:w-auto">
        {children}
      </div>
    </div>
  )
}
