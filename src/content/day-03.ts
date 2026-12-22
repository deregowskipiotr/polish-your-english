import type { DayContent } from '@/domain'

export const day03: DayContent = {
  dayId: 3,
  dayType: 'standard',
  title: 'This Is Not What I Ordered',
  modalityLabel: 'Speaking + Note · ~20 min',
  prompt: 'You are hungry and the restaurant has brought you the wrong dish. It is also cold. Explain the problem to the waiter, say what you want instead and react when they say the kitchen is very busy tonight.',
  wordTarget: 80,
  grammarTitle: 'Complaining politely with too and not enough',
  grammarNote: '"Too" means more than you want ("too salty"). "Enough" follows an adjective ("not warm enough") and goes before a noun ("enough sauce"). Soften a complaint with "I am afraid".',
  tryIt: [
    {
      id: 'd3-try-1',
      prompt: 'Which complaint is polite and clear?',
      options: [
        'You have brought me rubbish.',
        'Maybe it is a little bit something else, but never mind.',
        'I am afraid this is not what I ordered.',
      ],
      correctIndex: 2,
      rationale: '"I am afraid" softens the bad news.',
    },
    {
      id: 'd3-try-2',
      prompt: 'Which word order is correct?',
      options: [
        'It is not enough warm.',
        'It is not warm enough.',
        'It is warm not enough.',
      ],
      correctIndex: 1,
      rationale: '"Enough" comes after an adjective.',
    },
  ],
  phrases: [
    'I am afraid',
    'what I ordered',
    'not warm enough',
    'Could I have',
    'instead',
    'no big deal',
  ],
  selfChecks: [
    'Said exactly what was wrong.',
    'Asked for a specific solution.',
    'Answered the busy kitchen comment politely.',
  ],
  testBank: [
    {
      id: 'd3-t1',
      prompt: 'The soup is ___ salty to eat.',
      options: [
        'enough',
        'too',
        'very much',
      ],
      correctIndex: 1,
      rationale: '"Too ... to" means it is impossible.',
    },
    {
      id: 'd3-t2',
      prompt: 'My chips are not ___.',
      options: [
        'enough hot',
        'too enough',
        'hot enough',
      ],
      correctIndex: 2,
      rationale: 'Adjective before "enough".',
    },
    {
      id: 'd3-t3',
      prompt: 'Could I ___ the chicken instead?',
      options: [
        'take to',
        'become',
        'have',
      ],
      correctIndex: 2,
      rationale: '"Become" means turn into, not receive.',
    },
    {
      id: 'd3-t4',
      prompt: 'I ordered fish, ___ this is beef.',
      options: [
        'despite',
        'but',
        'unless',
      ],
      correctIndex: 1,
      rationale: '"But" shows the contrast.',
    },
    {
      id: 'd3-t5',
      prompt: 'There is not ___ sauce on this.',
      options: [
        'too',
        'enough',
        'so',
      ],
      correctIndex: 1,
      rationale: '"Enough" goes before a noun.',
    },
    {
      id: 'd3-t6',
      prompt: 'Excuse me, I think there has been a ___.',
      options: [
        'mixture',
        'mix-up',
        'mixing',
      ],
      correctIndex: 1,
      rationale: 'A "mix-up" is a mistake caused by confusion.',
    },
    {
      id: 'd3-t7',
      prompt: 'The waiter says sorry. What is a natural reply?',
      options: [
        'No problem you have.',
        'It does not matter nothing.',
        'No worries, these things happen.',
      ],
      correctIndex: 2,
      rationale: 'This is a relaxed, friendly reply.',
    },
    {
      id: 'd3-t8',
      prompt: 'Would you mind ___ it up?',
      options: [
        'to heat',
        'heating',
        'heat',
      ],
      correctIndex: 1,
      rationale: 'Recycled from day 1: mind + -ing.',
    },
    {
      id: 'd3-t9',
      prompt: 'We have been waiting ___ forty minutes.',
      options: [
        'since',
        'during',
        'for',
      ],
      correctIndex: 2,
      rationale: 'Use "for" with a length of time.',
    },
    {
      id: 'd3-t10',
      prompt: 'Which sounds firm but friendly?',
      options: [
        'I will not pay and that is finish.',
        'I possibly might not pay, I do not know.',
        'I would rather not pay for this one, if that is all right.',
      ],
      correctIndex: 2,
      rationale: 'It states a wish and stays polite.',
    },
  ],
  recapSummary: 'You turned a complaint into a request. Naming the problem and the solution gets better results than showing that you are annoyed.',
}
