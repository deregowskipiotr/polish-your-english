import type { DayContent } from '@/domain'

export const day02: DayContent = {
  dayId: 2,
  dayType: 'standard',
  title: 'Push Back on Unrealistic Deadlines',
  modalityLabel: 'Speaking + Reply Email · ~20 min',
  prompt:
    'A stakeholder asks for a full client report by tomorrow morning, even though final numbers arrive late tonight. Acknowledge the urgency, explain what is realistic, and offer two clear options.',
  wordTarget: 85,
  grammarTitle: 'Concession clauses with "while" and conditional options',
  grammarNote:
    'Instead of chaining "I understand, but actually I cannot...", open with a tight concession clause ("While I know this is urgent, we cannot verify...") and pivot immediately to concrete choices ("We can either... or...").',
  tryIt: [
    {
      id: 'd2-try-1',
      prompt: 'Choose the cleanest concession + constraint sentence:',
      options: [
        'While I appreciate the urgency, we cannot validate the figures overnight.',
        'I appreciate the urgency, but maybe tomorrow is kind of hard for me.',
        'Sorry, no report tomorrow because numbers come very late.',
      ],
      correctIndex: 0,
      rationale:
        '"While" acknowledges urgency and delivers the constraint in one crisp sentence.',
    },
    {
      id: 'd2-try-2',
      prompt: 'Which option frames a constructive trade-off?',
      options: [
        'We can either send an interim summary tonight or deliver the verified report by noon.',
        'Tell me later what you want maybe.',
        'Both options are impossible unless we work all night somehow.',
      ],
      correctIndex: 0,
      rationale:
        '"We can either... or..." shifts the conversation from refusal to decision-making.',
    },
  ],
  phrases: [
    'While I appreciate the urgency',
    'to give you accurate figures',
    'We can either',
    'as a workable compromise',
    'I can have this with you by',
    'Let me know which route works best',
  ],
  selfChecks: [
    'Acknowledged the deadline pressure in one concise clause.',
    'Offered two specific, realistic alternatives with clear times.',
    'Ended by inviting the stakeholder to pick a route.',
  ],
  testBank: [
    {
      id: 'd2-t1',
      prompt:
        'Which opener handles a tight stakeholder request most smoothly?',
      options: [
        'While I appreciate the urgency, final data does not land until tonight.',
        'You asked too late, so this is totally impossible.',
        'I maybe understand why you want this fast, sorry.',
      ],
      correctIndex: 0,
      rationale:
        'A "While" concession validates the stakeholder before stating the objective bottleneck.',
    },
    {
      id: 'd2-t2',
      prompt:
        'Complete the sentence: "We can ______ ship a draft today ______ wait for the audited deck tomorrow."',
      options: ['either / or', 'neither / and', 'both / if'],
      correctIndex: 0,
      rationale:
        'Use "either ... or ..." to present two mutually exclusive, actionable paths.',
    },
    {
      id: 'd2-t3',
      prompt: 'Which phrase introduces a realistic middle ground?',
      options: [
        'as a workable compromise',
        'for a broken middle',
        'like a doable half-thing',
      ],
      correctIndex: 0,
      rationale:
        '"As a workable compromise" sounds collaborative and pragmatic.',
    },
    {
      id: 'd2-t4',
      prompt:
        'Choose the natural C1 line for committing to a delivery time:',
      options: [
        'I can have this with you by noon tomorrow.',
        'I make this arrive to your side on noon.',
        'I will be giving this near noon time.',
      ],
      correctIndex: 0,
      rationale:
        '"I can have this with you by [time]" is crisp, idiomatic, and commits clearly.',
    },
    {
      id: 'd2-t5',
      prompt: 'Why explain "to give you accurate figures" before declining?',
      options: [
        'It anchors the pushback in quality for the stakeholder, not personal convenience.',
        'It hides the fact that a deadline exists.',
        'It avoids offering any alternative timeline.',
      ],
      correctIndex: 0,
      rationale:
        'Framing constraints around shared quality keeps the tone constructive.',
    },
    {
      id: 'd2-t6',
      prompt:
        'Pick the best closing question after listing two delivery options:',
      options: [
        'Let me know which route works best.',
        'Is this bad for you or what?',
        'Maybe tell me something if you want.',
      ],
      correctIndex: 0,
      rationale:
        '"Let me know which route works best" hands the choice back efficiently and politely.',
    },
    {
      id: 'd2-t7',
      prompt: 'What is the grammar advantage of "While X, Y" over "I know X, but actually Y"?',
      options: [
        'It subordinates the concession so your main point lands with more authority.',
        'It makes the sentence longer and more repetitive.',
        'It removes the need for a verb in the main clause.',
      ],
      correctIndex: 0,
      rationale:
        'Subordinating the concession keeps focus on the constraint and solution.',
    },
    {
      id: 'd2-t8',
      prompt: 'Which reply uses the correct collocation?',
      options: [
        'I can have the final brief with you by 10 a.m.',
        'I can have the final brief at you on 10 a.m.',
        'I can take the final brief by you until 10 a.m.',
      ],
      correctIndex: 0,
      rationale:
        'The idiomatic pattern is "have [something] with [someone] by [time]".',
    },
  ],
  recapSummary:
    'Pushing back well means replacing flat refusals with structured trade-offs. Concession clauses keep rapport intact while "either / or" options move stakeholders straight to a decision.',
}
