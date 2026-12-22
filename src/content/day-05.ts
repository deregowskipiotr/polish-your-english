import type { DayContent } from '@/domain'

export const day05: DayContent = {
  dayId: 5,
  dayType: 'standard',
  title: 'Ask Sharp Clarifying Questions',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt:
    'A client asks to "modernize the onboarding flow" without specifying goals, timeline, or budget. Ask three crisp clarifying questions without sounding interrogative.',
  wordTarget: 80,
  grammarTitle: 'Embedded indirect questions for executive tone',
  grammarNote:
    'Rapid direct questions ("What is your budget? When is the deadline?") can feel abrupt in writing. Soften the delivery—never the precision—using embedded stems ("Could you clarify how you measure...", "It would help to know which...").',
  tryIt: [
    {
      id: 'd5-try-1',
      prompt: 'Pick the word order that is grammatically correct in an embedded question:',
      options: [
        'Could you clarify what is your target launch window?',
        'Could you clarify what your target launch window is?',
        'Could you clarify what does your launch window mean?',
      ],
      correctIndex: 1,
      rationale: 'Indirect questions keep statement word order (subject before verb).',
    },
    {
      id: 'd5-try-2',
      prompt: 'Which line frames why you are asking before listing questions?',
      options: [
        'Before we scope options, it would help to align on two priorities.',
        'I have many questions for you right now.',
        'You forgot to tell me everything important.',
      ],
      correctIndex: 0,
      rationale: 'Stating the purpose turns questions into collaborative alignment.',
    },
  ],
  phrases: [
    'Before we scope options',
    'it would help to know',
    'what success looks like here',
    'Are there any fixed constraints',
    'so we can tailor our proposal',
    'Just to make sure we align',
  ],
  selfChecks: [
    'Explained briefly why the questions matter before asking them.',
    'Used statement word order inside embedded questions.',
    'Kept questions concrete around goals, constraints, or timing.',
  ],
  testBank: [
    {
      id: 'd5-t1',
      prompt: 'Which embedded question uses accurate word order?',
      options: [
        'Could you share which metric matters most to you?',
        'Could you share which metric does matter most?',
        'Could you share is which metric most important?',
      ],
      correctIndex: 0,
      rationale: 'Indirect questions follow statement word order without auxiliary "do".',
    },
    {
      id: 'd5-t2',
      prompt: 'Complete: "I want to clarify ______ for the first quarter."',
      options: [
        'what success looks like here',
        'how looks success here',
        'what does look like success',
      ],
      correctIndex: 0,
      rationale: '"What success looks like" keeps normal subject-verb order.',
    },
    {
      id: 'd5-t3',
      prompt: 'Which stem gently surfaces hidden blockers or budgets?',
      options: [
        'Are there any fixed constraints we should design around?',
        'What secrets are you hiding about money?',
        'Give me your exact limit now.',
      ],
      correctIndex: 0,
      rationale: '"Fixed constraints" invites practical boundaries without friction.',
    },
    {
      id: 'd5-t4',
      prompt: 'Why say "so we can tailor our proposal"?',
      options: [
        'It shows the client benefits directly from answering clearly.',
        'It avoids committing to any future work.',
        'It signals that you did not read the brief.',
      ],
      correctIndex: 0,
      rationale: 'Explaining the payoff improves response quality and tone.',
    },
    {
      id: 'd5-t5',
      prompt: 'Choose the right opener before checking assumptions:',
      options: [
        'Just to make sure we align',
        'Maybe I totally guessed',
        'To complain about unclear brief',
      ],
      correctIndex: 0,
      rationale: '"Just to make sure we align" frames verification as teamwork.',
    },
    {
      id: 'd5-t6',
      prompt: 'Pick the sentence with correct indirect syntax:',
      options: [
        'It would help to know when the board expects a draft.',
        'It would help to know when does the board expect a draft.',
        'It would help to know when expects the board a draft.',
      ],
      correctIndex: 0,
      rationale: 'Use statement order after "when" inside an indirect question.',
    },
  ],
  recapSummary:
    'Great questions clarify the brief without interrogating the speaker. Frame why you are asking, keep indirect word order clean, and tie answers straight to your next step.',
}
