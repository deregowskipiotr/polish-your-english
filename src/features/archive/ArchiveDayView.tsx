import { useEffect, useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import {
  getDayProgress,
  getRecording,
  type RecordingRecord,
  type SecondTakeDB,
} from '@/data'
import {
  createEmptyDayProgress,
  type DayContent,
  type DayProgress,
} from '@/domain'
import { CompareStage, RecapStage } from '@/features/session'
import type { RecordedAudio } from '@/hooks/useAudioRecorder'
import { ARCHIVE_TABS, type ArchiveTab } from '@/hooks/useHashRoute'
import { ArchiveTestReview } from './ArchiveTestReview'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn,
} from '@/ui'

export interface ArchiveDayViewProps {
  dayId: number
  tab: ArchiveTab
  content: DayContent
  database?: SecondTakeDB
  onChangeTab: (tab: ArchiveTab) => void
  onBackToJourney: () => void
}

const TAB_LABELS: Record<ArchiveTab, string> = {
  compare: 'Compare',
  toolkit: 'Toolkit',
  test: 'Test',
  recap: 'Recap',
}

function toRecordedAudio(record?: RecordingRecord): RecordedAudio | null {
  if (!record) return null
  return {
    blob: record.blob,
    mimeType: record.mimeType,
    durationSec: record.durationSec,
  }
}

export function ArchiveDayView({
  dayId,
  tab,
  content,
  database,
  onChangeTab,
  onBackToJourney,
}: ArchiveDayViewProps) {
  const [record, setRecord] = useState<DayProgress | null>(null)
  const [take1Audio, setTake1Audio] = useState<RecordedAudio | null>(null)
  const [take2Audio, setTake2Audio] = useState<RecordedAudio | null>(null)
  const [day1Baseline, setDay1Baseline] = useState<{
    text: string
    audio: RecordedAudio | null
  } | null>(null)

  useEffect(() => {
    let active = true

    const loadArchive = async () => {
      const [progressRecord, rec1, rec2] = await Promise.all([
        getDayProgress(dayId, database),
        getRecording(dayId, 1, database),
        getRecording(dayId, 2, database),
      ])
      if (!active) return
      setRecord(progressRecord ?? createEmptyDayProgress(dayId))
      setTake1Audio(toRecordedAudio(rec1))
      setTake2Audio(toRecordedAudio(rec2))

      if (content.dayType === 'retake') {
        const [d1Progress, d1Rec1] = await Promise.all([
          getDayProgress(1, database),
          getRecording(1, 1, database),
        ])
        if (!active) return
        setDay1Baseline({
          text: d1Progress?.take1Text ?? '',
          audio: toRecordedAudio(d1Rec1),
        })
      } else {
        setDay1Baseline(null)
      }
    }

    void loadArchive()
    return () => {
      active = false
    }
  }, [content.dayType, database, dayId])

  const isRetake = content.dayType === 'retake' && day1Baseline !== null

  return (
    <div className="flex min-h-dvh w-full flex-col">
      <header className="sticky top-0 z-30 border-b border-border-hairline bg-main/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
          <Button
            variant="smoked"
            size="sm"
            leftIcon={<ArrowLeft />}
            onClick={onBackToJourney}
            className="min-h-control-min shrink-0"
          >
            Journey
          </Button>

          <div className="flex items-center gap-2">
            <Badge className="tabular">DAY {dayId}</Badge>
            <span className="hidden text-xs font-medium tracking-wider uppercase text-muted sm:inline">
              Archive
            </span>
          </div>

          <div
            role="tablist"
            aria-label={`Day ${dayId} archive tabs`}
            className="flex items-center gap-1 rounded-md border border-border-hairline bg-smoke/75 p-1"
          >
            {ARCHIVE_TABS.map((item) => {
              const selected = item === tab
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onChangeTab(item)}
                  className={cn(
                    'min-h-8 cursor-pointer rounded-sm px-2.5 text-xs font-medium tracking-wide transition-colors duration-150',
                    selected
                      ? 'bg-match-wash text-accent'
                      : 'text-muted hover:text-text',
                  )}
                >
                  {TAB_LABELS[item]}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        {!record ? (
          <div className="flex flex-1 items-center justify-center py-16 text-sm text-muted">
            Loading Day {dayId} archive…
          </div>
        ) : (
          <>
            {tab === 'compare' && (
              <CompareStage
                content={content}
                draft={record}
                take1Recording={isRetake ? day1Baseline.audio : take1Audio}
                take2Recording={take2Audio}
                baselineLabel={isRetake ? 'Day 1 · Take 1' : 'Take 1'}
                baselineText={isRetake ? day1Baseline.text : record.take1Text}
                onSelfChecksChange={() => undefined}
                onTakeTest={() => undefined}
                readOnly
              />
            )}

            {tab === 'toolkit' && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium tracking-wider uppercase text-muted">
                    Toolkit Reference · Read-only
                  </span>
                  <h1 className="text-2xl font-light text-text sm:text-3xl">
                    {content.grammarTitle}
                  </h1>
                </div>

                <Card>
                  <CardHeader className="pb-3">
                    <span className="text-xs font-medium tracking-wider uppercase text-accent">
                      Grammar Note
                    </span>
                    <CardTitle className="text-lg">
                      {content.grammarTitle}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-text/85">
                      {content.grammarNote}
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <span className="text-xs font-medium tracking-wider uppercase text-accent">
                      Phrase Bank
                    </span>
                    <CardTitle className="text-lg">
                      Pinned &amp; available phrases
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2.5 pb-6">
                    {content.phrases.map((phrase) => {
                      const pinned = record.pinnedPhrases.includes(phrase)
                      return (
                        <span
                          key={phrase}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm',
                            pinned
                              ? 'border-border-copper bg-match-wash text-text'
                              : 'border-border-hairline bg-smoke/70 text-muted',
                          )}
                        >
                          {pinned && (
                            <Check
                              aria-hidden="true"
                              className="size-3.5 text-accent stroke-[2.25]"
                            />
                          )}
                          <span>{phrase}</span>
                        </span>
                      )
                    })}
                  </CardContent>
                </Card>
              </div>
            )}

            {tab === 'test' && (
              <ArchiveTestReview
                content={content}
                attempts={record.testAttempts}
              />
            )}

            {tab === 'recap' && (
              <RecapStage
                content={content}
                draft={record}
                onSaveFutureNote={() => undefined}
                onStopForToday={onBackToJourney}
                readOnly
              />
            )}
          </>
        )}
      </main>
    </div>
  )
}
