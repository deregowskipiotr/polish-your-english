import type { DayContent } from '@/domain'

export const day23: DayContent = {
  dayId: 23,
  dayType: 'standard',
  title: 'A Letter to Yourself Five Years Ago',
  modalityLabel: 'Speaking + Letter · ~20 min',
  prompt: 'Write and speak to yourself five years ago. Say what you wish you had done, what you would not change even though it hurt and how those choices shape your life now.',
  wordTarget: 130,
  grammarTitle: 'Linking a past choice to your life now',
  grammarNote: 'Mixed conditionals join a past condition and a present result: "If I had listened, I would be calmer now". "I wish I had" expresses regret.',
  tryIt: [
    {
      id: 'd23-try-1',
      prompt: 'Which links past to present?',
      options: [
        'If I moved, I had know more people now.',
        'If I had moved, I would know more people now.',
        'If I would move, I knew more people now.',
      ],
      correctIndex: 1,
      rationale: 'Past condition, present result.',
    },
    {
      id: 'd23-try-2',
      prompt: 'Which shows acceptance?',
      options: [
        'It was tough, I change not.',
        'I am not changing was tough.',
        'It was tough, but I would not change a thing.',
      ],
      correctIndex: 2,
      rationale: 'It is natural and reflective.',
    },
  ],
  phrases: [
    'looking back',
    'I wish I had',
    'would not change a thing',
    'the hard way',
    'it paid off',
    'take it for granted',
  ],
  selfChecks: [
    'Named one regret and one thing you would keep.',
    'Connected a past choice to the present.',
    'Explained why, not only what.',
  ],
  testBank: [
    {
      id: 'd23-t1',
      prompt: 'If I had studied languages, I ___ abroad now.',
      options: [
        'had worked',
        'will have worked',
        'would be working',
      ],
      correctIndex: 2,
      rationale: 'Present result.',
    },
    {
      id: 'd23-t2',
      prompt: 'I wish I ___ spent more time with my grandad.',
      options: [
        'would',
        'have',
        'had',
      ],
      correctIndex: 2,
      rationale: 'Past regret.',
    },
    {
      id: 'd23-t3',
      prompt: 'If I were braver, I ___ spoken up then.',
      options: [
        'will have',
        'had',
        'would have',
      ],
      correctIndex: 2,
      rationale: 'Present trait, past result.',
    },
    {
      id: 'd23-t4',
      prompt: '___ back, I was too hard on myself.',
      options: [
        'Seeing to',
        'Looking',
        'Watching',
      ],
      correctIndex: 1,
      rationale: '"Looking back".',
    },
    {
      id: 'd23-t5',
      prompt: 'Had I listened back then, I ___ so stressed today.',
      options: [
        'hadn\'t been',
        'wouldn\'t be',
        'won\'t be',
      ],
      correctIndex: 1,
      rationale: 'Inverted mixed conditional: "Had I..." paired with present result "wouldn\'t be".',
    },
    {
      id: 'd23-t6',
      prompt: 'All that effort paid ___.',
      options: [
        'out to',
        'up',
        'off',
      ],
      correctIndex: 2,
      rationale: 'It brought results.',
    },
    {
      id: 'd23-t7',
      prompt: 'Do not take your health for ___.',
      options: [
        'given',
        'granted',
        'guaranteed of',
      ],
      correctIndex: 1,
      rationale: 'Fail to value it.',
    },
    {
      id: 'd23-t8',
      prompt: 'If I had not taken that job, I ___ you.',
      options: [
        'did not know',
        'would not know',
        'had not knew',
      ],
      correctIndex: 1,
      rationale: 'Present result.',
    },
    {
      id: 'd23-t9',
      prompt: 'I regret ___ so much.',
      options: [
        'to worry',
        'worrying',
        'worry',
      ],
      correctIndex: 1,
      rationale: 'Regret + -ing.',
    },
    {
      id: 'd23-t10',
      prompt: 'It is time I ___ forgiving myself.',
      options: [
        'start to',
        'started',
        'will start',
      ],
      correctIndex: 1,
      rationale: '"It is time" + past form.',
    },
  ],
  recapSummary: 'You reflected on choices and their present effects. Regret and acceptance can sit in the same story.',
}
