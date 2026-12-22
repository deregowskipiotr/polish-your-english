import type { DayContent } from '@/domain'

export const day07: DayContent = {
  dayId: 7,
  dayType: 'review',
  title: 'Week 1 Review: Calm Authority Under Pressure',
  modalityLabel: 'Speaking + Memo · ~25 min',
  prompt:
    'A stakeholder asks for an urgent scope expansion next week, and your team’s draft brief is still fuzzy. Deliver a single cohesive response: state your stance, give concise feedback, ask one clarifying question, and offer a clear path forward.',
  wordTarget: 100,
  grammarTitle: 'Combining stance verbs, concessions, and embedded questions',
  grammarNote:
    'This Week 1 synthesis blends four moves: holding firm with calibrated verbs (Day 1), opening trade-offs with "While" concessions (Day 2), outcome-first framing (Day 3), and embedded indirect questions (Day 5).',
  tryIt: [
    {
      id: 'd7-try-1',
      prompt: 'Which sentence blends a concession, clear stance, and option smoothly?',
      options: [
        'While I appreciate the urgency, I would hold off on extra scope and protect the launch window.',
        'Maybe sorry, but we could not do extra things possibly.',
        'Stop adding stuff because launch is too close right now.',
      ],
      correctIndex: 0,
      rationale: 'It combines Day 1 and Day 2 patterns in a single poised sentence.',
    },
    {
      id: 'd7-try-2',
      prompt: 'Which follow-up uses accurate indirect question word order?',
      options: [
        'It would help to know which feature carries the highest priority for launch.',
        'It would help to know which feature does carry priority.',
        'Tell me what is the highest priority?',
      ],
      correctIndex: 0,
      rationale: 'Embedded statement word order keeps tone collaborative and grammatical.',
    },
  ],
  phrases: [
    'The short version is that',
    'While I appreciate the urgency',
    'I would hold off on',
    'What would strengthen this is',
    'it would help to know',
    'On balance, I lean toward',
  ],
  selfChecks: [
    'Stated a clear recommendation without vague hedges.',
    'Used at least one concession clause or outcome-first opener.',
    'Included one crisp clarifying question or actionable trade-off.',
  ],
  testBank: [
    {
      id: 'd7-t1',
      prompt: 'Pick the sentence with zero hedging and crisp authority:',
      options: [
        'I would hold off on adding new scope at this stage.',
        'Maybe we could possibly not add too much right now.',
        'I feel like scope is kind of big maybe.',
      ],
      correctIndex: 0,
      rationale: '"I would hold off on..." combines directness with diplomacy.',
    },
    {
      id: 'd7-t2',
      prompt: 'Which opener frames a status note outcome-first?',
      options: [
        'The short version is that core delivery remains on track.',
        'First let me explain Monday morning email history.',
        'So a lot of weird things happened this week.',
      ],
      correctIndex: 0,
      rationale: 'Leading with the summary respects the listener’s time.',
    },
    {
      id: 'd7-t3',
      prompt: 'Complete the cleft feedback sentence: "______ clearer success criteria."',
      options: [
        'What would strengthen this is',
        'What hurts you most is',
        'Which problem breaks is',
      ],
      correctIndex: 0,
      rationale: 'Cleft framing isolates one constructive upgrade cleanly.',
    },
    {
      id: 'd7-t4',
      prompt: 'Select the grammatically sound indirect question:',
      options: [
        'Could you clarify when the steering group meets?',
        'Could you clarify when does the steering group meet?',
        'Could you clarify when meets the steering group?',
      ],
      correctIndex: 0,
      rationale: 'Statement word order applies inside embedded questions.',
    },
    {
      id: 'd7-t5',
      prompt: 'Which marker introduces a weighed final leaning?',
      options: ['On balance', 'By heavy guess', 'In random sum'],
      correctIndex: 0,
      rationale: '"On balance" closes a balanced comparison crisply.',
    },
    {
      id: 'd7-t6',
      prompt: 'Choose the best "While" concession sentence:',
      options: [
        'While the request is reasonable, we need final figures before committing.',
        'While the request, but we cannot do.',
        'While reasonable, although maybe no.',
      ],
      correctIndex: 0,
      rationale: '"While" pairs directly with the main clause without needing "but".',
    },
    {
      id: 'd7-t7',
      prompt: 'Which option offers two constructive alternatives?',
      options: [
        'We can either phase the new feature next month or reduce scope elsewhere.',
        'Neither option is good so please cancel.',
        'Maybe do anything you decide later.',
      ],
      correctIndex: 0,
      rationale: '"Either... or..." drives pragmatic decision-making.',
    },
  ],
  recapSummary:
    'Week 1 built your calm executive baseline: clear stance verbs, concession clauses, outcome-first updates, constructive feedback, and crisp embedded questions.',
}
