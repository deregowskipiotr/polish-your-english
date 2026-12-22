import type { DayContent } from '@/domain'

export const day22: DayContent = {
  dayId: 22,
  dayType: 'standard',
  title: 'Express Nuance With Precision Adverbs',
  modalityLabel: 'Speaking + Critique · ~20 min',
  prompt:
    'Evaluate a new product feature that solves one real problem well yet still feels rough in edge cases. Capture both strengths and limits with balanced nuance instead of extremes.',
  wordTarget: 85,
  grammarTitle: 'Replacing "very good / very bad" with calibrated modifiers',
  grammarNote:
    'B2 English swings between extremes ("very effective", "really bad"). C1 nuance pairs accurate adjectives with subtle degree adverbs ("broadly effective", "noticeably slower", "marginally better", "arguably premature").',
  tryIt: [
    {
      id: 'd22-try-1',
      prompt: 'Choose the most nuanced evaluation:',
      options: [
        'The core workflow is genuinely intuitive, though bulk editing remains noticeably clunky.',
        'The feature is super good and also kind of super bad.',
        'It is totally perfect except it is terrible.',
      ],
      correctIndex: 0,
      rationale: 'Precision adverbs pin down exactly how strong or weak each piece is.',
    },
    {
      id: 'd22-try-2',
      prompt: 'Which phrase means "slightly improved, not dramatically"?',
      options: ['marginally better', 'wildly taller', 'loudly fixed'],
      correctIndex: 0,
      rationale: '"Marginally" conveys a modest, measured difference.',
    },
  ],
  phrases: [
    'broadly effective',
    'noticeably clunky',
    'marginally faster',
    'arguably premature',
    'holds up well in everyday use',
    'falls short on edge cases',
  ],
  selfChecks: [
    'Avoided "very", "really", and "totally" in my evaluation.',
    'Balanced one genuine strength with one calibrated shortcoming.',
    'Named a concrete context where it holds up vs. falls short.',
  ],
  testBank: [
    {
      id: 'd22-t1',
      prompt: 'Which modifier accurately describes a slight gain?',
      options: ['marginally faster', 'catastrophically faster', 'barely-ish faster'],
      correctIndex: 0,
      rationale: '"Marginally" communicates a small, measurable improvement.',
    },
    {
      id: 'd22-t2',
      prompt: 'Complete: "Launching before billing checks pass feels ______."',
      options: ['arguably premature', 'deeply babyish', 'softly unripe'],
      correctIndex: 0,
      rationale: '"Arguably premature" flags timing risk with intellectual restraint.',
    },
    {
      id: 'd22-t3',
      prompt: 'Which phrase describes dependable routine performance?',
      options: [
        'holds up well in everyday use',
        'stands straight in normal doing',
        'lives fine on casual days',
      ],
      correctIndex: 0,
      rationale: '"Holds up well" is idiomatic for durability under real load.',
    },
    {
      id: 'd22-t4',
      prompt: 'Pick the natural phrase for missing the mark in complex scenarios:',
      options: [
        'falls short on edge cases',
        'drops down on side corners',
        'misses low near borders',
      ],
      correctIndex: 0,
      rationale: '"Falls short on" specifies an unmet expectation cleanly.',
    },
    {
      id: 'd22-t5',
      prompt: 'Which pairing creates crisp C1 balance?',
      options: [
        'broadly effective overall, though noticeably clunky in bulk edits',
        'very very good overall, really really bad in edits',
        'awesome totally except totally awful',
      ],
      correctIndex: 0,
      rationale: 'Measured modifiers carry more credibility than exclamation-heavy extremes.',
    },
    {
      id: 'd22-t6',
      prompt: 'What is the primary payoff of using calibrated modifiers?',
      options: [
        'Listeners trust your critique because it reflects real proportion.',
        'It makes simple statements deliberately obscure.',
        'It prevents anyone from acting on feedback.',
      ],
      correctIndex: 0,
      rationale: 'Proportionate wording turns opinions into trusted analysis.',
    },
  ],
  recapSummary:
    'Nuance replaces absolutes. Swap "very" and "totally" for precise degree markers—broadly, noticeably, marginally, arguably—and distinguish everyday use from edge cases.',
}
