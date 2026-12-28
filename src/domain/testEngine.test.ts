import { describe, expect, it } from 'vitest'
import type { TestItem } from './schemas'
import {
  PASS_THRESHOLD,
  TEST_SET_SIZE,
  drawTestSet,
  gradeTest,
} from './testEngine'

const SAMPLE_BANK: TestItem[] = Array.from({ length: 10 }, (_, index) => ({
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
  it('draws 10 unique questions and preserves correctIndex after shuffling options', () => {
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
    const previouslyMissed = ['q-2', 'q-5', 'q-10']
    const rng = createSeededRng(99)
    const drawn = drawTestSet(SAMPLE_BANK, previouslyMissed, rng)
    const drawnIds = drawn.map((q) => q.id)

    for (const missedId of previouslyMissed) {
      expect(drawnIds).toContain(missedId)
    }
    expect(drawnIds).toHaveLength(TEST_SET_SIZE)
  })

  it('requires at least 7/10 to pass and accurately reports missedIds', () => {
    const drawn = drawTestSet(SAMPLE_BANK, [], createSeededRng(7))
    const perfectAnswers = drawn.map((q) => q.correctIndex)
    const perfectResult = gradeTest(drawn, perfectAnswers)

    expect(perfectResult).toEqual({
      score: 10,
      total: 10,
      passed: true,
      missedIds: [],
    })

    // 7/10 passes
    const thresholdAnswers = [...perfectAnswers]
    for (let i = 0; i < TEST_SET_SIZE - PASS_THRESHOLD; i += 1) {
      thresholdAnswers[i] =
        (drawn[i].correctIndex + 1) % drawn[i].options.length
    }
    const thresholdResult = gradeTest(drawn, thresholdAnswers)
    expect(thresholdResult.score).toBe(7)
    expect(thresholdResult.total).toBe(10)
    expect(thresholdResult.passed).toBe(true)
    expect(thresholdResult.missedIds).toHaveLength(3)

    // 6/10 fails
    const failAnswers = [...thresholdAnswers]
    failAnswers[3] = (drawn[3].correctIndex + 1) % drawn[3].options.length
    const failResult = gradeTest(drawn, failAnswers)

    expect(failResult.score).toBe(6)
    expect(failResult.total).toBe(10)
    expect(failResult.passed).toBe(false)
    expect(failResult.missedIds).toHaveLength(4)
    expect(failResult.missedIds).toContain(drawn[3].id)
  })

  it('throws when the bank has fewer than 10 items', () => {
    expect(() => drawTestSet(SAMPLE_BANK.slice(0, 9))).toThrow(/at least 10/)
  })
})
