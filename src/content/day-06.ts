import type { DayContent } from '@/domain'

export const day06: DayContent = {
  dayId: 6,
  dayType: 'standard',
  title: 'Saying No Without Hurting Anyone',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'A colleague, classmate or relative invites you to a party on Saturday. You cannot or do not want to go. Thank them, turn it down kindly, give a reason and suggest another time.',
  wordTarget: 80,
  grammarTitle: 'Talking about plans: going to, will and present continuous',
  grammarNote: 'Use the present continuous for arrangements ("I am meeting my parents"), "going to" for intentions and "will" for offers or decisions made now ("I will bring a present next time").',
  tryIt: [
    {
      id: 'd6-try-1',
      prompt: 'Which describes a fixed arrangement?',
      options: [
        'I will having dinner with my parents.',
        'I have dinner with my parents tomorrow maybe will.',
        'I am having dinner with my parents on Saturday.',
      ],
      correctIndex: 2,
      rationale: 'The present continuous shows it is arranged.',
    },
    {
      id: 'd6-try-2',
      prompt: 'Which refusal is warm?',
      options: [
        'No, I do not want.',
        'I would love to, but I cannot make it.',
        'I refuse your invitation.',
      ],
      correctIndex: 1,
      rationale: 'It shows interest before saying no.',
    },
  ],
  phrases: [
    'I would love to',
    'make it',
    'something came up',
    'rain check',
    'another time',
    'have a great time',
  ],
  selfChecks: [
    'Thanked the person and said no clearly.',
    'Gave one reason in one or two sentences.',
    'Offered another time or wished them well.',
  ],
  testBank: [
    {
      id: 'd6-t1',
      prompt: 'Sorry, I cannot ___ it on Saturday.',
      options: [
        'do to',
        'come at',
        'make',
      ],
      correctIndex: 2,
      rationale: '"Make it" means attend.',
    },
    {
      id: 'd6-t2',
      prompt: 'Can I take a rain ___?',
      options: [
        'ticket',
        'card',
        'check',
      ],
      correctIndex: 2,
      rationale: 'A "rain check" means another time.',
    },
    {
      id: 'd6-t3',
      prompt: 'The phone is ringing. I ___ get it.',
      options: [
        'am going',
        'will',
        'am',
      ],
      correctIndex: 1,
      rationale: 'A decision made now takes "will".',
    },
    {
      id: 'd6-t4',
      prompt: 'We ___ to the seaside this weekend. Everything is booked.',
      options: [
        'will go',
        'are going',
        'go to',
      ],
      correctIndex: 1,
      rationale: 'It is already arranged.',
    },
    {
      id: 'd6-t5',
      prompt: 'I was free, but something ___ up.',
      options: [
        'went',
        'got to',
        'came',
      ],
      correctIndex: 2,
      rationale: '"Something came up" means an unexpected problem.',
    },
    {
      id: 'd6-t6',
      prompt: 'How about ___ for coffee next week?',
      options: [
        'to meet',
        'meeting',
        'we meet to',
      ],
      correctIndex: 1,
      rationale: '"How about" + -ing.',
    },
    {
      id: 'd6-t7',
      prompt: 'I will let you know when I ___ back.',
      options: [
        'will get',
        'am get',
        'get',
      ],
      correctIndex: 2,
      rationale: 'After "when" use the present, not "will".',
    },
    {
      id: 'd6-t8',
      prompt: 'Have a ___ time!',
      options: [
        'well',
        'great',
        'good one of',
      ],
      correctIndex: 1,
      rationale: '"Have a great time" is the fixed wish.',
    },
    {
      id: 'd6-t9',
      prompt: 'Thanks for ___ me.',
      options: [
        'invite',
        'inviting',
        'to invite',
      ],
      correctIndex: 1,
      rationale: 'A preposition takes -ing.',
    },
    {
      id: 'd6-t10',
      prompt: 'Which reason sounds honest but not rude?',
      options: [
        'Your parties are boring.',
        'I have better things to do.',
        'I have had a long week and need a quiet night.',
      ],
      correctIndex: 2,
      rationale: 'It is about you, not about them.',
    },
  ],
  recapSummary: 'A good no has thanks, a clear answer and a friendly ending. You do not need a long excuse.',
}
