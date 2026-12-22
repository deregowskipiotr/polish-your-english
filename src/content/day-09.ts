import type { DayContent } from '@/domain'

export const day09: DayContent = {
  dayId: 9,
  dayType: 'standard',
  title: 'My New Shoes Fell Apart',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt: 'Shoes you bought ten days ago have fallen apart. You have the receipt, but the shop offers only a repair. Explain the fault and ask for your money back, firmly and politely.',
  wordTarget: 95,
  grammarTitle: 'Focusing on the problem with the passive',
  grammarNote: 'Use the passive when the thing matters more than the person ("The sole was badly glued"). Use "have something done" for services ("I had them repaired").',
  tryIt: [
    {
      id: 'd9-try-1',
      prompt: 'Which sentence focuses on the shoes?',
      options: [
        'Somebody did not attached the sole properly.',
        'The sole was not attached properly.',
        'The sole did not attach itself by you.',
      ],
      correctIndex: 1,
      rationale: 'The passive avoids blaming a person.',
    },
    {
      id: 'd9-try-2',
      prompt: 'Which request is firm and polite?',
      options: [
        'Give me money now.',
        'I wonder if maybe something could happen.',
        'I would like a refund rather than a repair, please.',
      ],
      correctIndex: 2,
      rationale: 'It states exactly what you want.',
    },
  ],
  phrases: [
    'fell apart',
    'money back',
    'worn out',
    'faulty',
    'as far as I know',
    'rather than',
  ],
  selfChecks: [
    'Described the fault and when it appeared.',
    'Used one passive sentence.',
    'Asked clearly for the solution you want.',
  ],
  testBank: [
    {
      id: 'd9-t1',
      prompt: 'These shoes ___ made of real leather, according to the label.',
      options: [
        'have',
        'do',
        'are',
      ],
      correctIndex: 2,
      rationale: 'Passive: be + past participle.',
    },
    {
      id: 'd9-t2',
      prompt: 'The left one fell ___ after a week.',
      options: [
        'away',
        'aside',
        'apart',
      ],
      correctIndex: 2,
      rationale: '"Fall apart" means break into pieces.',
    },
    {
      id: 'd9-t3',
      prompt: 'I would like my money ___.',
      options: [
        'again',
        'back',
        'return',
      ],
      correctIndex: 1,
      rationale: '"Money back" means a refund.',
    },
    {
      id: 'd9-t4',
      prompt: 'I had my watch ___ last week.',
      options: [
        'repair',
        'repaired',
        'to repair',
      ],
      correctIndex: 1,
      rationale: 'Have + object + past participle.',
    },
    {
      id: 'd9-t5',
      prompt: 'They have only been ___ twice.',
      options: [
        'wore',
        'worn',
        'wearing',
      ],
      correctIndex: 1,
      rationale: 'Passive needs the past participle.',
    },
    {
      id: 'd9-t6',
      prompt: 'The product is ___, so I am entitled to complain.',
      options: [
        'fault',
        'failed of',
        'faulty',
      ],
      correctIndex: 2,
      rationale: 'Adjective for something broken.',
    },
    {
      id: 'd9-t7',
      prompt: 'I would prefer a refund ___ than a voucher.',
      options: [
        'more',
        'rather',
        'better',
      ],
      correctIndex: 1,
      rationale: '"Rather than" shows the choice.',
    },
    {
      id: 'd9-t8',
      prompt: '___ far as I know, the receipt is enough.',
      options: [
        'So',
        'As',
        'How',
      ],
      correctIndex: 1,
      rationale: '"As far as I know" limits your claim.',
    },
    {
      id: 'd9-t9',
      prompt: 'Could you tell me when the order ___?',
      options: [
        'will send',
        'sends itself',
        'will be sent',
      ],
      correctIndex: 2,
      rationale: 'The order receives the action.',
    },
    {
      id: 'd9-t10',
      prompt: 'I bought them ten days ago and they are already ___ out.',
      options: [
        'used up to',
        'broken in',
        'worn',
      ],
      correctIndex: 2,
      rationale: '"Worn out" means damaged by use.',
    },
  ],
  recapSummary: 'You kept the focus on the fault and on what you wanted. Calm facts are more persuasive than anger.',
}
