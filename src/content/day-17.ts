import type { DayContent } from '@/domain'

export const day17: DayContent = {
  dayId: 17,
  dayType: 'standard',
  title: 'Run a Tight Meeting Reset When Discussion Drifts',
  modalityLabel: 'Speaking + Recap Line · ~20 min',
  prompt:
    'A 30-minute meeting has drifted into side debates with ten minutes left. Step in politely, summarize what is settled, park the off-topic issue, and land the final decision.',
  wordTarget: 80,
  grammarTitle: 'Facilitator verbs for respectful redirection',
  grammarNote:
    'Stopping tangent discussions without sounding abrupt hinges on acknowledging value before pivoting ("Good thread—let’s park that for later so we leave with a call on...").',
  tryIt: [
    {
      id: 'd17-try-1',
      prompt: 'Which line redirects the room smoothly without shutting anyone down?',
      options: [
        'Let’s park that side topic for a separate thread so we lock in today’s decision.',
        'Everyone stop talking about boring unrelated stuff.',
        'Well maybe we can run out of time and meet again.',
      ],
      correctIndex: 0,
      rationale: '"Park" validates the idea while protecting the meeting’s core outcome.',
    },
    {
      id: 'd17-try-2',
      prompt: 'Which phrase captures progress quickly before the final ten minutes?',
      options: [
        'To check where we have landed so far',
        'I forgot what we talked about earlier',
        'Going back randomly to slide one',
      ],
      correctIndex: 0,
      rationale: '"Where we have landed" concisely signals shared decisions.',
    },
  ],
  phrases: [
    'Conscious of the clock',
    'Let’s park that for a separate thread',
    'where we have landed so far',
    'leave this call with a clear owner',
    'Does anyone see a blocker',
    'I will capture this in the notes',
  ],
  selfChecks: [
    'Acknowledged the side discussion respectfully before redirecting.',
    'Restated what is decided or still open in one sentence.',
    'Named a clear owner or decision check before closing.',
  ],
  testBank: [
    {
      id: 'd17-t1',
      prompt: 'Which phrase smoothly flags limited remaining time?',
      options: [
        'Conscious of the clock, let’s lock in next steps.',
        'Looking at my noisy watch, hurry up.',
        'Time is almost dead now.',
      ],
      correctIndex: 0,
      rationale: '"Conscious of the clock" is polished, calm facilitation language.',
    },
    {
      id: 'd17-t2',
      prompt: 'What does "park a topic" mean in meetings?',
      options: [
        'Defer it intentionally to a later conversation while staying focused now.',
        'Cancel it permanently without telling anyone.',
        'Repeat it twice for emphasis.',
      ],
      correctIndex: 0,
      rationale: '"Park" keeps momentum without dismissing useful points.',
    },
    {
      id: 'd17-t3',
      prompt: 'Complete: "I want us to ______ and a concrete date."',
      options: [
        'leave this call with a clear owner',
        'exit this talk with an open boss',
        'go outside with a leader paper',
      ],
      correctIndex: 0,
      rationale: '"Clear owner" is precise phrasing for accountable action items.',
    },
    {
      id: 'd17-t4',
      prompt: 'Which question surfaces hidden objections efficiently at the end?',
      options: [
        'Does anyone see a blocker before we close?',
        'Are you all secretly angry?',
        'No one disagrees right?',
      ],
      correctIndex: 0,
      rationale: 'Inviting concrete blockers feels safer than asking "any complaints?"',
    },
    {
      id: 'd17-t5',
      prompt: 'Pick the clean transition summarizer:',
      options: [
        'Just to recap where we have landed so far.',
        'Just to repeat every word spoken.',
        'Maybe someone remembers our point.',
      ],
      correctIndex: 0,
      rationale: '"Where we have landed" focuses on outcomes rather than minutes.',
    },
    {
      id: 'd17-t6',
      prompt: 'Which line closes accountability cleanly?',
      options: [
        'I will capture this in the notes and share owners right after.',
        'Someone should probably write something down.',
        'Let’s just remember this mentally.',
      ],
      correctIndex: 0,
      rationale: 'Volunteering a written recap locks decisions in place.',
    },
  ],
  recapSummary:
    'Good facilitation sounds effortless because it stays neutral. Respect the clock, park tangents visibly, summarize where the group landed, and confirm one owner.',
}
