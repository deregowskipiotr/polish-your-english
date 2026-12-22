import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from './cn'

const buttonVariants = cva(
  [
    'group inline-flex items-center justify-center gap-2 rounded-md border',
    'font-medium tracking-wide select-none cursor-pointer',
    'transition-[background-color,border-color,color,box-shadow] duration-200 ease-out',
    'focus-visible:border-accent/80',
    'disabled:pointer-events-none disabled:opacity-40',
    '[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.75]',
  ],
  {
    variants: {
      variant: {
        copper: [
          'surface-smoked-copper border-accent/25 text-text/75 font-light',
          'hover:bg-decor/26 hover:border-accent/45 hover:text-text',
          'active:bg-decor/20',
        ],
        smoked: [
          'btn-smoked relative overflow-hidden surface-smoked border-text/12 text-text/75 font-light',
          'hover:bg-[#15141c]/82 hover:border-decor/55 hover:text-text',
          'hover:shadow-[inset_0_1px_0_0_rgba(240,239,254,0.12),inset_0_-14px_28px_-14px_rgba(5,5,8,0.85),0_16px_36px_-18px_rgba(0,0,0,0.85)]',
          'active:bg-[#111017]/88',
        ],
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-5 text-sm',
      },
    },
    defaultVariants: {
      variant: 'copper',
      size: 'md',
    },
  },
)

export interface ButtonProps
  extends ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export function Button({
  className,
  variant,
  size,
  type = 'button',
  leftIcon,
  rightIcon,
  children,
  ...props
}: ButtonProps) {
  const isSmoked = variant === 'smoked'

  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {isSmoked && (
        <>
          <span aria-hidden="true" className="btn-smoked-ambient" />
          <span aria-hidden="true" className="btn-smoked-sheen" />
        </>
      )}
      {leftIcon && (
        <span
          aria-hidden="true"
          className={cn(
            'relative z-10 inline-flex items-center transition-colors duration-200 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.75]',
            isSmoked
              ? 'text-muted group-hover:text-accent/90'
              : 'text-accent',
          )}
        >
          {leftIcon}
        </span>
      )}
      <span className="relative z-10">{children}</span>
      {rightIcon && (
        <span
          aria-hidden="true"
          className={cn(
            'relative z-10 inline-flex items-center transition-colors duration-200 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.75]',
            isSmoked
              ? 'text-muted group-hover:text-accent/90'
              : 'text-accent',
          )}
        >
          {rightIcon}
        </span>
      )}
    </button>
  )
}
