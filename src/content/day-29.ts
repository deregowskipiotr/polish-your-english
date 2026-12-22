import type { DayContent } from '@/domain'

export const day29: DayContent = {
  dayId: 29,
  dayType: 'standard',
  title: 'Should They Drop Everything and Move?',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'A close friend wants to quit their job next week and move abroad with no plan. They ask for your honest view. Be supportive, name the risks, read what they might be running from and leave the choice to them.',
  wordTarget: 150,
  grammarTitle: 'Giving advice without taking control',
  grammarNote: '"I would rather you waited" and "It is time you..." use a past form for present wishes. Hedge on purpose here: the decision is not yours.',
  tryIt: [
    {
      id: 'd29-try-1',
      prompt: 'Which advises without controlling?',
      options: [
        'You are not allowed to go.',
        'I order you to reconsider.',
        'I would think twice, but it is your call.',
      ],
      correctIndex: 2,
      rationale: 'Honest, and leaves the choice.',
    },
    {
      id: 'd29-try-2',
      prompt: 'Which invites them to reflect?',
      options: [
        'Are you stupid?',
        'What are you hoping will be different there?',
        'Why you do this thing?',
      ],
      correctIndex: 1,
      rationale: 'An open, caring question.',
    },
  ],
  phrases: [
    'it is your call',
    'think twice',
    'have you thought about',
    'I am behind you',
    'sleep on it',
    'a fresh start',
  ],
  selfChecks: [
    'Showed support and named a risk.',
    'Asked one open question.',
    'Left the decision to your friend.',
  ],
  testBank: [
    {
      id: 'd29-t1',
      prompt: 'I would rather you ___ until you had some savings.',
      options: [
        'wait',
        'will wait',
        'waited',
      ],
      correctIndex: 2,
      rationale: 'Past form after "would rather you".',
    },
    {
      id: 'd29-t2',
      prompt: 'It is time you ___ to someone about it.',
      options: [
        'talk',
        'will talk',
        'talked',
      ],
      correctIndex: 2,
      rationale: '"It is time" + past.',
    },
    {
      id: 'd29-t3',
      prompt: 'You had better ___ your rent first.',
      options: [
        'to check',
        'check',
        'checked',
      ],
      correctIndex: 1,
      rationale: '"Had better" + base verb.',
    },
    {
      id: 'd29-t4',
      prompt: 'Why not sleep ___ it?',
      options: [
        'over at',
        'in',
        'on',
      ],
      correctIndex: 2,
      rationale: 'Decide tomorrow.',
    },
    {
      id: 'd29-t5',
      prompt: 'In the end, it is your ___.',
      options: [
        'voice',
        'call',
        'shout of',
      ],
      correctIndex: 1,
      rationale: 'Your decision.',
    },
    {
      id: 'd29-t6',
      prompt: 'Whatever you do, I am ___ you.',
      options: [
        'back of',
        'behind',
        'after',
      ],
      correctIndex: 1,
      rationale: 'I support you.',
    },
    {
      id: 'd29-t7',
      prompt: 'Are you sure you are not running away ___ something?',
      options: [
        'of',
        'off',
        'from',
      ],
      correctIndex: 2,
      rationale: '"Run away from".',
    },
    {
      id: 'd29-t8',
      prompt: 'Have you thought about ___ for three months first?',
      options: [
        'to go',
        'going',
        'go',
      ],
      correctIndex: 1,
      rationale: 'About + -ing.',
    },
    {
      id: 'd29-t9',
      prompt: 'Were you ___ leave without notice, you would risk your reference.',
      options: [
        'should',
        'to',
        'had',
      ],
      correctIndex: 1,
      rationale: 'Formal inverted conditional "Were you to + verb..." softens hypothetical advice.',
    },
    {
      id: 'd29-t10',
      prompt: 'Little ___ how costly moving abroad is until the first month\'s rent lands.',
      options: [
        'people realise',
        'realise people',
        'do people realise',
      ],
      correctIndex: 2,
      rationale: 'Negative adverb "little" at the start triggers subject-auxiliary inversion.',
    },
  ],
  recapSummary: 'You were honest and supportive at once. Good advice asks questions and respects the other person\'s choice.',
}
