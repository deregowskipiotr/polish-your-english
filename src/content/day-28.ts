import type { DayContent } from '@/domain'

export const day28: DayContent = {
  dayId: 28,
  dayType: 'review',
  title: 'Save the Local Park',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt: 'The council plans to replace your local park with a car park. Speak at a meeting: state your position, concede the parking problem, propose an alternative and answer a neighbour who says nobody uses the park anyway.',
  wordTarget: 150,
  grammarTitle: 'Putting it together: concede, stress and argue',
  grammarNote: 'Open with your position, concede with "much as", highlight your main point with "what ... is" and answer objections with a condition or evidence.',
  tryIt: [
    {
      id: 'd28-try-1',
      prompt: 'Which is a strong opening?',
      options: [
        'The park, it is, we lose maybe.',
        'About park I want say some.',
        'What we stand to lose is the only green space nearby.',
      ],
      correctIndex: 2,
      rationale: 'A clear cleft sentence.',
    },
    {
      id: 'd28-try-2',
      prompt: 'Which answers the objection?',
      options: [
        'You are wrong and that is that.',
        'That may be true in winter, but come and see it in May.',
        'Nobody is not using it never.',
      ],
      correctIndex: 1,
      rationale: 'Concede, then counter.',
    },
  ],
  phrases: [
    'much as',
    'what matters to me',
    'that said',
    'set the record straight',
    'in the long run',
    'I take your point',
  ],
  selfChecks: [
    'Stated a clear position.',
    'Reused three expressions from days 22 to 27.',
    'Proposed an alternative and answered the objection.',
  ],
  testBank: [
    {
      id: 'd28-t1',
      prompt: '___ as we need parking, we need trees more.',
      options: [
        'Many',
        'Most',
        'Much',
      ],
      correctIndex: 2,
      rationale: '"Much as".',
    },
    {
      id: 'd28-t2',
      prompt: 'It is our children ___ will pay the price.',
      options: [
        'what',
        'which of',
        'who',
      ],
      correctIndex: 2,
      rationale: 'People take "who".',
    },
    {
      id: 'd28-t3',
      prompt: 'No sooner had the plan appeared ___ people protested.',
      options: [
        'that',
        'than',
        'when then',
      ],
      correctIndex: 1,
      rationale: '"No sooner ... than".',
    },
    {
      id: 'd28-t4',
      prompt: 'The park is said ___ be a hundred years old.',
      options: [
        'that',
        'to',
        'for',
      ],
      correctIndex: 1,
      rationale: 'Passive reporting.',
    },
    {
      id: 'd28-t5',
      prompt: 'If they had asked us, we ___ here today.',
      options: [
        'did not protest',
        'would not be protesting',
        'will not protest',
      ],
      correctIndex: 1,
      rationale: 'Mixed conditional.',
    },
    {
      id: 'd28-t6',
      prompt: 'Not only ___ green space, it also floods the corner in winter.',
      options: [
        'the plan removes',
        'does the plan remove',
        'removes the plan',
      ],
      correctIndex: 1,
      rationale: 'Fronted "Not only" triggers subject-auxiliary inversion.',
    },
    {
      id: 'd28-t7',
      prompt: '___ consulted earlier, residents would back a compromise.',
      options: [
        'If they were been',
        'Were they been',
        'Had they been',
      ],
      correctIndex: 2,
      rationale: 'Inverted third conditional ("Had they been...") omits "if" in formal argument.',
    },
    {
      id: 'd28-t8',
      prompt: 'Let us not take the park for ___.',
      options: [
        'given',
        'gifted',
        'granted',
      ],
      correctIndex: 2,
      rationale: 'Value it.',
    },
    {
      id: 'd28-t9',
      prompt: 'I strongly object to ___ it.',
      options: [
        'lose',
        'have lost',
        'losing',
      ],
      correctIndex: 2,
      rationale: '"Object to" + -ing.',
    },
    {
      id: 'd28-t10',
      prompt: 'It is high time the council ___ to us.',
      options: [
        'listens',
        'listened',
        'will listen',
      ],
      correctIndex: 1,
      rationale: '"It is high time" + past.',
    },
  ],
  recapSummary: 'You made a public case with concessions and evidence. You can now disagree in a way people respect.',
}
