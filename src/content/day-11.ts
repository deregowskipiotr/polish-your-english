import type { DayContent } from '@/domain'

export const day11: DayContent = {
  dayId: 11,
  dayType: 'standard',
  title: 'Rules for a Messy Flatmate',
  modalityLabel: 'Speaking + Note · ~20 min',
  prompt: 'Your flatmate never washes up and borrows your food. Talk to them and agree on fair rules. Say what you both have to do, what is not allowed and what you are willing to change.',
  wordTarget: 95,
  grammarTitle: 'Agreeing rules: have to, do not have to and be supposed to',
  grammarNote: '"Have to" is necessary. "Do not have to" means it is optional. "Must not" means it is forbidden. "Be supposed to" is an agreed rule that people may ignore.',
  tryIt: [
    {
      id: 'd11-try-1',
      prompt: 'Which means it is optional?',
      options: [
        'You must not cook for me.',
        'You do not have to cook for me.',
        'You are not allow cook for me.',
      ],
      correctIndex: 1,
      rationale: 'No obligation.',
    },
    {
      id: 'd11-try-2',
      prompt: 'Which starts a calm talk?',
      options: [
        'We need to discuss about your dirtiness.',
        'I am fed up with you as a person.',
        'Can we have a word about the kitchen?',
      ],
      correctIndex: 2,
      rationale: 'It is friendly and specific.',
    },
  ],
  phrases: [
    'do the washing-up',
    'take turns',
    'help yourself',
    'fed up with',
    'fair enough',
    'have a word',
  ],
  selfChecks: [
    'Named the problem with one example.',
    'Proposed two rules using obligation language.',
    'Offered something you will do too.',
  ],
  testBank: [
    {
      id: 'd11-t1',
      prompt: 'You were ___ to do the dishes yesterday.',
      options: [
        'suppose',
        'supposed',
        'supposing',
      ],
      correctIndex: 1,
      rationale: '"Be supposed to" is the pattern.',
    },
    {
      id: 'd11-t2',
      prompt: 'Whose turn is it to ___ the washing-up?',
      options: [
        'make',
        'do',
        'work',
      ],
      correctIndex: 1,
      rationale: 'We "do" the washing-up.',
    },
    {
      id: 'd11-t3',
      prompt: 'We could take ___ cleaning the bathroom.',
      options: [
        'rounds in',
        'turns',
        'shifts of',
      ],
      correctIndex: 1,
      rationale: '"Take turns" + -ing.',
    },
    {
      id: 'd11-t4',
      prompt: 'I am fed up ___ finding empty cartons.',
      options: [
        'of from',
        'at',
        'with',
      ],
      correctIndex: 2,
      rationale: '"Fed up with".',
    },
    {
      id: 'd11-t5',
      prompt: 'You can ___ me your charger. I will return it tonight.',
      options: [
        'borrow',
        'lend',
        'loan from',
      ],
      correctIndex: 1,
      rationale: 'You lend to someone and borrow from someone.',
    },
    {
      id: 'd11-t6',
      prompt: 'May I ___ your pan?',
      options: [
        'lend',
        'rent to',
        'borrow',
      ],
      correctIndex: 2,
      rationale: 'You take it temporarily.',
    },
    {
      id: 'd11-t7',
      prompt: 'You ___ pay me back today. Next week is fine.',
      options: [
        'must not',
        'do not have to',
        'are not to',
      ],
      correctIndex: 1,
      rationale: 'It is not necessary.',
    },
    {
      id: 'd11-t8',
      prompt: 'You ___ smoke in here. It is forbidden.',
      options: [
        'do not have to',
        'need not',
        'must not',
      ],
      correctIndex: 2,
      rationale: 'Prohibition.',
    },
    {
      id: 'd11-t9',
      prompt: 'Fair ___, I will buy my own milk.',
      options: [
        'right',
        'play of',
        'enough',
      ],
      correctIndex: 2,
      rationale: '"Fair enough" accepts a point.',
    },
    {
      id: 'd11-t10',
      prompt: 'Can we discuss ___ tonight?',
      options: [
        'about the bills',
        'on the bills about',
        'the bills',
      ],
      correctIndex: 2,
      rationale: '"Discuss" takes no preposition.',
    },
  ],
  recapSummary: 'You negotiated instead of complaining. Clear rules and one offer of your own make agreement much easier.',
}
