import type { DayContent } from '@/domain'

export const day27: DayContent = {
  dayId: 27,
  dayType: 'standard',
  title: 'A Rumour About You Gets Out of Hand',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'People are saying you are secretly moving abroad. It is only partly true. Explain what is true, what has been twisted and how you think it started, without accusing anyone you cannot prove is guilty.',
  wordTarget: 150,
  grammarTitle: 'Talking about unconfirmed claims',
  grammarNote: '"Apparently" and "I am said to be..." show that information is second-hand. Reporting verbs add attitude: claim suggests doubt, admit accepts, deny rejects.',
  tryIt: [
    {
      id: 'd27-try-1',
      prompt: 'Which shows doubt about the source?',
      options: [
        'I am leaving in June, it is said by me.',
        'Apparently, I am supposed to be leaving in June.',
        'They say that me leave.',
      ],
      correctIndex: 1,
      rationale: '"Apparently" and "supposed to" mark hearsay.',
    },
    {
      id: 'd27-try-2',
      prompt: 'Which corrects calmly?',
      options: [
        'All of you are liars.',
        'The information is false totally of.',
        'There is some truth in it, but it has been blown out of proportion.',
      ],
      correctIndex: 2,
      rationale: 'Precise and calm.',
    },
  ],
  phrases: [
    'apparently',
    'word got around',
    'blown out of proportion',
    'set the record straight',
    'jump to conclusions',
    'for what it is worth',
  ],
  selfChecks: [
    'Separated truth from rumour.',
    'Avoided accusing anyone without proof.',
    'Said what you want people to do now.',
  ],
  testBank: [
    {
      id: 'd27-t1',
      prompt: 'He is said ___ a fortune.',
      options: [
        'that he has',
        'having of',
        'to have',
      ],
      correctIndex: 2,
      rationale: '"Is said to".',
    },
    {
      id: 'd27-t2',
      prompt: 'She ___ taking any part in it.',
      options: [
        'refused',
        'rejected to',
        'denied',
      ],
      correctIndex: 2,
      rationale: 'Deny + -ing.',
    },
    {
      id: 'd27-t3',
      prompt: 'He admitted ___ the story to one friend.',
      options: [
        'to tell',
        'telling',
        'tell',
      ],
      correctIndex: 1,
      rationale: 'Admit + -ing.',
    },
    {
      id: 'd27-t4',
      prompt: 'Let me set the record ___.',
      options: [
        'right of',
        'clear up',
        'straight',
      ],
      correctIndex: 2,
      rationale: 'Give the true version.',
    },
    {
      id: 'd27-t5',
      prompt: 'It was blown out of ___.',
      options: [
        'size',
        'proportion',
        'measure',
      ],
      correctIndex: 1,
      rationale: 'Exaggerated.',
    },
    {
      id: 'd27-t6',
      prompt: 'Word got ___ very quickly.',
      options: [
        'along to',
        'over',
        'around',
      ],
      correctIndex: 2,
      rationale: 'News spread.',
    },
    {
      id: 'd27-t7',
      prompt: 'Please do not jump to ___.',
      options: [
        'results',
        'conclusions',
        'endings',
      ],
      correctIndex: 1,
      rationale: 'Decide too fast.',
    },
    {
      id: 'd27-t8',
      prompt: 'She claims ___ seen the tickets.',
      options: [
        'that have',
        'to have',
        'having',
      ],
      correctIndex: 1,
      rationale: 'Claim + to have.',
    },
    {
      id: 'd27-t9',
      prompt: 'It is ___ that the flat is already sold.',
      options: [
        'rumouring',
        'rumour',
        'rumoured',
      ],
      correctIndex: 2,
      rationale: 'Passive reporting.',
    },
    {
      id: 'd27-t10',
      prompt: 'The rumour is thought ___ started at the office party.',
      options: [
        'having',
        'to be',
        'to have',
      ],
      correctIndex: 2,
      rationale: 'Passive reporting with past reference uses "is thought to have + past participle".',
    },
  ],
  recapSummary: 'You corrected a story carefully. Saying what you know, what you heard and what you deny protects everyone.',
}
