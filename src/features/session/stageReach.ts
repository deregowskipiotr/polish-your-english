import { MAX_PINNED_PHRASES, type DayProgress } from '@/domain'
import { SESSION_STAGES, type SessionStage } from '@/hooks/useHashRoute'

export interface StageReachOptions {
  hasTake1Audio?: boolean
  hasTake2Audio?: boolean
}

export function getMaxReachedStageIndex(
  draft: DayProgress | null | undefined,
  currentStage: SessionStage,
  options: StageReachOptions = {},
): number {
  const currentIndex = SESSION_STAGES.indexOf(currentStage)
  if (!draft) {
    return Math.max(0, currentIndex)
  }

  if (draft.status === 'passed' || draft.testAttempts.some((a) => a.passed)) {
    return SESSION_STAGES.length - 1
  }

  let derivedIndex = 0
  if (draft.take1Text.trim().length > 0 || options.hasTake1Audio) {
    derivedIndex = 1
  }
  if (
    derivedIndex >= 1 &&
    (draft.pinnedPhrases.length === MAX_PINNED_PHRASES ||
      draft.take2Text.trim().length > 0)
  ) {
    derivedIndex = 2
  }
  if (
    derivedIndex >= 2 &&
    (draft.take2Text.trim().length > 0 || options.hasTake2Audio)
  ) {
    derivedIndex = 3
  }
  if (
    derivedIndex >= 3 &&
    (draft.selfChecks.some(Boolean) || draft.testAttempts.length > 0)
  ) {
    derivedIndex = 4
  }

  return Math.max(derivedIndex, currentIndex)
}
