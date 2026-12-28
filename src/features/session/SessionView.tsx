import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  deleteRecording,
  getDayProgress,
  getRecording,
  passDayAtomically,
  saveRecording,
  type RecordingRecord,
  type SecondTakeDB,
} from '@/data'
import type { DayContent } from '@/domain'
import type { RecordedAudio } from '@/hooks/useAudioRecorder'
import type { SessionStage } from '@/hooks/useHashRoute'
import { useSessionStore } from '@/state/sessionStore'
import { SessionShell } from './SessionShell'
import {
  CompareStage,
  RecapStage,
  Take1Stage,
  Take2Stage,
  TestStage,
  ToolkitStage,
} from './stages'

export interface SessionViewProps {
  dayId: number
  stage: SessionStage
  content: DayContent
  database?: SecondTakeDB
  onBackToJourney: () => void
  onNavigateStage: (stage: SessionStage) => void
  onStartDay: (dayId: number, stage: SessionStage) => void
}

function toRecordedAudio(record?: RecordingRecord): RecordedAudio | null {
  if (!record) return null
  return {
    blob: record.blob,
    mimeType: record.mimeType,
    durationSec: record.durationSec,
  }
}

export function SessionView({
  dayId,
  stage,
  content,
  database,
  onBackToJourney,
  onNavigateStage,
  onStartDay,
}: SessionViewProps) {
  const draft = useSessionStore((state) =>
    state.dayId === dayId ? state.draft : null,
  )
  const saveStatus = useSessionStore((state) => state.saveStatus)
  const openDay = useSessionStore((state) => state.openDay)
  const updateDraft = useSessionStore((state) => state.updateDraft)
  const flushNow = useSessionStore((state) => state.flushNow)
  const syncSavedRecord = useSessionStore((state) => state.syncSavedRecord)

  const [take1Audio, setTake1Audio] = useState<RecordedAudio | null>(null)
  const [take2Audio, setTake2Audio] = useState<RecordedAudio | null>(null)
  const [day1Baseline, setDay1Baseline] = useState<{
    text: string
    audio: RecordedAudio | null
  } | null>(null)

  useEffect(() => {
    let active = true
    void openDay(dayId, database)

    const loadRecordings = async () => {
      const [rec1, rec2] = await Promise.all([
        getRecording(dayId, 1, database),
        getRecording(dayId, 2, database),
      ])
      if (!active) return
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

    void loadRecordings()
    return () => {
      active = false
    }
  }, [content.dayType, database, dayId, openDay])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [dayId, stage])

  const handleBack = () => {
    void flushNow(database).then(() => {
      onBackToJourney()
    })
  }

  const handleNavigate = (nextStage: SessionStage) => {
    void flushNow(database).then(() => {
      onNavigateStage(nextStage)
    })
  }

  const isRetake = content.dayType === 'retake' && day1Baseline !== null

  return (
    <SessionShell
      dayId={dayId}
      currentStage={stage}
      draft={draft}
      saveStatus={saveStatus}
      reachOptions={{
        hasTake1Audio: take1Audio !== null,
        hasTake2Audio: take2Audio !== null,
      }}
      onBackToJourney={handleBack}
      onNavigateStage={handleNavigate}
    >
      {!draft ? (
        <div className="flex flex-1 items-center justify-center py-16 text-sm text-muted">
          Loading Day {dayId}…
        </div>
      ) : (
        <AnimatePresence
          mode="wait"
          onExitComplete={() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
          }}
        >
          <motion.div
            key={`${dayId}-${stage}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="flex flex-1 flex-col"
          >
            {stage === 'take1' && (
              <Take1Stage
                content={content}
                draft={draft}
                recording={take1Audio}
                onTextChange={(take1Text) => updateDraft({ take1Text }, database)}
                onRecorded={(audio) => {
                  setTake1Audio(audio)
                  void saveRecording(dayId, 1, audio, database)
                  updateDraft({}, database)
                }}
                onClearRecording={() => {
                  setTake1Audio(null)
                  void deleteRecording(dayId, 1, database)
                }}
                onContinue={() => handleNavigate('toolkit')}
              />
            )}

            {stage === 'toolkit' && (
              <ToolkitStage
                content={content}
                draft={draft}
                take1Recording={take1Audio}
                onPinnedChange={(pinnedPhrases) =>
                  updateDraft({ pinnedPhrases }, database)
                }
                onContinue={() => handleNavigate('take2')}
              />
            )}

            {stage === 'take2' && (
              <Take2Stage
                content={content}
                draft={draft}
                recording={take2Audio}
                onTextChange={(take2Text) => updateDraft({ take2Text }, database)}
                onRecorded={(audio) => {
                  setTake2Audio(audio)
                  void saveRecording(dayId, 2, audio, database)
                  updateDraft({}, database)
                }}
                onClearRecording={() => {
                  setTake2Audio(null)
                  void deleteRecording(dayId, 2, database)
                }}
                onSaveAndCompare={() => handleNavigate('compare')}
              />
            )}

            {stage === 'compare' && (
              <CompareStage
                content={content}
                draft={draft}
                take1Recording={isRetake ? day1Baseline.audio : take1Audio}
                take2Recording={take2Audio}
                baselineLabel={isRetake ? 'Day 1 · Take 1' : 'Take 1'}
                baselineText={isRetake ? day1Baseline.text : draft.take1Text}
                onSelfChecksChange={(selfChecks) =>
                  updateDraft({ selfChecks }, database)
                }
                onTakeTest={() => handleNavigate('test')}
              />
            )}

            {stage === 'test' && (
              <TestStage
                content={content}
                draft={draft}
                onAttemptRecorded={(testAttempts) => {
                  updateDraft({ testAttempts }, database)
                  void flushNow(database)
                }}
                onPassDay={async (testAttempts) => {
                  await flushNow(database)
                  const passedRecord = await passDayAtomically(
                    dayId,
                    testAttempts,
                    database,
                  )
                  syncSavedRecord(passedRecord)
                }}
                onReviewToolkit={() => handleNavigate('toolkit')}
                onContinueToRecap={() => handleNavigate('recap')}
              />
            )}

            {stage === 'recap' && (
              <RecapStage
                content={content}
                draft={draft}
                onSaveFutureNote={(futureNote) => {
                  updateDraft({ futureNote }, database)
                  void flushNow(database)
                }}
                onStopForToday={handleBack}
                onStartNextDay={(nextDayId) => {
                  void flushNow(database).then(() => {
                    onStartDay(nextDayId, 'take1')
                  })
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </SessionShell>
  )
}
