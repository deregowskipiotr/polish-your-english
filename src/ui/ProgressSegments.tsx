import type { ComponentProps } from 'react'
import { X } from 'lucide-react'
import { cn } from './cn'

export type SegmentStatus = 'passed' | 'missed' | 'pending'

export const TOTAL_PROGRESS_SEGMENTS = 10

export interface ProgressSegmentsProps
  extends Omit<ComponentProps<'div'>, 'children'> {
  segments: ReadonlyArray<SegmentStatus>
  label?: string
}

const STATUS_LABELS: Record<SegmentStatus, string> = {
  passed: 'passed',
  missed: 'missed',
  pending: 'pending',
}

export function ProgressSegments({
  segments,
  label = 'Test progress',
  className,
  ...props
}: ProgressSegmentsProps) {
  const normalizedSegments: SegmentStatus[] = Array.from(
    { length: TOTAL_PROGRESS_SEGMENTS },
    (_, index) => segments[index] ?? 'pending',
  )

  return (
    <div
      role="list"
      aria-label={label}
      className={cn('grid w-full grid-cols-10 gap-1.5', className)}
      {...props}
    >
      {normalizedSegments.map((status, index) => (
        <div
          key={index}
          role="listitem"
          data-status={status}
          aria-label={`Question ${index + 1} of ${TOTAL_PROGRESS_SEGMENTS}: ${STATUS_LABELS[status]}`}
          className={cn(
            'relative flex h-3 items-center justify-center rounded-sm border transition-colors duration-200 ease-out',
            status === 'passed' && 'border-accent bg-accent text-main',
            status === 'missed' && 'border-muted/65 bg-smoke-elevated text-muted',
            status === 'pending' && 'border-border-hairline bg-smoke/60',
          )}
        >
          {status === 'missed' && (
            <X aria-hidden="true" className="size-2.5 shrink-0 stroke-[2.25]" />
          )}
        </div>
      ))}
    </div>
  )
}
