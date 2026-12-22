import type { ComponentProps } from 'react'
import { cn } from './cn'

export type CardProps = ComponentProps<'div'>

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-md border border-text/10 surface-smoked',
        'transition-[background-color,border-color] duration-300 ease-out',
        'hover:border-decor/45 hover:bg-[#100f16]/78',
        className,
      )}
      {...props}
    >
      {/* Subtle radial copper refraction pool inside smoked glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-52 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(151, 95, 13, 0.16) 0%, rgba(231, 149, 31, 0.04) 45%, transparent 72%)',
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  )
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex flex-col gap-2 p-6 pb-4', className)}
      {...props}
    />
  )
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return (
    <h3
      className={cn(
        'text-lg font-normal tracking-normal text-text leading-snug',
        className,
      )}
      {...props}
    />
  )
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      className={cn('text-sm font-normal text-muted leading-relaxed', className)}
      {...props}
    />
  )
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex-1 px-6 py-2', className)} {...props} />
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'mt-4 flex items-center justify-between gap-3 border-t border-text/[0.07] bg-main/35 px-6 py-4',
        className,
      )}
      {...props}
    />
  )
}
