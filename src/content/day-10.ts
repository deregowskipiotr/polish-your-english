import type { DayContent } from '@/domain'

export const day10: DayContent = {
  dayId: 10,
  dayType: 'standard',
  title: 'Explain a Technical Issue to Non-Specialists',
  modalityLabel: 'Speaking + Customer Note · ~20 min',
  prompt:
    'An API rate limit caused brief delays for a client dashboard. Explain what happened, what users experienced, and how you fixed it—using plain, jargon-free English.',
  wordTarget: 85,
  grammarTitle: 'Cause-and-effect clarity with active verbs and analogies',
  grammarNote:
    'Overly dense jargon ("asynchronous throttling queue saturation") alienates non-technical readers. Translate mechanisms into simple active verbs ("too many requests arrived at once, so the system paused new ones briefly").',
  tryIt: [
    {
      id: 'd10-try-1',
      prompt: 'Which explanation reads clearest to a non-technical buyer?',
      options: [
        'A spike in requests hit a safety cap, briefly slowing updates until we widened the limit.',
        'Our async ingress worker exhausted upstream token buckets under burst load.',
        'Some computer thing broke and then fixed itself.',
      ],
      correctIndex: 0,
      rationale: 'Everyday nouns ("safety cap", "widened the limit") convey accuracy without jargon.',
    },
    {
      id: 'd10-try-2',
      prompt: 'Which sentence clearly reassures the client about data integrity?',
      options: [
        'No data was lost—updates simply queued and caught up automatically.',
        'Probably your stuff is still somewhere okay.',
        'There were zero errors, except the slow part.',
      ],
      correctIndex: 0,
      rationale: 'Explicit reassurance addresses the reader’s biggest hidden worry.',
    },
  ],
  phrases: [
    'In plain terms',
    'a built-in safety cap',
    'No data was lost',
    'caught up automatically',
    'To prevent a repeat',
    'We have added early alerts',
  ],
  selfChecks: [
    'Avoided unexplained acronyms or engineering jargon.',
    'Stated plainly whether data or deadlines were affected.',
    'Closed with one preventative action already completed.',
  ],
  testBank: [
    {
      id: 'd10-t1',
      prompt: 'Which opener transitions smoothly from detail into plain English?',
      options: ['In plain terms', 'By raw word', 'Under basic speak'],
      correctIndex: 0,
      rationale: '"In plain terms" signals a clear, jargon-free explanation.',
    },
    {
      id: 'd10-t2',
      prompt: 'How do you describe delayed background jobs clearing after a fix?',
      options: [
        'Updates queued and caught up automatically.',
        'Updates ran back inside straightly.',
        'Updates chased forward by themselves.',
      ],
      correctIndex: 0,
      rationale: '"Caught up automatically" is natural, reassuring phrasing.',
    },
    {
      id: 'd10-t3',
      prompt: 'Complete: "______, we have doubled the threshold."',
      options: ['To prevent a repeat', 'For stopping twice again', 'To block next happen'],
      correctIndex: 0,
      rationale: '"To prevent a repeat" connects root cause directly to action.',
    },
    {
      id: 'd10-t4',
      prompt: 'What is the cleanest plain-English swap for "rate-limiter trigger"?',
      options: [
        'a built-in safety cap',
        'an electronic door wall',
        'a coding speed lock',
      ],
      correctIndex: 0,
      rationale: '"Built-in safety cap" accurately communicates intent without fear.',
    },
    {
      id: 'd10-t5',
      prompt: 'Which line addresses monitoring proactively?',
      options: [
        'We have added early alerts so we catch spikes before users notice.',
        'We will wait for clients to email next time.',
        'Hopefully it never happens again.',
      ],
      correctIndex: 0,
      rationale: 'Concrete monitoring signals operational maturity.',
    },
    {
      id: 'd10-t6',
      prompt: 'Why state "No data was lost" explicitly?',
      options: [
        'Stakeholders assume worst-case risk until told otherwise.',
        'It makes the email longer and more formal.',
        'It replaces the need to explain the cause.',
      ],
      correctIndex: 0,
      rationale: 'Addressing unspoken risk immediately restores trust.',
    },
  ],
  recapSummary:
    'Clarity beats technical vocabulary. Translate systems into everyday cause-and-effect, confirm what stayed safe, and finish with the safeguard you put in place.',
}
