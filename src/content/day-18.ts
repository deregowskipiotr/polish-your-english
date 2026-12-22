import type { DayContent } from '@/domain'

export const day18: DayContent = {
  dayId: 18,
  dayType: 'standard',
  title: 'Who Ate the Birthday Cake?',
  modalityLabel: 'Speaking + Note · ~20 min',
  prompt: 'The birthday cake has lost a huge slice before the party. There are three suspects: your brother, your flatmate and the dog. Weigh the clues, say who did it and admit what you cannot be sure about.',
  wordTarget: 110,
  grammarTitle: 'Drawing conclusions from clues',
  grammarNote: '"Must have" means almost certain, "might have" possible and "cannot have" impossible. Follow them with a past participle: "He must have done it".',
  tryIt: [
    {
      id: 'd18-try-1',
      prompt: 'Which shows near certainty?',
      options: [
        'He must did it.',
        'He must to have done it.',
        'He must have done it. There is icing on his chin.',
      ],
      correctIndex: 2,
      rationale: 'Must have + participle.',
    },
    {
      id: 'd18-try-2',
      prompt: 'Which leaves room for doubt?',
      options: [
        'She did it, maybe not, yes.',
        'She might have, but I would not swear to it.',
        'She is might have.',
      ],
      correctIndex: 1,
      rationale: 'It is natural and honest.',
    },
  ],
  phrases: [
    'must have',
    'cannot have',
    'my money is on',
    'a dead giveaway',
    'I would not swear',
    'own up',
  ],
  selfChecks: [
    'Used at least two clues.',
    'Ruled one suspect out.',
    'Said how sure you are.',
  ],
  testBank: [
    {
      id: 'd18-t1',
      prompt: 'The door was locked, so the dog ___ got in.',
      options: [
        'must have',
        'cannot have',
        'should have',
      ],
      correctIndex: 1,
      rationale: 'Logical impossibility.',
    },
    {
      id: 'd18-t2',
      prompt: 'There are crumbs on his shirt. He must have ___ it.',
      options: [
        'ate',
        'eat',
        'eaten',
      ],
      correctIndex: 2,
      rationale: 'Past participle.',
    },
    {
      id: 'd18-t3',
      prompt: 'My money is ___ the flatmate.',
      options: [
        'at',
        'on',
        'for',
      ],
      correctIndex: 1,
      rationale: '"My money is on" means I suspect.',
    },
    {
      id: 'd18-t4',
      prompt: 'That guilty face is a dead ___.',
      options: [
        'giving',
        'giveaway',
        'given',
      ],
      correctIndex: 1,
      rationale: 'Something that reveals the truth.',
    },
    {
      id: 'd18-t5',
      prompt: 'Nobody will own ___.',
      options: [
        'out',
        'up',
        'over',
      ],
      correctIndex: 1,
      rationale: '"Own up" means confess.',
    },
    {
      id: 'd18-t6',
      prompt: 'I would not ___ to it, but I think he was here.',
      options: [
        'promise it',
        'vow of',
        'swear',
      ],
      correctIndex: 2,
      rationale: '"I would not swear to it".',
    },
    {
      id: 'd18-t7',
      prompt: 'She ___ have eaten it. She was at work all day.',
      options: [
        'must',
        'should',
        'cannot',
      ],
      correctIndex: 2,
      rationale: 'Impossible.',
    },
    {
      id: 'd18-t8',
      prompt: 'It is hard to say. Anyone ___ have done it.',
      options: [
        'must',
        'cannot',
        'could',
      ],
      correctIndex: 2,
      rationale: 'Open possibility.',
    },
    {
      id: 'd18-t9',
      prompt: 'He denied ___ it.',
      options: [
        'to eat',
        'eat',
        'eating',
      ],
      correctIndex: 2,
      rationale: 'Deny + -ing.',
    },
    {
      id: 'd18-t10',
      prompt: 'He must be ___. Look at him, he is turning red.',
      options: [
        'lie',
        'lying',
        'lied',
      ],
      correctIndex: 1,
      rationale: 'Deduction about now.',
    },
  ],
  recapSummary: 'You reasoned from evidence and showed how certain you were. That helps whenever facts are incomplete.',
}
