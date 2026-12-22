import type { DayContent } from '@/domain'

export const day19: DayContent = {
  dayId: 19,
  dayType: 'standard',
  title: 'The Apology You Still Owe',
  modalityLabel: 'Speaking + Letter · ~20 min',
  prompt: 'You forgot something important to a friend and never properly apologised. Say what happened, what you should have done, how it affected them and how you want to make it up to them.',
  wordTarget: 110,
  grammarTitle: 'Taking responsibility for the past',
  grammarNote: '"I should have called" admits a mistake. "If I had known, I would have come" imagines a different past. A real apology says "I" and avoids "if you were hurt".',
  tryIt: [
    {
      id: 'd19-try-1',
      prompt: 'Which takes responsibility?',
      options: [
        'I am sorry if you took it badly.',
        'Mistakes were made by time.',
        'I should have remembered, and I am sorry.',
      ],
      correctIndex: 2,
      rationale: 'It owns the mistake.',
    },
    {
      id: 'd19-try-2',
      prompt: 'Which imagines a different past?',
      options: [
        'If I checked, I would not missed it.',
        'If I had checked, I would not have missed it.',
        'If I would have checked, I did not miss it.',
      ],
      correctIndex: 1,
      rationale: 'Third conditional.',
    },
  ],
  phrases: [
    'I should have',
    'let you down',
    'make it up to you',
    'no excuse',
    'I had no idea',
    'it slipped my mind',
  ],
  selfChecks: [
    'Admitted the mistake without excuses.',
    'Used should have or a third conditional.',
    'Offered a way to make it right.',
  ],
  testBank: [
    {
      id: 'd19-t1',
      prompt: 'I should ___ called you.',
      options: [
        'of',
        'had to',
        'have',
      ],
      correctIndex: 2,
      rationale: '"Should have", never "should of".',
    },
    {
      id: 'd19-t2',
      prompt: 'If I had known, I ___ come.',
      options: [
        'had',
        'would have',
        'will have',
      ],
      correctIndex: 1,
      rationale: 'Result in the past.',
    },
    {
      id: 'd19-t3',
      prompt: 'I am sorry I let you ___.',
      options: [
        'off',
        'out',
        'down',
      ],
      correctIndex: 2,
      rationale: 'Disappoint someone.',
    },
    {
      id: 'd19-t4',
      prompt: 'How can I make it ___ to you?',
      options: [
        'out',
        'over',
        'up',
      ],
      correctIndex: 2,
      rationale: 'Repair a mistake.',
    },
    {
      id: 'd19-t5',
      prompt: 'It completely slipped my ___.',
      options: [
        'head of',
        'mind',
        'memory of',
      ],
      correctIndex: 1,
      rationale: 'I forgot.',
    },
    {
      id: 'd19-t6',
      prompt: 'There is no ___ for it.',
      options: [
        'excusing',
        'excuse',
        'apology of',
      ],
      correctIndex: 1,
      rationale: '"No excuse".',
    },
    {
      id: 'd19-t7',
      prompt: 'If you ___ reminded me, I would have been there.',
      options: [
        'would have',
        'have',
        'had',
      ],
      correctIndex: 2,
      rationale: 'No "would" in the if-part.',
    },
    {
      id: 'd19-t8',
      prompt: 'I regret not ___ you sooner.',
      options: [
        'to tell',
        'telling',
        'told',
      ],
      correctIndex: 1,
      rationale: 'Regret + -ing about the past.',
    },
    {
      id: 'd19-t9',
      prompt: 'I apologise ___ forgetting.',
      options: [
        'about of',
        'for',
        'from',
      ],
      correctIndex: 1,
      rationale: '"Apologise for".',
    },
    {
      id: 'd19-t10',
      prompt: 'I did not mean ___ hurt you.',
      options: [
        'for',
        'that',
        'to',
      ],
      correctIndex: 2,
      rationale: '"Mean to" means intend.',
    },
  ],
  recapSummary: 'A strong apology names the mistake and offers repair. You looked back honestly and then moved forward.',
}
