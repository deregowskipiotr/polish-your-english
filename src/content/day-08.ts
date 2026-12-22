import type { DayContent } from '@/domain'

export const day08: DayContent = {
  dayId: 8,
  dayType: 'standard',
  title: 'Something Strange Happened on the Bus',
  modalityLabel: 'Speaking + Story · ~20 min',
  prompt: 'On your way home a stranger did something surprising on the bus. Tell the story: what you were doing, what happened, how people reacted and why you still think about it.',
  wordTarget: 95,
  grammarTitle: 'Telling a story: background and events',
  grammarNote: 'Use the past continuous for the scene ("I was looking out of the window"), the past simple for events ("a man stood up") and the past perfect for what happened earlier ("he had left his bag").',
  tryIt: [
    {
      id: 'd8-try-1',
      prompt: 'Which sentence sets the scene?',
      options: [
        'I sat at the back when a man was start singing.',
        'I have sat at the back when a man sang.',
        'I was sitting at the back when a man started singing.',
      ],
      correctIndex: 2,
      rationale: 'Continuous for background, simple for the event.',
    },
    {
      id: 'd8-try-2',
      prompt: 'Which phrase keeps a listener interested?',
      options: [
        'Now I will provide further information.',
        'You will never guess what happened next.',
        'The following event then occurred.',
      ],
      correctIndex: 1,
      rationale: 'It is how people really tell stories.',
    },
  ],
  phrases: [
    'out of nowhere',
    'all of a sudden',
    'turned out',
    'burst out laughing',
    'you will never guess',
    'in the end',
  ],
  selfChecks: [
    'Set the scene before the main event.',
    'Used the past continuous and the past simple.',
    'Said how the story ended and why it matters.',
  ],
  testBank: [
    {
      id: 'd8-t1',
      prompt: 'I ___ music when the driver suddenly braked.',
      options: [
        'listened to',
        'have listened',
        'was listening to',
      ],
      correctIndex: 2,
      rationale: 'An activity in progress.',
    },
    {
      id: 'd8-t2',
      prompt: 'A dog appeared out of ___.',
      options: [
        'anywhere',
        'nothing',
        'nowhere',
      ],
      correctIndex: 2,
      rationale: '"Out of nowhere" means unexpectedly.',
    },
    {
      id: 'd8-t3',
      prompt: 'It ___ out that he was a street performer.',
      options: [
        'came',
        'turned',
        'found',
      ],
      correctIndex: 1,
      rationale: '"It turned out" reveals the truth.',
    },
    {
      id: 'd8-t4',
      prompt: 'Everyone burst out ___.',
      options: [
        'to laugh',
        'laughing',
        'laugh',
      ],
      correctIndex: 1,
      rationale: 'Burst out + -ing.',
    },
    {
      id: 'd8-t5',
      prompt: 'When I got on, the bus ___ already left the station.',
      options: [
        'has',
        'had',
        'was',
      ],
      correctIndex: 1,
      rationale: 'An earlier past action.',
    },
    {
      id: 'd8-t6',
      prompt: 'All of a ___, the lights went off.',
      options: [
        'suddenly',
        'surprise',
        'sudden',
      ],
      correctIndex: 2,
      rationale: 'Fixed phrase.',
    },
    {
      id: 'd8-t7',
      prompt: 'While we ___, an old lady started to clap.',
      options: [
        'waited for it',
        'were waiting',
        'are waiting',
      ],
      correctIndex: 1,
      rationale: '"While" often takes the continuous.',
    },
    {
      id: 'd8-t8',
      prompt: 'In the ___, nobody complained.',
      options: [
        'finish',
        'end',
        'final',
      ],
      correctIndex: 1,
      rationale: '"In the end" means finally.',
    },
    {
      id: 'd8-t9',
      prompt: 'I could not help ___.',
      options: [
        'to smile',
        'smile',
        'smiling',
      ],
      correctIndex: 2,
      rationale: 'Could not help + -ing.',
    },
    {
      id: 'd8-t10',
      prompt: 'He got ___ the bus at the next stop.',
      options: [
        'out',
        'down',
        'off',
      ],
      correctIndex: 2,
      rationale: 'You get off a bus.',
    },
  ],
  recapSummary: 'A good story has a scene, a surprise and an ending. You guided your listener through all three.',
}
