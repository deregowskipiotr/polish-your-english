import 'fake-indexeddb/auto'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DAYS_CONTENT, getDayContent } from '@/content'
import {
  SecondTakeDB,
  getAllProgress,
  getDayProgress,
  getRecording,
  replaceAllProgress,
  saveRecording,
  upsertDraft,
} from '@/data'
import {
  DayContentSchema,
  TEST_SET_SIZE,
  TOTAL_DAYS,
  drawTestSet,
  type BackupManifest,
} from '@/domain'
import { BackupMenu, createBackupManifest } from '@/features/backup'
import { JourneyView, getResumeStage } from '@/features/journey'
import { SessionView } from '@/features/session'
import type { SessionStage } from '@/hooks/useHashRoute'
import { useAppStore } from '@/state/appStore'
import { useSessionStore } from '@/state/sessionStore'

let testDb: SecondTakeDB
let dbCounter = 0

beforeEach(() => {
  if (!URL.createObjectURL) {
    URL.createObjectURL = vi.fn(() => 'blob:mock-gate-url')
  }
  if (!URL.revokeObjectURL) {
    URL.revokeObjectURL = vi.fn()
  }
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
  dbCounter += 1
  testDb = new SecondTakeDB(`second-take-gate-${dbCounter}`)
  useSessionStore.getState().reset()
  useAppStore.setState({
    progress: [],
    isHydrated: false,
    isLoading: false,
    error: null,
  })
})

afterEach(async () => {
  vi.restoreAllMocks()
  useSessionStore.getState().reset()
  testDb.close()
  await testDb.delete()
})

describe('Section 9 — Production Readiness Gate', () => {
  it('Crucial Test 1 — Full Day 1→2 Lifecycle & 7/10 Atomic Unlock', async () => {
    const user = userEvent.setup()
    const day1 = getDayContent(1)!

    function TestHarness() {
      const progress = useAppStore((s) => s.progress)
      const [view, setView] = useState<'journey' | 'session'>('journey')
      const [dayId, setDayId] = useState(1)
      const [stage, setStage] = useState<SessionStage>('take1')

      if (view === 'journey') {
        return (
          <JourneyView
            days={DAYS_CONTENT}
            progress={progress}
            onStartDay={(nextDayId, nextStage) => {
              setDayId(nextDayId)
              setStage(nextStage)
              setView('session')
            }}
            onOpenArchive={() => undefined}
          />
        )
      }

      return (
        <SessionView
          dayId={dayId}
          stage={stage}
          content={getDayContent(dayId)!}
          database={testDb}
          onBackToJourney={() => setView('journey')}
          onNavigateStage={setStage}
          onStartDay={(nextDayId, nextStage) => {
            setDayId(nextDayId)
            setStage(nextStage)
          }}
        />
      )
    }

    await useAppStore.getState().hydrate(testDb)
    render(<TestHarness />)

    // Day 1 starts as Today
    expect(
      screen.getByRole('button', { name: 'Day 1: today' }),
    ).toHaveAttribute('aria-current', 'date')
    await user.click(screen.getByRole('button', { name: 'Start Take 1' }))

    // Take 1: draft text (commute / text-only path)
    const take1Input = await screen.findByLabelText('Take 1 Draft')
    await user.type(
      take1Input,
      'Maybe we should wait on extra features before launch.',
    )
    await user.click(screen.getByRole('button', { name: 'Continue to Toolkit' }))

    // Toolkit: pin 3 phrases
    for (let i = 0; i < 3; i += 1) {
      await user.click(
        await screen.findByRole('button', { name: day1.phrases[i] }),
      )
    }
    const goTake2 = screen.getByRole('button', { name: 'Go to Take 2' })
    expect(goTake2).toBeEnabled()
    await user.click(goTake2)

    // Take 2: rewrite incorporating pinned phrases
    const take2Input = await screen.findByLabelText('Take 2 Draft')
    await user.type(
      take2Input,
      `${day1.phrases[0]} those features. ${day1.phrases[1]} schedule slips ${day1.phrases[2]}.`,
    )
    await user.click(screen.getByRole('button', { name: 'Save and compare' }))

    // Compare: verify exact phrase highlights appear
    const take2Highlighted = await screen.findByTestId('take2-highlighted')
    expect(
      take2Highlighted.querySelectorAll('mark[data-match="true"]'),
    ).toHaveLength(3)
    await user.click(screen.getByRole('button', { name: 'Take the test' }))

    // Test Attempt 1: score 6/10 -> Day 1 NOT passed, Day 2 stays locked
    const groups1 = await screen.findAllByRole('radiogroup')
    expect(groups1).toHaveLength(10)
    let missedCount = 0
    for (const group of groups1) {
      const radios = within(group).getAllByRole('radio')
      const item = day1.testBank.find((entry) =>
        radios.some((r) => r.textContent === entry.options[entry.correctIndex]),
      )!
      const correctText = item.options[item.correctIndex]
      const wrongText = item.options.find((opt) => opt !== correctText)!
      const pickWrong = missedCount < 4
      if (pickWrong) missedCount += 1
      await user.click(
        within(group).getByRole('radio', {
          name: pickWrong ? wrongText : correctText,
        }),
      )
    }
    await user.click(screen.getByRole('button', { name: 'Check answers' }))
    expect(await screen.findByText('6 of 10. One more to pass.')).toBeInTheDocument()
    expect((await getDayProgress(1, testDb))?.status).not.toBe('passed')

    // Test Attempt 2: score 7/10 -> atomic pass -> Recap
    await user.click(screen.getByRole('button', { name: 'Retry 10 questions' }))
    const groups2 = await screen.findAllByRole('radiogroup')
    let retryMissed = 0
    for (const group of groups2) {
      const radios = within(group).getAllByRole('radio')
      const item = day1.testBank.find((entry) =>
        radios.some((r) => r.textContent === entry.options[entry.correctIndex]),
      )!
      const correctText = item.options[item.correctIndex]
      const wrongText = item.options.find((opt) => opt !== correctText)!
      const pickWrong = retryMissed < 3
      if (pickWrong) retryMissed += 1
      await user.click(
        within(group).getByRole('radio', {
          name: pickWrong ? wrongText : correctText,
        }),
      )
    }
    await user.click(screen.getByRole('button', { name: 'Check answers' }))

    // Passing stays on graded test screen so user can review score and wrong items
    expect(await screen.findByText('7 of 10. Day passed.')).toBeInTheDocument()
    expect(screen.getAllByText('Wrong')).toHaveLength(3)
    await user.click(screen.getByRole('button', { name: 'Go to Recap' }))

    // Recap: check Test score tile, write future note & return to Journey
    expect(await screen.findByTestId('recap-test-score')).toHaveTextContent(
      '7 / 10 correct',
    )
    const noteInput = await screen.findByLabelText('One note to your future self')
    await user.type(noteInput, 'State recommendation in sentence one.')
    noteInput.blur()
    await waitFor(() => {
      expect(screen.getByText('Saved')).toBeInTheDocument()
    })

    await user.click(screen.getByRole('button', { name: 'Stop for today' }))

    // Assert Day 1 is passed, Day 2 is Today, and Day 1's futureNote displays on Day 2 hero card
    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: 'Day 1: passed' }),
      ).toBeInTheDocument()
    })
    expect(
      screen.getByRole('button', { name: 'Day 2: today' }),
    ).toHaveAttribute('aria-current', 'date')
    expect(screen.getByTestId('yesterday-note')).toHaveTextContent(
      'State recommendation in sentence one.',
    )

    const savedDay1 = await getDayProgress(1, testDb)
    expect(savedDay1?.status).toBe('passed')
    expect(savedDay1?.passedAt).not.toBeNull()
    expect(savedDay1?.testAttempts).toHaveLength(2)
    expect(savedDay1?.futureNote).toBe('State recommendation in sentence one.')
  }, 15000)

  it('Crucial Test 2 — IndexedDB Persistence & Reload Recovery', async () => {
    const pinned = [
      'I would hold off on',
      'My main concern is that',
      'at this stage',
    ]
    // Use Response.blob() so jsdom produces a structured-cloneable native Blob for fake-indexeddb.
    const rawBytes = new Uint8Array([10, 20, 30, 40])
    const voiceBlob = await new Response(rawBytes, {
      headers: { 'Content-Type': 'audio/webm;codecs=opus' },
    }).blob()

    await upsertDraft(
      1,
      {
        take1Text: 'Saved take 1 draft before reload.',
        pinnedPhrases: pinned,
      },
      testDb,
    )
    await saveRecording(
      1,
      1,
      {
        blob: voiceBlob,
        mimeType: 'audio/webm;codecs=opus',
        durationSec: 48,
      },
      testDb,
    )

    // Simulate full browser reload by wiping both in-memory Zustand stores
    useSessionStore.getState().reset()
    useAppStore.setState({
      progress: [],
      isHydrated: false,
      isLoading: false,
      error: null,
    })

    await useAppStore.getState().hydrate(testDb)
    await useSessionStore.getState().openDay(1, testDb)

    const hydratedDay1 = useAppStore.getState().progress.find((d) => d.dayId === 1)
    expect(hydratedDay1).toBeDefined()
    expect(getResumeStage(hydratedDay1)).toBe('take2')
    expect(useSessionStore.getState().draft?.take1Text).toBe(
      'Saved take 1 draft before reload.',
    )
    expect(useSessionStore.getState().draft?.pinnedPhrases).toEqual(pinned)

    const restoredAudio = await getRecording(1, 1, testDb)
    expect(restoredAudio?.mimeType).toBe('audio/webm;codecs=opus')
    expect(restoredAudio?.durationSec).toBe(48)
    expect(restoredAudio?.blob.size).toBe(4)
    expect(
      Array.from(new Uint8Array(await restoredAudio!.blob.arrayBuffer())),
    ).toEqual([10, 20, 30, 40])

    render(
      <JourneyView
        days={DAYS_CONTENT}
        progress={useAppStore.getState().progress}
        onStartDay={vi.fn()}
        onOpenArchive={vi.fn()}
      />,
    )
    expect(screen.getByRole('button', { name: 'Resume Take 2' })).toBeInTheDocument()
  })

  it('Crucial Test 3 — Backup Export, Malformed Rejection & Clean Restore', async () => {
    const user = userEvent.setup()

    await upsertDraft(
      1,
      {
        status: 'passed',
        take1Text: 'Day 1 baseline.',
        take2Text: 'Day 1 upgraded.',
        pinnedPhrases: ['at this stage', 'I would hold off on', 'to keep the scope tight'],
        futureNote: 'Stay concise tomorrow.',
        passedAt: '2026-12-20T12:00:00.000Z',
      },
      testDb,
    )
    await upsertDraft(
      2,
      {
        status: 'in_progress',
        take1Text: 'Day 2 active draft.',
      },
      testDb,
    )

    // Export manifest from populated DB
    const exported = createBackupManifest(
      await getAllProgress(testDb),
      '2026-12-22T18:00:00.000Z',
    )
    const exportedJson = JSON.stringify(exported)

    // Attempt malformed import against populated DB -> must reject without mutating
    const { rerender } = render(<BackupMenu database={testDb} />)
    const input = screen.getByLabelText('Upload backup JSON file')
    await user.upload(
      input,
      new File(['{corrupted-backup'], 'broken.json', {
        type: 'application/json',
      }),
    )
    expect(await screen.findByRole('alert')).toHaveTextContent(/not valid JSON/i)
    expect(await getAllProgress(testDb)).toHaveLength(2)

    // Clear DB completely (simulating fresh device), then restore from exported JSON
    const emptyManifest: BackupManifest = {
      version: 1,
      exportedAt: '2026-12-22T18:01:00.000Z',
      progress: [],
    }
    await replaceAllProgress(emptyManifest, testDb)
    expect(await getAllProgress(testDb)).toHaveLength(0)

    const onRestored = vi.fn()
    rerender(<BackupMenu database={testDb} onProgressRestored={onRestored} />)

    await user.upload(
      screen.getByLabelText('Upload backup JSON file'),
      new File([exportedJson], 'polish-your-english-backup.json', {
        type: 'application/json',
      }),
    )
    expect(
      await screen.findByRole('dialog', { name: 'Restore progress backup?' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Restore backup' }))

    await waitFor(() => {
      expect(onRestored).toHaveBeenCalledTimes(1)
    })

    const restored = await getAllProgress(testDb)
    expect(restored).toEqual(exported.progress)
  })

  it('Crucial Test 4 — All 30 Days Schema, Special Days & Drawn Test Integrity', () => {
    expect(DAYS_CONTENT).toHaveLength(TOTAL_DAYS)

    const seenIds = new Set<number>()
    for (const day of DAYS_CONTENT) {
      const parsed = DayContentSchema.safeParse(day)
      expect(parsed.success).toBe(true)
      expect(seenIds.has(day.dayId)).toBe(false)
      seenIds.add(day.dayId)

      const drawn = drawTestSet(day.testBank, [], () => 0.37)
      expect(drawn).toHaveLength(TEST_SET_SIZE)
      expect(new Set(drawn.map((q) => q.id)).size).toBe(TEST_SET_SIZE)
      for (const question of drawn) {
        expect(question.correctIndex).toBeGreaterThanOrEqual(0)
        expect(question.correctIndex).toBeLessThan(question.options.length)
      }
    }

    for (const reviewDay of [7, 14, 21, 28]) {
      expect(DAYS_CONTENT[reviewDay - 1].dayType).toBe('review')
    }
    expect(DAYS_CONTENT[29].dayType).toBe('retake')
  })
})
