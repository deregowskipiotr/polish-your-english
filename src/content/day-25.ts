import type { DayContent } from '@/domain'

export const day25: DayContent = {
  dayId: 25,
  dayType: 'standard',
  title: 'City Flat or Cottage in Nowhere',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt: 'A relative offers you a free cottage far from any town, but you must leave your city flat. Decide, explain what matters most to you and face the question: what will you do in winter?',
  wordTarget: 130,
  grammarTitle: 'Stressing what matters most',
  grammarNote: 'Cleft sentences highlight one idea: "What I love is the noise" or "It is the silence that worries me".',
  tryIt: [
    {
      id: 'd25-try-1',
      prompt: 'Which highlights the key point?',
      options: [
        'What I would miss it is walk everywhere.',
        'What I would miss is being able to walk everywhere.',
        'That I miss, is can walking.',
      ],
      correctIndex: 1,
      rationale: '"What ... is" focuses the idea.',
    },
    {
      id: 'd25-try-2',
      prompt: 'Which shows you are torn?',
      options: [
        'I am two persons in one.',
        'My half goes and half no.',
        'Part of me wants to go, but part of me is terrified.',
      ],
      correctIndex: 2,
      rationale: 'It is how people express mixed feelings.',
    },
  ],
  phrases: [
    'what matters to me',
    'part of me',
    'off the beaten track',
    'get away from it all',
    'in two minds',
    'settle down',
  ],
  selfChecks: [
    'Made a decision or explained why you cannot yet.',
    'Highlighted one priority with a cleft sentence.',
    'Answered the winter question.',
  ],
  testBank: [
    {
      id: 'd25-t1',
      prompt: '___ I need is some peace.',
      options: [
        'That',
        'Which',
        'What',
      ],
      correctIndex: 2,
      rationale: '"What I need is".',
    },
    {
      id: 'd25-t2',
      prompt: 'It is the isolation ___ puts me off.',
      options: [
        'what',
        'that',
        'who',
      ],
      correctIndex: 1,
      rationale: '"It is ... that".',
    },
    {
      id: 'd25-t3',
      prompt: 'The cottage is well off the beaten ___.',
      options: [
        'road of',
        'path of way',
        'track',
      ],
      correctIndex: 2,
      rationale: 'Remote.',
    },
    {
      id: 'd25-t4',
      prompt: 'I am in two ___ about it.',
      options: [
        'thoughts of',
        'minds',
        'heads',
      ],
      correctIndex: 1,
      rationale: 'Undecided.',
    },
    {
      id: 'd25-t5',
      prompt: 'I would love to get away from it ___.',
      options: [
        'everything of',
        'whole',
        'all',
      ],
      correctIndex: 2,
      rationale: 'Escape daily life.',
    },
    {
      id: 'd25-t6',
      prompt: 'Rarely ___ a flat that feels quiet this close to the centre.',
      options: [
        'you find',
        'do you find',
        'you do find',
      ],
      correctIndex: 1,
      rationale: 'Fronted negative adverb "rarely" triggers subject-auxiliary inversion.',
    },
    {
      id: 'd25-t7',
      prompt: 'The thought of winter puts me ___.',
      options: [
        'out of',
        'away',
        'off',
      ],
      correctIndex: 2,
      rationale: 'Discourages me.',
    },
    {
      id: 'd25-t8',
      prompt: 'What worries me ___ the lack of shops.',
      options: [
        'it is',
        'is',
        'are being',
      ],
      correctIndex: 1,
      rationale: 'Singular verb.',
    },
    {
      id: 'd25-t9',
      prompt: 'All I want ___ a garden.',
      options: [
        'it is',
        'is',
        'that is',
      ],
      correctIndex: 1,
      rationale: '"All I want is".',
    },
    {
      id: 'd25-t10',
      prompt: 'The more I think about it, the ___ sure I am.',
      options: [
        'fewer',
        'less',
        'little',
      ],
      correctIndex: 1,
      rationale: '"The more, the less".',
    },
  ],
  recapSummary: 'You made a choice with mixed feelings and said what counts most. Cleft sentences put weight where you wanted it.',
}
