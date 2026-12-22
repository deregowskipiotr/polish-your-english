import type { DayContent } from '@/domain'

export const day24: DayContent = {
  dayId: 24,
  dayType: 'standard',
  title: 'Should Tipping Be Expected?',
  modalityLabel: 'Speaking + Note · ~20 min',
  prompt: 'Your friend says everyone must leave a tip. Give your opinion, admit what is right in theirs and answer this: what if the service was terrible but the waiter was clearly having an awful day?',
  wordTarget: 130,
  grammarTitle: 'Conceding and then disagreeing',
  grammarNote: '"Much as I agree..., I..." and "even so" let you accept a point and still hold your view. "It depends" needs a condition after it.',
  tryIt: [
    {
      id: 'd24-try-1',
      prompt: 'Which concedes and disagrees?',
      options: [
        'Much I see your point but although no.',
        'Much as I see your point, I do not think it should be a rule.',
        'I see point, despite of I disagree.',
      ],
      correctIndex: 1,
      rationale: 'Concession, then position.',
    },
    {
      id: 'd24-try-2',
      prompt: 'Which handles the hard case?',
      options: [
        'It depends of.',
        'Depend. Maybe. No.',
        'It depends. If they were rude, that is another matter.',
      ],
      correctIndex: 2,
      rationale: 'It gives a clear condition.',
    },
  ],
  phrases: [
    'much as',
    'even so',
    'that said',
    'where I draw the line',
    'it depends on',
    'play devil\'s advocate',
  ],
  selfChecks: [
    'Gave a clear opinion.',
    'Accepted one opposing point.',
    'Answered the difficult case with a condition.',
  ],
  testBank: [
    {
      id: 'd24-t1',
      prompt: '___ as I like the idea, I cannot support a rule.',
      options: [
        'Many',
        'Much',
        'More',
      ],
      correctIndex: 1,
      rationale: '"Much as" means although.',
    },
    {
      id: 'd24-t2',
      prompt: 'Wages are low. ___ so, tipping should be a choice.',
      options: [
        'Yet if',
        'Also',
        'Even',
      ],
      correctIndex: 2,
      rationale: '"Even so".',
    },
    {
      id: 'd24-t3',
      prompt: 'That ___, I always tip for great service.',
      options: [
        'told',
        'spoken of',
        'said',
      ],
      correctIndex: 2,
      rationale: '"That said".',
    },
    {
      id: 'd24-t4',
      prompt: 'Rudeness is where I draw the ___.',
      options: [
        'limit of',
        'line',
        'border',
      ],
      correctIndex: 1,
      rationale: 'Set a limit.',
    },
    {
      id: 'd24-t5',
      prompt: 'Let me play devil\'s ___.',
      options: [
        'lawyer of',
        'defender',
        'advocate',
      ],
      correctIndex: 2,
      rationale: 'Argue the other side.',
    },
    {
      id: 'd24-t6',
      prompt: 'Good service is welcome, ___ that wages stay fair.',
      options: [
        'despite',
        'however',
        'provided',
      ],
      correctIndex: 2,
      rationale: '"Provided (that)" introduces a clear formal condition.',
    },
    {
      id: 'd24-t7',
      prompt: '___ the noise, we enjoyed the meal.',
      options: [
        'Although',
        'Despite',
        'Even though of',
      ],
      correctIndex: 1,
      rationale: 'Despite + noun.',
    },
    {
      id: 'd24-t8',
      prompt: '___ it was expensive, we tipped.',
      options: [
        'Despite',
        'Although',
        'In spite',
      ],
      correctIndex: 1,
      rationale: 'Although + clause.',
    },
    {
      id: 'd24-t9',
      prompt: 'I see where you are ___ from.',
      options: [
        'going',
        'coming',
        'talking',
      ],
      correctIndex: 1,
      rationale: 'I understand your view.',
    },
    {
      id: 'd24-t10',
      prompt: 'No matter ___ polite the waiter is, ten per cent is plenty.',
      options: [
        'what',
        'which',
        'how',
      ],
      correctIndex: 2,
      rationale: '"No matter how + adjective" forms a crisp concessive clause.',
    },
  ],
  recapSummary: 'You defended a view while respecting another. Conceding first makes people willing to listen.',
}
