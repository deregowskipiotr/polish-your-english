import type { TestItem } from './schemas'

export const TEST_SET_SIZE = 10
export const PASS_THRESHOLD = 7

export interface DrawnTestQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  rationale: string
}

export interface TestGradeResult {
  score: number
  total: number
  passed: boolean
  missedIds: string[]
}

function shuffle<T>(items: ReadonlyArray<T>, rng: () => number): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function drawTestSet(
  bank: ReadonlyArray<TestItem>,
  previousMissedIds: ReadonlyArray<string> = [],
  rng: () => number = Math.random,
): DrawnTestQuestion[] {
  if (bank.length < TEST_SET_SIZE) {
    throw new Error(
      `Test bank must contain at least ${TEST_SET_SIZE} items, received ${bank.length}.`,
    )
  }

  const missedSet = new Set(previousMissedIds)
  const missedItems: TestItem[] = []
  const otherItems: TestItem[] = []

  for (const item of bank) {
    if (missedSet.has(item.id)) {
      missedItems.push(item)
    } else {
      otherItems.push(item)
    }
  }

  const prioritized = [
    ...shuffle(missedItems, rng),
    ...shuffle(otherItems, rng),
  ].slice(0, TEST_SET_SIZE)

  return shuffle(prioritized, rng).map((item) => {
    const indexedOptions = item.options.map((text, originalIndex) => ({
      text,
      isCorrect: originalIndex === item.correctIndex,
    }))
    const shuffledOptions = shuffle(indexedOptions, rng)
    const remappedCorrectIndex = shuffledOptions.findIndex(
      (option) => option.isCorrect,
    )

    return {
      id: item.id,
      prompt: item.prompt,
      options: shuffledOptions.map((option) => option.text),
      correctIndex: remappedCorrectIndex,
      rationale: item.rationale,
    }
  })
}

export function gradeTest(
  questions: ReadonlyArray<Pick<DrawnTestQuestion, 'id' | 'correctIndex'>>,
  answers: ReadonlyArray<number | null | undefined>,
): TestGradeResult {
  const missedIds: string[] = []
  let score = 0

  questions.forEach((question, index) => {
    if (answers[index] === question.correctIndex) {
      score += 1
    } else {
      missedIds.push(question.id)
    }
  })

  const total = questions.length
  return {
    score,
    total,
    passed: total === TEST_SET_SIZE && score >= PASS_THRESHOLD,
    missedIds,
  }
}
