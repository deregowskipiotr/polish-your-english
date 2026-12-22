import { describe, expect, it } from 'vitest'
import type { TestItem } from './schemas'
import { TEST_SET_SIZE, drawTestSet, gradeTest } from './testEngine'

const SAMPLE_BANK: TestItem[] = Array.from({ length: 8 }, (_, index) => ({
  id: `q-${index + 1}`,
  prompt: `Question ${index + 1}`,
  options: [
    `q${index + 1}-wrong-a`,
    `q${index + 1}-correct`,
    `q${index + 1}-wrong-b`,
  ],
  correctIndex: 1,
  rationale: `Rationale ${index + 1}`,
}))

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 0x100000000
  }
}

describe('testEngine', () => {
  it('draws 6 unique questions and preserves correctIndex after shuffling options', () => {
    const rng = createSeededRng(42)
    const drawn = drawTestSet(SAMPLE_BANK, [], rng)

    expect(drawn).toHaveLength(TEST_SET_SIZE)
    const uniqueIds = new Set(drawn.map((q) => q.id))
    expect(uniqueIds.size).toBe(TEST_SET_SIZE)

    for (const question of drawn) {
      const original = SAMPLE_BANK.find((item) => item.id === question.id)
      expect(original).toBeDefined()
      const expectedCorrectText = original!.options[original!.correctIndex]
      expect(question.options[question.correctIndex]).toBe(expectedCorrectText)
      expect(question.options).toHaveLength(original!.options.length)
    }
  })

  it('prioritizes previously missed IDs on retry', () => {
    const previouslyMissed = ['q-2', 'q-5', 'q-8']
    const rng = createSeededRng(99)
    const drawn = drawTestSet(SAMPLE_BANK, previouslyMissed, rng)
    const drawnIds = drawn.map((q) => q.id)

    for (const missedId of previouslyMissed) {
      expect(drawnIds).toContain(missedId)
    }
    expect(drawnIds).toHaveLength(TEST_SET_SIZE)
  })

  it('requires 6/6 to pass and accurately reports missedIds', () => {
    const drawn = drawTestSet(SAMPLE_BANK, [], createSeededRng(7))
    const perfectAnswers = drawn.map((q) => q.correctIndex)
    const perfectResult = gradeTest(drawn, perfectAnswers)

    expect(perfectResult).toEqual({
      score: 6,
      total: 6,
      passed: true,
      missedIds: [],
    })

    const almostAnswers = [...perfectAnswers]
    almostAnswers[2] = (drawn[2].correctIndex + 1) % drawn[2].options.length
    const failResult = gradeTest(drawn, almostAnswers)

    expect(failResult).toEqual({
      score: 5,
      total: 6,
      passed: false,
      missedIds: [drawn[2].id],
    })
  })

  it('throws when the bank has fewer than 6 items', () => {
    expect(() => drawTestSet(SAMPLE_BANK.slice(0, 5))).toThrow(/at least 6/)
  })
})
