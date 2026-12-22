import type { DayContent } from '@/domain'

export const day15: DayContent = {
  dayId: 15,
  dayType: 'standard',
  title: 'The Message That Got Complicated',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'Your aunt asked you to tell your family that she might not come to dinner, but she was vague and sounded upset. Pass on what she said, what you think she meant and what the family should do.',
  wordTarget: 110,
  grammarTitle: 'Passing on what someone said',
  grammarNote: 'Move tenses back when you report past speech ("She said she was tired"). Use "tell someone" and "say something": "She told me", "She said to me". Add "I got the impression" for your own reading.',
  tryIt: [
    {
      id: 'd15-try-1',
      prompt: 'Which report is correct?',
      options: [
        'She said me she can not to promise.',
        'She told that she could not promise to me.',
        'She told me she could not promise anything.',
      ],
      correctIndex: 2,
      rationale: '"Tell" needs a person.',
    },
    {
      id: 'd15-try-2',
      prompt: 'Which separates fact from interpretation?',
      options: [
        'She is upset, that is a fact I invented.',
        'She said she was busy, but I got the impression she was upset.',
        'She said busy and upset is same.',
      ],
      correctIndex: 1,
      rationale: 'It marks what is your own guess.',
    },
  ],
  phrases: [
    'mentioned that',
    'I got the impression',
    'sounded a bit off',
    'get back to',
    'fill you in',
    'read between the lines',
  ],
  selfChecks: [
    'Reported what was said.',
    'Marked clearly what you only guessed.',
    'Proposed what to do next.',
  ],
  testBank: [
    {
      id: 'd15-t1',
      prompt: 'She ___ me that she was not sure.',
      options: [
        'said',
        'spoke',
        'told',
      ],
      correctIndex: 2,
      rationale: '"Tell" + person.',
    },
    {
      id: 'd15-t2',
      prompt: 'He ___ that he might be late.',
      options: [
        'told',
        'said',
        'told to',
      ],
      correctIndex: 1,
      rationale: '"Say" needs no person.',
    },
    {
      id: 'd15-t3',
      prompt: 'She asked me ___ we had eaten.',
      options: [
        'that',
        'whether',
        'what that',
      ],
      correctIndex: 1,
      rationale: 'Reported yes/no question.',
    },
    {
      id: 'd15-t4',
      prompt: 'He asked what time dinner ___.',
      options: [
        'was it',
        'was',
        'did it be',
      ],
      correctIndex: 1,
      rationale: 'No question word order.',
    },
    {
      id: 'd15-t5',
      prompt: 'I got the ___ she was annoyed.',
      options: [
        'image',
        'feeling of',
        'impression',
      ],
      correctIndex: 2,
      rationale: '"I got the impression".',
    },
    {
      id: 'd15-t6',
      prompt: 'Let me fill you ___.',
      options: [
        'up to',
        'on at',
        'in',
      ],
      correctIndex: 2,
      rationale: '"Fill someone in" means inform.',
    },
    {
      id: 'd15-t7',
      prompt: 'I will get back ___ you tonight.',
      options: [
        'with at',
        'to',
        'for',
      ],
      correctIndex: 1,
      rationale: '"Get back to someone".',
    },
    {
      id: 'd15-t8',
      prompt: 'She sounded a bit ___ on the phone.',
      options: [
        'out',
        'away',
        'off',
      ],
      correctIndex: 2,
      rationale: '"Sounded off" means not normal.',
    },
    {
      id: 'd15-t9',
      prompt: 'You have to read between the ___.',
      options: [
        'words',
        'rows',
        'lines',
      ],
      correctIndex: 2,
      rationale: 'Fixed idiom.',
    },
    {
      id: 'd15-t10',
      prompt: 'She suggested ___ without her.',
      options: [
        'to start',
        'starting',
        'us to start',
      ],
      correctIndex: 1,
      rationale: '"Suggest" + -ing.',
    },
  ],
  recapSummary: 'You passed on a message and were honest about what you did not know. That is the key to handling unclear news.',
}
