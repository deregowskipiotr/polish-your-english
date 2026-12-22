import { MAX_PINNED_PHRASES, type DayProgress } from '@/domain'
import type { SessionStage } from '@/hooks/useHashRoute'

export const STAGE_LABELS: Record<SessionStage, string> = {
  take1: 'Take 1',
  toolkit: 'Toolkit',
  take2: 'Take 2',
  compare: 'Compare',
  test: 'Test',
  recap: 'Recap',
}

export function getResumeStage(record?: DayProgress): SessionStage {
  if (!record || record.status === 'not_started') {
    return 'take1'
  }
  if (record.status === 'passed') {
    return 'recap'
  }
  if (record.testAttempts.some((attempt) => attempt.passed)) {
    return 'recap'
  }
  if (record.selfChecks.some(Boolean) || record.testAttempts.length > 0) {
    return 'test'
  }
  if (record.take2Text.trim().length > 0) {
    return 'compare'
  }
  if (record.pinnedPhrases.length === MAX_PINNED_PHRASES) {
    return 'take2'
  }
  if (record.take1Text.trim().length > 0) {
    return 'toolkit'
  }
  return 'take1'
}
