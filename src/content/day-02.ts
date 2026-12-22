import type { DayContent } from '@/domain'

export const day02: DayContent = {
  dayId: 2,
  dayType: 'standard',
  title: 'Your Parcel Is at a Stranger\'s Flat',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'The courier says your parcel was delivered, but you never got it. You think a neighbour has it. Tell them what has happened, what you have checked and what you would like them to do.',
  wordTarget: 80,
  grammarTitle: 'News now or finished past: present perfect and past simple',
  grammarNote: 'Use the present perfect for a result that matters now ("I have not received it"). Use the past simple with a finished time ("The courier came yesterday"). Polish has one past tense for both, so check for a time expression.',
  tryIt: [
    {
      id: 'd2-try-1',
      prompt: 'Which sentence gives a finished time correctly?',
      options: [
        'The courier has come at noon.',
        'The courier is coming at noon yesterday.',
        'The courier came at noon.',
      ],
      correctIndex: 2,
      rationale: '"At noon" is a finished time, so use the past simple.',
    },
    {
      id: 'd2-try-2',
      prompt: 'Which opener is the most natural at a neighbour\'s door?',
      options: [
        'I demand information about my parcel.',
        'Sorry to bother you, but have you seen a parcel for me?',
        'Excuse me, did you saw my parcel?',
      ],
      correctIndex: 1,
      rationale: 'It apologises first and asks a clear question.',
    },
  ],
  phrases: [
    'Sorry to bother you',
    'by any chance',
    'dropped off',
    'ended up',
    'I have checked',
    'let me know',
  ],
  selfChecks: [
    'Said what happened and when.',
    'Used one present perfect and one past simple sentence.',
    'Reused one polite request from day 1.',
  ],
  testBank: [
    {
      id: 'd2-t1',
      prompt: 'I ___ my parcel yet.',
      options: [
        'did not received',
        'do not received',
        'have not received',
      ],
      correctIndex: 2,
      rationale: '"Yet" links the past to now.',
    },
    {
      id: 'd2-t2',
      prompt: 'The courier ___ it off at ten this morning, and it is now evening.',
      options: [
        'has dropped',
        'dropped',
        'was drop',
      ],
      correctIndex: 1,
      rationale: 'A finished time needs the past simple.',
    },
    {
      id: 'd2-t3',
      prompt: 'Did it ___ up at your flat by mistake?',
      options: [
        'finish',
        'end',
        'come',
      ],
      correctIndex: 1,
      rationale: '"End up" means to arrive somewhere unplanned.',
    },
    {
      id: 'd2-t4',
      prompt: 'Have you seen it, by any ___?',
      options: [
        'case',
        'chance',
        'luck',
      ],
      correctIndex: 1,
      rationale: '"By any chance" softens a question.',
    },
    {
      id: 'd2-t5',
      prompt: 'Sorry to ___ you so late.',
      options: [
        'disturbing',
        'bother',
        'trouble with',
      ],
      correctIndex: 1,
      rationale: '"Sorry to bother you" is the usual phrase.',
    },
    {
      id: 'd2-t6',
      prompt: 'I ___ with the post office and they do not have it.',
      options: [
        'have check',
        'am check',
        'have checked',
      ],
      correctIndex: 2,
      rationale: 'Have + past participle.',
    },
    {
      id: 'd2-t7',
      prompt: 'If you find it, please let me ___.',
      options: [
        'to know',
        'knowing',
        'know',
      ],
      correctIndex: 2,
      rationale: '"Let" takes the verb without "to".',
    },
    {
      id: 'd2-t8',
      prompt: 'How long ___ you lived here?',
      options: [
        'do',
        'are',
        'have',
      ],
      correctIndex: 2,
      rationale: 'The situation started in the past and continues.',
    },
    {
      id: 'd2-t9',
      prompt: 'Which means "perhaps you accidentally took it"?',
      options: [
        'You must steal it by accident.',
        'You took it on purpose, maybe.',
        'You might have picked it up by mistake.',
      ],
      correctIndex: 2,
      rationale: '"By mistake" removes the blame.',
    },
    {
      id: 'd2-t10',
      prompt: 'I ordered it two weeks ___.',
      options: [
        'before',
        'ago',
        'since',
      ],
      correctIndex: 1,
      rationale: '"Ago" counts back from now.',
    },
  ],
  recapSummary: 'You reported a problem without blaming anyone. You separated what has happened from when it happened, which makes your story easy to follow.',
}
