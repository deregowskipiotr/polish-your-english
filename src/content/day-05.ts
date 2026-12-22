import type { DayContent } from '@/domain'

export const day05: DayContent = {
  dayId: 5,
  dayType: 'standard',
  title: 'Find Me at My Favourite Place',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'Your friend is lost on the way to your favourite place in town. Guide them there step by step, describe how to recognise it and explain why you love it.',
  wordTarget: 80,
  grammarTitle: 'Guiding someone: a, the and places',
  grammarNote: 'Use "a" the first time you mention something ("there is a bakery") and "the" when you both know which one ("turn left at the bakery"). Polish has no articles, so check every singular noun.',
  tryIt: [
    {
      id: 'd5-try-1',
      prompt: 'Which pair of sentences is correct?',
      options: [
        'You will see the fountain some. Sit by a fountain that one.',
        'You will see a fountain. Sit by the fountain.',
        'You will see fountain. Sit by fountain.',
      ],
      correctIndex: 1,
      rationale: 'First mention takes "a", then "the".',
    },
    {
      id: 'd5-try-2',
      prompt: 'Which instruction is natural?',
      options: [
        'Go through side the chemist and do second left.',
        'Pass by to chemist and make left.',
        'Go past the chemist and take the second left.',
      ],
      correctIndex: 2,
      rationale: '"Go past" and "take the second left" are standard.',
    },
  ],
  phrases: [
    'go straight on',
    'you cannot miss it',
    'on your left',
    'just past',
    'opposite',
    'hang on',
  ],
  selfChecks: [
    'Gave the directions in a clear order.',
    'Used a and the correctly at least three times.',
    'Explained why the place matters to you.',
  ],
  testBank: [
    {
      id: 'd5-t1',
      prompt: 'There is ___ small park behind the station.',
      options: [
        'the',
        'a',
        'an',
      ],
      correctIndex: 1,
      rationale: 'First mention of one park.',
    },
    {
      id: 'd5-t2',
      prompt: 'Meet me at ___ entrance to the park we just mentioned.',
      options: [
        'a',
        'the',
        'an',
      ],
      correctIndex: 1,
      rationale: 'We know which entrance.',
    },
    {
      id: 'd5-t3',
      prompt: '___ on, I will send you my location.',
      options: [
        'Hold up it',
        'Wait me',
        'Hang',
      ],
      correctIndex: 2,
      rationale: '"Hang on" means wait a moment.',
    },
    {
      id: 'd5-t4',
      prompt: 'The café is ___ the library, across the street.',
      options: [
        'in front to',
        'against',
        'opposite',
      ],
      correctIndex: 2,
      rationale: '"Opposite" means facing it.',
    },
    {
      id: 'd5-t5',
      prompt: 'Take the first turning ___ your right.',
      options: [
        'at',
        'on',
        'in',
      ],
      correctIndex: 1,
      rationale: 'We say "on your right".',
    },
    {
      id: 'd5-t6',
      prompt: 'It is just ___ the bridge, so keep walking a little.',
      options: [
        'passed',
        'past',
        'pass to',
      ],
      correctIndex: 1,
      rationale: '"Past" is the preposition.',
    },
    {
      id: 'd5-t7',
      prompt: 'It has a bright red door. You cannot ___ it.',
      options: [
        'lose',
        'omit',
        'miss',
      ],
      correctIndex: 2,
      rationale: '"You cannot miss it" means it is obvious.',
    },
    {
      id: 'd5-t8',
      prompt: 'If you reach the church, you have gone too ___.',
      options: [
        'long',
        'far',
        'much',
      ],
      correctIndex: 1,
      rationale: 'Distance takes "far".',
    },
    {
      id: 'd5-t9',
      prompt: 'I have not ___ you for ages, so hurry up.',
      options: [
        'saw',
        'see',
        'seen',
      ],
      correctIndex: 2,
      rationale: 'Recycled from day 2: present perfect.',
    },
    {
      id: 'd5-t10',
      prompt: 'It is ___ best place in town for a quiet coffee.',
      options: [
        'a',
        'one',
        'the',
      ],
      correctIndex: 2,
      rationale: 'Superlatives take "the".',
    },
  ],
  recapSummary: 'You led someone to a place using clear steps and landmarks. Small words such as "a", "the" and "past" made the route easy to follow.',
}
