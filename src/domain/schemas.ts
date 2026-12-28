import { z } from 'zod'

export const TOTAL_DAYS = 30
export const MAX_PINNED_PHRASES = 3
export const SELF_CHECK_COUNT = 3
export const TRY_IT_COUNT = 2
export const MIN_PHRASES = 5
export const MAX_PHRASES = 6
export const MIN_TEST_BANK = 6
export const MAX_TEST_BANK = 10

export const DayTypeSchema = z.enum(['standard', 'review', 'retake'])
export type DayType = z.infer<typeof DayTypeSchema>

export const ProgressStatusSchema = z.enum([
  'not_started',
  'in_progress',
  'passed',
])
export type ProgressStatus = z.infer<typeof ProgressStatusSchema>

export const DayUnlockStateSchema = z.enum([
  'locked',
  'today',
  'in_progress',
  'passed',
])
export type DayUnlockState = z.infer<typeof DayUnlockStateSchema>

export const ClosedEndedItemSchema = z
  .object({
    id: z.string().trim().min(1),
    prompt: z.string().trim().min(1),
    options: z.array(z.string().trim().min(1)).min(2).max(5),
    correctIndex: z.number().int().min(0),
    rationale: z.string().trim().min(1),
  })
  .superRefine((item, ctx) => {
    if (item.correctIndex >= item.options.length) {
      ctx.addIssue({
        code: 'custom',
        path: ['correctIndex'],
        message: `correctIndex (${item.correctIndex}) must be less than options length (${item.options.length})`,
      })
    }
  })

export type ClosedEndedItem = z.infer<typeof ClosedEndedItemSchema>
export type TryItItem = ClosedEndedItem
export type TestItem = ClosedEndedItem

export const DayContentSchema = z
  .object({
    dayId: z.number().int().min(1).max(TOTAL_DAYS),
    dayType: DayTypeSchema,
    title: z.string().trim().min(1),
    modalityLabel: z.string().trim().min(1),
    prompt: z.string().trim().min(1),
    wordTarget: z.number().int().positive(),
    grammarTitle: z.string().trim().min(1),
    grammarNote: z.string().trim().min(1),
    tryIt: z.array(ClosedEndedItemSchema).length(TRY_IT_COUNT),
    phrases: z.array(z.string().trim().min(1)).min(MIN_PHRASES).max(MAX_PHRASES),
    selfChecks: z.array(z.string().trim().min(1)).length(SELF_CHECK_COUNT),
    testBank: z
      .array(ClosedEndedItemSchema)
      .min(MIN_TEST_BANK)
      .max(MAX_TEST_BANK),
    recapSummary: z.string().trim().min(1),
  })
  .superRefine((day, ctx) => {
    const seenPhrases = new Set<string>()
    day.phrases.forEach((phrase, index) => {
      const normalized = phrase.toLowerCase()
      if (seenPhrases.has(normalized)) {
        ctx.addIssue({
          code: 'custom',
          path: ['phrases', index],
          message: `Duplicate phrase "${phrase}" in day ${day.dayId}`,
        })
      }
      seenPhrases.add(normalized)
    })

    const seenTestIds = new Set<string>()
    day.testBank.forEach((item, index) => {
      if (seenTestIds.has(item.id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['testBank', index, 'id'],
          message: `Duplicate test item id "${item.id}" in day ${day.dayId}`,
        })
      }
      seenTestIds.add(item.id)
    })

    const seenTryItIds = new Set<string>()
    day.tryIt.forEach((item, index) => {
      if (seenTryItIds.has(item.id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['tryIt', index, 'id'],
          message: `Duplicate tryIt item id "${item.id}" in day ${day.dayId}`,
        })
      }
      seenTryItIds.add(item.id)
    })
  })

export type DayContent = z.infer<typeof DayContentSchema>

export const TestAttemptResponseSchema = z.object({
  questionId: z.string().min(1),
  selectedOption: z.string().min(1),
  correct: z.boolean(),
})
export type TestAttemptResponse = z.infer<typeof TestAttemptResponseSchema>

export const TestAttemptSchema = z.object({
  attemptNumber: z.number().int().positive(),
  score: z.number().int().min(0),
  total: z.number().int().positive(),
  passed: z.boolean(),
  missedIds: z.array(z.string().min(1)),
  responses: z.array(TestAttemptResponseSchema).optional(),
  completedAt: z.iso.datetime(),
})
export type TestAttempt = z.infer<typeof TestAttemptSchema>

export const DayProgressSchema = z.object({
  dayId: z.number().int().min(1).max(TOTAL_DAYS),
  status: ProgressStatusSchema,
  take1Text: z.string(),
  take2Text: z.string(),
  pinnedPhrases: z.array(z.string().trim().min(1)).max(MAX_PINNED_PHRASES),
  selfChecks: z.array(z.boolean()).length(SELF_CHECK_COUNT),
  testAttempts: z.array(TestAttemptSchema),
  passedAt: z.iso.datetime().nullable(),
  futureNote: z.string(),
  updatedAt: z.iso.datetime(),
})
export type DayProgress = z.infer<typeof DayProgressSchema>

export const BackupManifestSchema = z
  .object({
    version: z.literal(1),
    exportedAt: z.iso.datetime(),
    progress: z.array(DayProgressSchema),
  })
  .superRefine((manifest, ctx) => {
    const seenDayIds = new Set<number>()
    manifest.progress.forEach((record, index) => {
      if (seenDayIds.has(record.dayId)) {
        ctx.addIssue({
          code: 'custom',
          path: ['progress', index, 'dayId'],
          message: `Duplicate progress record for day ${record.dayId}`,
        })
      }
      seenDayIds.add(record.dayId)
    })
  })
export type BackupManifest = z.infer<typeof BackupManifestSchema>

export function createEmptyDayProgress(
  dayId: number,
  nowIso = new Date().toISOString(),
): DayProgress {
  return {
    dayId,
    status: 'not_started',
    take1Text: '',
    take2Text: '',
    pinnedPhrases: [],
    selfChecks: [false, false, false],
    testAttempts: [],
    passedAt: null,
    futureNote: '',
    updatedAt: nowIso,
  }
}
