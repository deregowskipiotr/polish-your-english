import type { DayContent } from '@/domain'

export const day13: DayContent = {
  dayId: 13,
  dayType: 'standard',
  title: 'Swap Lives for a Day',
  modalityLabel: 'Speaking + Story · ~20 min',
  prompt: 'You can swap lives with anyone for one day. Who do you choose, what would you do first and what would you miss about your own life? Explain your choice.',
  wordTarget: 95,
  grammarTitle: 'Imagining other lives with the second conditional',
  grammarNote: 'To imagine an unreal situation use "If + past, would + verb": "If I had a free day, I would sleep". The past form does not mean past time.',
  tryIt: [
    {
      id: 'd13-try-1',
      prompt: 'Which imagines an unreal situation?',
      options: [
        'If I will be a pilot, I would fly to Japan.',
        'If I were a pilot, I would fly to Japan.',
        'If I am pilot, I would flew.',
      ],
      correctIndex: 1,
      rationale: 'Unreal present: past, then would.',
    },
    {
      id: 'd13-try-2',
      prompt: 'Which opener shows you are thinking aloud?',
      options: [
        'I select the option of chef.',
        'Chef is my final data.',
        'Let me think. I would probably choose a chef.',
      ],
      correctIndex: 2,
      rationale: 'It buys time naturally.',
    },
  ],
  phrases: [
    'to be honest',
    'give it a go',
    'I would probably',
    'no way',
    'in your shoes',
    'make the most of',
  ],
  selfChecks: [
    'Named who and why.',
    'Used at least two would sentences.',
    'Said one thing you would miss.',
  ],
  testBank: [
    {
      id: 'd13-t1',
      prompt: 'If I ___ famous, I would hate the cameras.',
      options: [
        'will be',
        'would be',
        'were',
      ],
      correctIndex: 2,
      rationale: '"Were" is used in unreal conditions.',
    },
    {
      id: 'd13-t2',
      prompt: 'What ___ you do if you had a free year?',
      options: [
        'will',
        'do',
        'would',
      ],
      correctIndex: 2,
      rationale: 'Unreal question.',
    },
    {
      id: 'd13-t3',
      prompt: 'I have never tried surfing, but I would give it a ___.',
      options: [
        'try to',
        'go',
        'shot at of',
      ],
      correctIndex: 1,
      rationale: '"Give it a go" means try.',
    },
    {
      id: 'd13-t4',
      prompt: 'If I were in your ___, I would say yes.',
      options: [
        'boots of',
        'place of',
        'shoes',
      ],
      correctIndex: 2,
      rationale: '"In your shoes" means in your situation.',
    },
    {
      id: 'd13-t5',
      prompt: 'I would make the most ___ the day.',
      options: [
        'from',
        'out',
        'of',
      ],
      correctIndex: 2,
      rationale: '"Make the most of".',
    },
    {
      id: 'd13-t6',
      prompt: 'To be ___, I would not like to be rich and busy.',
      options: [
        'true',
        'honest',
        'frank of',
      ],
      correctIndex: 1,
      rationale: '"To be honest" is very common.',
    },
    {
      id: 'd13-t7',
      prompt: 'If I ___ more money, I would travel.',
      options: [
        'would have',
        'have had',
        'had',
      ],
      correctIndex: 2,
      rationale: 'No "would" in the if-part.',
    },
    {
      id: 'd13-t8',
      prompt: 'I would miss ___ my own bed.',
      options: [
        'to sleep in',
        'sleeping in',
        'sleep at',
      ],
      correctIndex: 1,
      rationale: 'Miss + -ing.',
    },
    {
      id: 'd13-t9',
      prompt: 'It depends ___ the weather.',
      options: [
        'of',
        'on',
        'from',
      ],
      correctIndex: 1,
      rationale: '"Depend on".',
    },
    {
      id: 'd13-t10',
      prompt: 'Which reply shows strong refusal?',
      options: [
        'No road for this.',
        'No way, not in a million years.',
        'Not any way of me.',
      ],
      correctIndex: 1,
      rationale: 'Natural, informal refusal.',
    },
  ],
  recapSummary: 'You explored a life that is not yours and defended your choice. The past form let you talk about an imaginary present.',
}
