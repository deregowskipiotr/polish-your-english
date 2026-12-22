import type { DayContent } from '@/domain'

export const day21: DayContent = {
  dayId: 21,
  dayType: 'review',
  title: 'The Family Group Chat Argument',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'An argument about where to spend the holidays has exploded in the family chat. Calm things down: summarise what each side said, guess what they really mean and propose a compromise.',
  wordTarget: 110,
  grammarTitle: 'Putting it together: report, deduce and persuade',
  grammarNote: 'Report what was said, mark your guesses with "might" or "must have" and offer a solution with a clear condition.',
  tryIt: [
    {
      id: 'd21-try-1',
      prompt: 'Which is a fair summary?',
      options: [
        'Mum wants, Dad no, everyone bad.',
        'Mum said me sea and Dad told no.',
        'Mum said she wanted the sea, and Dad said he could not afford it.',
      ],
      correctIndex: 2,
      rationale: 'Accurate and neutral.',
    },
    {
      id: 'd21-try-2',
      prompt: 'Which offers a compromise?',
      options: [
        'We do my plan or nothing.',
        'What if we went to the sea, as long as we go off season?',
        'Compromise is happening by you.',
      ],
      correctIndex: 1,
      rationale: 'A suggestion with a condition.',
    },
  ],
  phrases: [
    'I got the impression',
    'as long as',
    'I take your point',
    'must have',
    'make it up to',
    'up to you',
  ],
  selfChecks: [
    'Summarised both sides fairly.',
    'Reused three expressions from days 15 to 20.',
    'Proposed a compromise with a condition.',
  ],
  testBank: [
    {
      id: 'd21-t1',
      prompt: 'Gran ___ us that she would rather stay home.',
      options: [
        'said',
        'spoke',
        'told',
      ],
      correctIndex: 2,
      rationale: 'Tell + person.',
    },
    {
      id: 'd21-t2',
      prompt: 'She must have ___ left out.',
      options: [
        'feel',
        'felt',
        'to feel',
      ],
      correctIndex: 1,
      rationale: 'Deduction about the past.',
    },
    {
      id: 'd21-t3',
      prompt: 'We can go, ___ long as everyone helps.',
      options: [
        'so much',
        'as',
        'too',
      ],
      correctIndex: 1,
      rationale: 'Condition.',
    },
    {
      id: 'd21-t4',
      prompt: 'We should have ___ about this earlier.',
      options: [
        'talk',
        'talking',
        'talked',
      ],
      correctIndex: 2,
      rationale: 'Should have + participle.',
    },
    {
      id: 'd21-t5',
      prompt: 'The mountains are far cheaper ___ the coast.',
      options: [
        'as',
        'that',
        'than',
      ],
      correctIndex: 2,
      rationale: 'Comparison.',
    },
    {
      id: 'd21-t6',
      prompt: 'He suggested ___ the costs.',
      options: [
        'to share',
        'sharing',
        'us to share',
      ],
      correctIndex: 1,
      rationale: 'Suggest + -ing.',
    },
    {
      id: 'd21-t7',
      prompt: 'Nobody will win ___ we calm down.',
      options: [
        'as long',
        'unless',
        'except of',
      ],
      correctIndex: 1,
      rationale: '"If not".',
    },
    {
      id: 'd21-t8',
      prompt: 'Let us not let anyone ___.',
      options: [
        'off from',
        'down',
        'out',
      ],
      correctIndex: 1,
      rationale: 'Recycled from day 19.',
    },
    {
      id: 'd21-t9',
      prompt: 'I take your ___, Dad.',
      options: [
        'opinion of',
        'word of',
        'point',
      ],
      correctIndex: 2,
      rationale: 'Concede.',
    },
    {
      id: 'd21-t10',
      prompt: 'If we had booked in May, it ___ been cheaper.',
      options: [
        'had',
        'will have',
        'would have',
      ],
      correctIndex: 2,
      rationale: 'Third conditional.',
    },
  ],
  recapSummary: 'You managed a disagreement by summarising, interpreting and proposing. This is real mediation in English.',
}
