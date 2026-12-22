import { motion } from 'framer-motion'
import { Check, Pin } from 'lucide-react'
import { cn } from '@/ui'

export interface PhraseChipProps {
  phrase: string
  selected: boolean
  disabled?: boolean
  onToggle: (phrase: string) => void
  className?: string
}

export function PhraseChip({
  phrase,
  selected,
  disabled = false,
  onToggle,
  className,
}: PhraseChipProps) {
  return (
    <motion.button
      layout
      type="button"
      aria-pressed={selected}
      disabled={disabled && !selected}
      onClick={() => onToggle(phrase)}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'inline-flex min-h-control-min cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 text-left text-sm leading-snug',
        'transition-[background-color,border-color,color] duration-150 ease-out',
        selected
          ? 'border-border-copper bg-match-wash text-text'
          : 'border-border-hairline bg-smoke/75 text-muted hover:border-border-strong hover:bg-smoke-elevated hover:text-text',
        'disabled:cursor-not-allowed disabled:border-border-hairline disabled:text-subtle disabled:opacity-60',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center',
          selected ? 'text-accent' : 'text-muted',
        )}
      >
        {selected ? (
          <Check className="size-3.5 stroke-[2.25]" />
        ) : (
          <Pin className="size-3.5 stroke-[1.75]" />
        )}
      </span>
      <span>{phrase}</span>
    </motion.button>
  )
}
