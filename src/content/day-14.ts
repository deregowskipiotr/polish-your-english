import type { DayContent } from '@/domain'

export const day14: DayContent = {
  dayId: 14,
  dayType: 'review',
  title: 'The Holiday Disaster',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt: 'Your holiday went badly: a delayed journey, a room unlike the photos and a broken item you bought there. Tell the story, explain what you have done about it and say what you would do differently.',
  wordTarget: 95,
  grammarTitle: 'Putting it together: stories, complaints and what if',
  grammarNote: 'Move between time frames: past forms for the story, present perfect for what you have done since, and "would" for imagining a different choice.',
  tryIt: [
    {
      id: 'd14-try-1',
      prompt: 'Which links the story to now?',
      options: [
        'I already write to the hotel yesterday.',
        'I am already wrote to the hotel.',
        'I have already written to the hotel.',
      ],
      correctIndex: 2,
      rationale: 'A past action with a present result.',
    },
    {
      id: 'd14-try-2',
      prompt: 'Which imagines a different choice?',
      options: [
        'If I will book again, I would read reviews.',
        'If I booked again, I would read the reviews.',
        'If I booked again, I will have read.',
      ],
      correctIndex: 1,
      rationale: 'Second conditional.',
    },
  ],
  phrases: [
    'turned out',
    'fell apart',
    'out of nowhere',
    'cut down on',
    'used to',
    'I would probably',
  ],
  selfChecks: [
    'Told the events in a clear order.',
    'Reused three expressions from days 8 to 13.',
    'Said what you would change next time.',
  ],
  testBank: [
    {
      id: 'd14-t1',
      prompt: 'While we ___ for the plane, it started to snow.',
      options: [
        'waited by',
        'were waiting',
        'are waiting',
      ],
      correctIndex: 1,
      rationale: 'Background action.',
    },
    {
      id: 'd14-t2',
      prompt: 'The room turned ___ to be tiny.',
      options: [
        'up',
        'out',
        'off',
      ],
      correctIndex: 1,
      rationale: '"Turn out".',
    },
    {
      id: 'd14-t3',
      prompt: 'We were not told that the flight ___ been cancelled.',
      options: [
        'has',
        'was',
        'had',
      ],
      correctIndex: 2,
      rationale: 'Earlier than another past event.',
    },
    {
      id: 'd14-t4',
      prompt: 'The bag I bought fell ___.',
      options: [
        'away',
        'apart',
        'aside',
      ],
      correctIndex: 1,
      rationale: 'Recycled from day 9.',
    },
    {
      id: 'd14-t5',
      prompt: 'We asked for our money ___.',
      options: [
        'again',
        'over',
        'back',
      ],
      correctIndex: 2,
      rationale: 'Refund.',
    },
    {
      id: 'd14-t6',
      prompt: 'I have been waiting for a reply ___ Monday.',
      options: [
        'for',
        'from',
        'since',
      ],
      correctIndex: 2,
      rationale: 'Starting point.',
    },
    {
      id: 'd14-t7',
      prompt: 'The town is not as quiet as it used ___.',
      options: [
        'being',
        'to be',
        'be',
      ],
      correctIndex: 1,
      rationale: 'Elliptical "used to be".',
    },
    {
      id: 'd14-t8',
      prompt: 'If the hotel ___ honest, I would book it again.',
      options: [
        'would be',
        'were',
        'will be',
      ],
      correctIndex: 1,
      rationale: 'Unreal condition.',
    },
    {
      id: 'd14-t9',
      prompt: 'We had to have the car ___.',
      options: [
        'repair',
        'repairing',
        'repaired',
      ],
      correctIndex: 2,
      rationale: 'Have something done.',
    },
    {
      id: 'd14-t10',
      prompt: 'In the ___, we still had some fun.',
      options: [
        'finish',
        'final',
        'end',
      ],
      correctIndex: 2,
      rationale: 'Story ending.',
    },
  ],
  recapSummary: 'You told a full story, complained with facts and looked ahead. These are the tools of real travel conversations.',
}
