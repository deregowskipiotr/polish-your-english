import type { DayContent } from '@/domain'

export const day17: DayContent = {
  dayId: 17,
  dayType: 'standard',
  title: 'A Present for Someone Who Has Everything',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'You are choosing a present for a relative who already has everything. Compare three ideas with another family member, reject two and persuade them to choose yours.',
  wordTarget: 110,
  grammarTitle: 'Comparing options to persuade',
  grammarNote: 'Strengthen comparisons with "much", "far" or "nowhere near as ... as". Show a link with "the more ..., the better".',
  tryIt: [
    {
      id: 'd17-try-1',
      prompt: 'Which compares strongly?',
      options: [
        'A day out is more memorable that a mug.',
        'A day out is far more memorable than a mug.',
        'A day out is much most memorable.',
      ],
      correctIndex: 1,
      rationale: '"Far more ... than".',
    },
    {
      id: 'd17-try-2',
      prompt: 'Which invites agreement?',
      options: [
        'You agree now, yes.',
        'My idea wins and that is all.',
        'Do you not think an experience would suit her better?',
      ],
      correctIndex: 2,
      rationale: 'It persuades with a question.',
    },
  ],
  phrases: [
    'not really her thing',
    'nowhere near as',
    'worth it',
    'come up with',
    'the thought that counts',
    'up to you',
  ],
  selfChecks: [
    'Compared at least two ideas.',
    'Gave a reason to reject each weaker one.',
    'Ended by persuading the listener.',
  ],
  testBank: [
    {
      id: 'd17-t1',
      prompt: 'A scarf is nowhere ___ as personal as a photo book.',
      options: [
        'close',
        'nearly to',
        'near',
      ],
      correctIndex: 2,
      rationale: '"Nowhere near as".',
    },
    {
      id: 'd17-t2',
      prompt: 'The simpler the present, the ___.',
      options: [
        'more good',
        'better',
        'best',
      ],
      correctIndex: 1,
      rationale: '"The ..., the ..." pattern.',
    },
    {
      id: 'd17-t3',
      prompt: 'Gadgets are not really her ___.',
      options: [
        'stuff of',
        'thing',
        'object',
      ],
      correctIndex: 1,
      rationale: '"Not my thing".',
    },
    {
      id: 'd17-t4',
      prompt: 'It costs more, but it is worth ___.',
      options: [
        'that of',
        'it',
        'so',
      ],
      correctIndex: 1,
      rationale: '"Worth it".',
    },
    {
      id: 'd17-t5',
      prompt: 'I cannot come ___ with anything better.',
      options: [
        'out',
        'over',
        'up',
      ],
      correctIndex: 2,
      rationale: '"Come up with".',
    },
    {
      id: 'd17-t6',
      prompt: 'It is the thought that ___.',
      options: [
        'calculates',
        'numbers',
        'counts',
      ],
      correctIndex: 2,
      rationale: 'Fixed saying.',
    },
    {
      id: 'd17-t7',
      prompt: 'It is up ___ you.',
      options: [
        'for',
        'to',
        'on',
      ],
      correctIndex: 1,
      rationale: '"Up to you".',
    },
    {
      id: 'd17-t8',
      prompt: 'This one is slightly ___ expensive.',
      options: [
        'much',
        'most',
        'more',
      ],
      correctIndex: 2,
      rationale: 'Small difference.',
    },
    {
      id: 'd17-t9',
      prompt: 'She has twice as many books ___ me.',
      options: [
        'than',
        'like to',
        'as',
      ],
      correctIndex: 2,
      rationale: '"Twice as many ... as".',
    },
    {
      id: 'd17-t10',
      prompt: 'He explained the plan ___.',
      options: [
        'me',
        'to me',
        'for to me',
      ],
      correctIndex: 1,
      rationale: '"Explain something to someone".',
    },
  ],
  recapSummary: 'You compared options and argued for one. Saying why the others fail makes your choice stronger.',
}
