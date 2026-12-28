import { Fragment } from 'react'
import { cn } from '@/ui'

const BLANK_PATTERN = /_{3,}/g

export function renderPromptWithBlanks(
  prompt: string,
  selectedOption: string | undefined,
  submitted: boolean,
  isCorrect: boolean,
) {
  const blanks = prompt.match(BLANK_PATTERN)
  if (!blanks) {
    return prompt
  }

  const parts = prompt.split(BLANK_PATTERN)
  const optionParts =
    selectedOption && blanks.length > 1
      ? selectedOption.split(' / ').map((part) => part.trim())
      : null
  const splitMatchesBlanks =
    optionParts !== null && optionParts.length === blanks.length

  return parts.map((part, index) => {
    const isBeforeBlank = index < blanks.length
    const filledValue = splitMatchesBlanks
      ? optionParts[index]
      : selectedOption

    return (
      <Fragment key={index}>
        {part}
        {isBeforeBlank &&
          (filledValue ? (
            <span
              data-blank-filled="true"
              className={cn(
                'mx-0.5 inline-block rounded-sm border px-1.5 py-0.5 align-baseline text-sm font-medium leading-tight',
                'transition-[background-color,border-color,color] duration-150 ease-out',
                !submitted &&
                  'border-border-copper bg-match-wash text-accent',
                submitted &&
                  isCorrect &&
                  'border-border-copper bg-match-wash text-accent',
                submitted &&
                  !isCorrect &&
                  'border-muted/70 bg-smoke-elevated text-muted line-through decoration-muted/60',
              )}
            >
              {filledValue}
            </span>
          ) : (
            <span
              aria-label="blank"
              className="mx-0.5 inline-block min-w-12 border-b border-muted/60 px-1 text-center align-baseline text-transparent select-none"
            >
              {blanks[index]}
            </span>
          ))}
      </Fragment>
    )
  })
}
