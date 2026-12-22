import type { DayContent } from '@/domain'

export const day16: DayContent = {
  dayId: 16,
  dayType: 'standard',
  title: 'A Week Without Your Phone',
  modalityLabel: 'Speaking + Note · ~20 min',
  prompt: 'A friend challenges you to live a week without your phone. Say whether you accept, on what conditions, what would go wrong and what you might gain. Answer their doubt: you would not last a day.',
  wordTarget: 110,
  grammarTitle: 'Setting conditions with unless, as long as and provided',
  grammarNote: '"Unless" means "if not". "As long as" and "provided" set a condition for agreeing. After them use the present for the future: "I will do it as long as you do it too".',
  tryIt: [
    {
      id: 'd16-try-1',
      prompt: 'Which sets a condition?',
      options: [
        'I will try it as long as you will do it.',
        'I will try it as long as you do it too.',
        'I try it unless you do it for agree.',
      ],
      correctIndex: 1,
      rationale: 'Present tense after the condition.',
    },
    {
      id: 'd16-try-2',
      prompt: 'Which answers a doubt confidently?',
      options: [
        'You doubt, I do not.',
        'I am not lasting.',
        'Just watch me. I coped fine before smartphones.',
      ],
      correctIndex: 2,
      rationale: 'It is natural and playful.',
    },
  ],
  phrases: [
    'as long as',
    'unless',
    'be glued to',
    'go cold turkey',
    'cope without',
    'fair point',
  ],
  selfChecks: [
    'Accepted or refused with a condition.',
    'Named a risk and a benefit.',
    'Answered the doubt directly.',
  ],
  testBank: [
    {
      id: 'd16-t1',
      prompt: 'I will not manage ___ I have a paper map.',
      options: [
        'as long',
        'except if not',
        'unless',
      ],
      correctIndex: 2,
      rationale: '"Unless" means "if not".',
    },
    {
      id: 'd16-t2',
      prompt: 'You can call me ___ long as it is urgent.',
      options: [
        'so much',
        'as',
        'too',
      ],
      correctIndex: 1,
      rationale: '"As long as".',
    },
    {
      id: 'd16-t3',
      prompt: 'I will do it provided that my family ___ how to reach me.',
      options: [
        'will know',
        'would know it',
        'knows',
      ],
      correctIndex: 2,
      rationale: 'Present after "provided".',
    },
    {
      id: 'd16-t4',
      prompt: 'I am always glued ___ my screen.',
      options: [
        'at',
        'to',
        'on',
      ],
      correctIndex: 1,
      rationale: '"Glued to".',
    },
    {
      id: 'd16-t5',
      prompt: 'He decided to go cold ___.',
      options: [
        'chicken',
        'fish',
        'turkey',
      ],
      correctIndex: 2,
      rationale: 'Stop something suddenly.',
    },
    {
      id: 'd16-t6',
      prompt: 'Could you cope ___ social media?',
      options: [
        'out of',
        'without',
        'missing',
      ],
      correctIndex: 1,
      rationale: '"Cope without".',
    },
    {
      id: 'd16-t7',
      prompt: 'You have a fair ___ there.',
      options: [
        'opinion of',
        'point',
        'mark',
      ],
      correctIndex: 1,
      rationale: '"A fair point" accepts an argument.',
    },
    {
      id: 'd16-t8',
      prompt: 'If I get bored, I ___ a book.',
      options: [
        'read will',
        'will read',
        'am read',
      ],
      correctIndex: 1,
      rationale: 'Real future condition.',
    },
    {
      id: 'd16-t9',
      prompt: 'If I ___ you, I would start with one day.',
      options: [
        'am',
        'will be',
        'were',
      ],
      correctIndex: 2,
      rationale: 'Advice.',
    },
    {
      id: 'd16-t10',
      prompt: 'I am looking forward to ___ more.',
      options: [
        'sleep',
        'have slept',
        'sleeping',
      ],
      correctIndex: 2,
      rationale: '"Look forward to" + -ing.',
    },
  ],
  recapSummary: 'You did not just say yes or no. You set terms, weighed risks and replied to a challenge.',
}
