import type { DayContent } from '@/domain'

export const day26: DayContent = {
  dayId: 26,
  dayType: 'standard',
  title: 'The Story Your Friends Ask You to Tell',
  modalityLabel: 'Speaking + Story · ~20 min',
  prompt: 'Tell your funniest or most embarrassing story, real or invented. Build suspense, deliver the twist and handle an interruption from a friend who says that is not how it happened.',
  wordTarget: 130,
  grammarTitle: 'Adding drama with inversion',
  grammarNote: 'For effect, start with "No sooner had I... than" or "Never had I..." and put the helper verb before the subject. Use it once. Too much sounds theatrical.',
  tryIt: [
    {
      id: 'd26-try-1',
      prompt: 'Which is correct?',
      options: [
        'No sooner I had sat down when the chair broke.',
        'No sooner had I sat down that the chair broke.',
        'No sooner had I sat down than the chair broke.',
      ],
      correctIndex: 2,
      rationale: 'Inversion + "than".',
    },
    {
      id: 'd26-try-2',
      prompt: 'Which handles an interruption well?',
      options: [
        'Silence, I am talking.',
        'Hang on, let me finish. That is the best bit.',
        'Your input is rejected.',
      ],
      correctIndex: 1,
      rationale: 'Friendly and firm.',
    },
  ],
  phrases: [
    'long story short',
    'the best bit',
    'to make matters worse',
    'I kid you not',
    'where was I',
    'never had I',
  ],
  selfChecks: [
    'Built up before the twist.',
    'Used one dramatic sentence.',
    'Dealt with the interruption and returned to the story.',
  ],
  testBank: [
    {
      id: 'd26-t1',
      prompt: 'Never ___ I felt so silly.',
      options: [
        'I had',
        'had',
        'was',
      ],
      correctIndex: 1,
      rationale: 'Inversion after "never".',
    },
    {
      id: 'd26-t2',
      prompt: 'No sooner had we left ___ it started to pour.',
      options: [
        'when that',
        'then',
        'than',
      ],
      correctIndex: 2,
      rationale: '"No sooner ... than".',
    },
    {
      id: 'd26-t3',
      prompt: 'To make matters ___, my phone died.',
      options: [
        'worst',
        'worse',
        'more bad',
      ],
      correctIndex: 1,
      rationale: 'Fixed phrase.',
    },
    {
      id: 'd26-t4',
      prompt: 'I ___ you not, the goat was in the kitchen.',
      options: [
        'joke to',
        'laugh',
        'kid',
      ],
      correctIndex: 2,
      rationale: '"I kid you not".',
    },
    {
      id: 'd26-t5',
      prompt: 'Long story ___, we missed the wedding.',
      options: [
        'small',
        'brief of',
        'short',
      ],
      correctIndex: 2,
      rationale: 'Summary phrase.',
    },
    {
      id: 'd26-t6',
      prompt: 'Sorry, where ___ I?',
      options: [
        'am being',
        'did',
        'was',
      ],
      correctIndex: 2,
      rationale: 'Return to the story.',
    },
    {
      id: 'd26-t7',
      prompt: 'Wait, this is the best ___.',
      options: [
        'piece of',
        'bit',
        'slice',
      ],
      correctIndex: 1,
      rationale: 'Favourite part.',
    },
    {
      id: 'd26-t8',
      prompt: 'Not only ___ late, but he was in pyjamas.',
      options: [
        'he was',
        'was he',
        'did he be',
      ],
      correctIndex: 1,
      rationale: 'Inversion after "not only".',
    },
    {
      id: 'd26-t9',
      prompt: 'Hardly ___ the door when the goat bolted past me.',
      options: [
        'I had opened',
        'did I open',
        'had I opened',
      ],
      correctIndex: 2,
      rationale: '"Hardly had + subject + past participle... when" is classic C1 narrative inversion.',
    },
    {
      id: 'd26-t10',
      prompt: 'Only later ___ that I had left both shoes in the hallway.',
      options: [
        'I realised',
        'did I realise',
        'I did realise',
      ],
      correctIndex: 1,
      rationale: 'Fronted "Only later" triggers auxiliary inversion ("did I realise").',
    },
  ],
  recapSummary: 'You controlled the pace of a story and survived an interruption. That is what relaxed, confident speaking sounds like.',
}
