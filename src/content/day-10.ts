import type { DayContent } from '@/domain'

export const day10: DayContent = {
  dayId: 10,
  dayType: 'standard',
  title: 'Why Can\'t You Sleep?',
  modalityLabel: 'Speaking + Note · ~20 min',
  prompt: 'You have slept badly for weeks. A doctor asks how long it has been, what your evenings look like and what might be causing it. Answer honestly or invent the details.',
  wordTarget: 95,
  grammarTitle: 'Explaining something that has been going on',
  grammarNote: 'Use the present perfect continuous for an activity that started earlier and continues ("I have been waking up at three"). Use "for" with a period and "since" with a starting point.',
  tryIt: [
    {
      id: 'd10-try-1',
      prompt: 'Which sentence describes a continuing problem?',
      options: [
        'I sleep badly since a month.',
        'I am sleeping badly since one month.',
        'I have been sleeping badly for a month.',
      ],
      correctIndex: 2,
      rationale: 'Present perfect continuous with "for".',
    },
    {
      id: 'd10-try-2',
      prompt: 'Which answer gives a doctor useful detail?',
      options: [
        'Sleep is bad, very bad.',
        'I drop off quickly, but I keep waking up.',
        'My night is not a success.',
      ],
      correctIndex: 1,
      rationale: 'It says exactly what happens.',
    },
  ],
  phrases: [
    'drop off',
    'wide awake',
    'keep waking up',
    'on my mind',
    'cut down on',
    'run down',
  ],
  selfChecks: [
    'Said how long the problem has lasted.',
    'Described an evening routine.',
    'Suggested one possible cause or change.',
  ],
  testBank: [
    {
      id: 'd10-t1',
      prompt: 'I have had this problem ___ March.',
      options: [
        'for',
        'from',
        'since',
      ],
      correctIndex: 2,
      rationale: 'A starting point takes "since".',
    },
    {
      id: 'd10-t2',
      prompt: 'I have been feeling tired ___ three weeks.',
      options: [
        'since',
        'during of',
        'for',
      ],
      correctIndex: 2,
      rationale: 'A period takes "for".',
    },
    {
      id: 'd10-t3',
      prompt: 'I cannot drop ___ until two.',
      options: [
        'down',
        'off',
        'out',
      ],
      correctIndex: 1,
      rationale: '"Drop off" means fall asleep.',
    },
    {
      id: 'd10-t4',
      prompt: 'I lie there wide ___.',
      options: [
        'awoken',
        'awake',
        'woken',
      ],
      correctIndex: 1,
      rationale: '"Wide awake" is the collocation.',
    },
    {
      id: 'd10-t5',
      prompt: 'I keep ___ up in the night.',
      options: [
        'to wake',
        'wake',
        'waking',
      ],
      correctIndex: 2,
      rationale: 'Keep + -ing.',
    },
    {
      id: 'd10-t6',
      prompt: 'I should cut ___ on coffee.',
      options: [
        'off',
        'down',
        'out on',
      ],
      correctIndex: 1,
      rationale: '"Cut down on" means reduce.',
    },
    {
      id: 'd10-t7',
      prompt: 'Work has been ___ my mind lately.',
      options: [
        'in',
        'on',
        'at',
      ],
      correctIndex: 1,
      rationale: '"On my mind" means worrying me.',
    },
    {
      id: 'd10-t8',
      prompt: 'I have been feeling run ___.',
      options: [
        'out',
        'down',
        'off',
      ],
      correctIndex: 1,
      rationale: '"Run down" means tired and weak.',
    },
    {
      id: 'd10-t9',
      prompt: 'How long ___ this been happening?',
      options: [
        'is',
        'does',
        'has',
      ],
      correctIndex: 2,
      rationale: 'Present perfect continuous question.',
    },
    {
      id: 'd10-t10',
      prompt: 'The doctor gave me some good ___.',
      options: [
        'advices',
        'an advice',
        'advice',
      ],
      correctIndex: 2,
      rationale: '"Advice" is uncountable.',
    },
  ],
  recapSummary: 'You explained a problem with its history and pattern. "For" and "since" helped your listener understand how long it has lasted.',
}
