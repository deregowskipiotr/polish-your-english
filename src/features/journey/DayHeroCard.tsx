import { ArrowRight } from 'lucide-react'
import type { DayContent, DayUnlockState } from '@/domain'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/ui'

export interface DayHeroCardProps {
  dayId: number
  dayState: DayUnlockState
  content: DayContent | undefined
  yesterdayNote?: string
  primaryActionLabel: string
  onStart: () => void
}

const DAY_TYPE_LABEL: Record<DayContent['dayType'], string | null> = {
  standard: null,
  review: 'Review',
  retake: 'Retake 1',
}

export function DayHeroCard({
  dayId,
  dayState,
  content,
  yesterdayNote,
  primaryActionLabel,
  onStart,
}: DayHeroCardProps) {
  const typeLabel = content ? DAY_TYPE_LABEL[content.dayType] : null
  const trimmedNote = yesterdayNote?.trim()

  return (
    <Card className="border-border-copper">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge indicator={dayState !== 'passed'} className="tabular">
              DAY {dayId}
            </Badge>
            {typeLabel && <Badge>{typeLabel}</Badge>}
          </div>
          {content && (
            <span className="text-xs font-medium tracking-wide text-muted">
              {content.modalityLabel}
            </span>
          )}
        </div>

        <CardTitle className="pt-1 text-2xl font-light leading-snug sm:text-3xl">
          {content ? content.title : `Day ${dayId}`}
        </CardTitle>

        {content && (
          <CardDescription className="text-base leading-relaxed text-text/85">
            {content.prompt}
          </CardDescription>
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-4 pt-2">
        {content && (
          <div className="rounded-md border border-border-hairline bg-smoke/65 px-4 py-3">
            <p className="text-xs font-medium tracking-wider uppercase text-muted">
              Grammar Focus
            </p>
            <p className="mt-1 text-sm leading-relaxed text-text/90">
              {content.grammarTitle}
            </p>
          </div>
        )}

        {trimmedNote && (
          <div
            data-testid="yesterday-note"
            className="rounded-md border border-border-copper bg-match-wash px-4 py-3"
          >
            <p className="tabular text-xs font-medium tracking-wider uppercase text-accent">
              Note from Day {dayId - 1}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-text">
              {trimmedNote}
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex-wrap gap-3">
        <span className="tabular text-xs tracking-wide text-muted">
          {content ? `Target: ~${content.wordTarget} words` : 'Local session'}
        </span>
        <Button
          variant="smoked"
          size="lg"
          disabled={!content}
          rightIcon={<ArrowRight />}
          onClick={onStart}
          className="min-h-control-min w-full sm:w-auto"
        >
          {primaryActionLabel}
        </Button>
      </CardFooter>
    </Card>
  )
}
