import type { ComponentProps, ReactNode } from 'react'
import { cn } from './cn'

export interface BadgeProps extends ComponentProps<'span'> {
  icon?: ReactNode
  indicator?: boolean
}

export function Badge({
  className,
  icon,
  indicator = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-sm border border-decor/40 bg-smoke-elevated/75 px-2.5 py-1',
        'text-xs font-medium tracking-wider uppercase text-text/88 backdrop-blur-md',
        'shadow-[inset_0_1px_0_0_rgba(240,239,254,0.06),inset_0_0_12px_0_rgba(151,95,13,0.12)]',
        'transition-[background-color,border-color,color] duration-200 ease-out',
        'hover:border-accent/55 hover:bg-[#191518]/85 hover:text-text',
        className,
      )}
      {...props}
    >
      {indicator && (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-[1px] bg-accent/90"
        />
      )}
      {icon && (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center text-accent [&>svg]:size-3 [&>svg]:stroke-[1.75]"
        >
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  )
}
