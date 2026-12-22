import type { DayContent } from '@/domain'

export const day12: DayContent = {
  dayId: 12,
  dayType: 'standard',
  title: 'The Street I Grew Up On',
  modalityLabel: 'Speaking + Letter · ~20 min',
  prompt: 'You walk down the street where you spent your childhood. Describe what it used to be like, what has changed and how you feel about it. Compare one memory with today.',
  wordTarget: 95,
  grammarTitle: 'Comparing then and now with used to and would',
  grammarNote: '"Used to" describes past habits and states ("There used to be a shop"). "Would" works for repeated actions only ("We would play until dark"), not for states.',
  tryIt: [
    {
      id: 'd12-try-1',
      prompt: 'Which describes a past state?',
      options: [
        'I would have a red bike every day as a state.',
        'I used to have a red bike.',
        'I was used to have a red bike.',
      ],
      correctIndex: 1,
      rationale: 'States take "used to".',
    },
    {
      id: 'd12-try-2',
      prompt: 'Which compares then and now well?',
      options: [
        'Before was quiet, now is cars.',
        'It was used quiet and now cars.',
        'It used to be quiet, but now it is packed with cars.',
      ],
      correctIndex: 2,
      rationale: 'Clear contrast in a full sentence.',
    },
  ],
  phrases: [
    'grew up',
    'used to be',
    'not what it was',
    'brings back memories',
    'these days',
    'hang out',
  ],
  selfChecks: [
    'Described one habit and one state from the past.',
    'Compared then with now.',
    'Said how the change makes you feel.',
  ],
  testBank: [
    {
      id: 'd12-t1',
      prompt: 'I ___ up in a small town.',
      options: [
        'grown',
        'raised',
        'grew',
      ],
      correctIndex: 2,
      rationale: '"Grow up" is the phrasal verb.',
    },
    {
      id: 'd12-t2',
      prompt: 'There used to ___ a cinema here.',
      options: [
        'being',
        'was',
        'be',
      ],
      correctIndex: 2,
      rationale: '"Used to" + base verb.',
    },
    {
      id: 'd12-t3',
      prompt: 'Every summer we ___ swim in the lake.',
      options: [
        'were',
        'had',
        'would',
      ],
      correctIndex: 2,
      rationale: 'Repeated past action.',
    },
    {
      id: 'd12-t4',
      prompt: 'Did you ___ to walk to school?',
      options: [
        'used',
        'use',
        'using',
      ],
      correctIndex: 1,
      rationale: 'After "did" write "use".',
    },
    {
      id: 'd12-t5',
      prompt: 'That smell brings back ___.',
      options: [
        'remembers',
        'memories',
        'souvenirs',
      ],
      correctIndex: 1,
      rationale: 'A "souvenir" is an object you buy.',
    },
    {
      id: 'd12-t6',
      prompt: 'We used to hang ___ by the shop.',
      options: [
        'up',
        'out',
        'off',
      ],
      correctIndex: 1,
      rationale: '"Hang out" means spend time.',
    },
    {
      id: 'd12-t7',
      prompt: 'The place is not what it ___.',
      options: [
        'were being',
        'was',
        'has',
      ],
      correctIndex: 1,
      rationale: '"Not what it was" means worse or different.',
    },
    {
      id: 'd12-t8',
      prompt: '___ days, children stay indoors more.',
      options: [
        'This',
        'Those the',
        'These',
      ],
      correctIndex: 2,
      rationale: '"These days" means now.',
    },
    {
      id: 'd12-t9',
      prompt: 'I am used to ___ in a city now.',
      options: [
        'live',
        'lived',
        'living',
      ],
      correctIndex: 2,
      rationale: '"Be used to" + -ing means accustomed.',
    },
    {
      id: 'd12-t10',
      prompt: 'I remember ___ my grandma every Sunday.',
      options: [
        'to visit',
        'visiting',
        'visit',
      ],
      correctIndex: 1,
      rationale: 'Remember + -ing looks back.',
    },
  ],
  recapSummary: 'You built a picture of the past and set it against the present. "Used to" made the change clear.',
}
