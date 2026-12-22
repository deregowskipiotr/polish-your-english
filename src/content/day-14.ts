import type { DayContent } from '@/domain'

export const day14: DayContent = {
  dayId: 14,
  dayType: 'review',
  title: 'Week 2 Review: Diplomacy, Clarity & Composure',
  modalityLabel: 'Speaking + Executive Reply · ~25 min',
  prompt:
    'A client asks for an out-of-scope addition after a minor delay on your side. Own the delay cleanly, set fair scope terms with a conditional, translate one technical risk into plain English, and offer a follow-up timeline.',
  wordTarget: 105,
  grammarTitle: 'Weaving conditionals, active ownership, and plain-English bridges',
  grammarNote:
    'Week 2 combined calm boundaries ("provided we..."), gracious dissent ("Where I hesitate is..."), jargon-free translation ("In plain terms..."), and honest Q&A ownership ("What I can confirm is...").',
  tryIt: [
    {
      id: 'd14-try-1',
      prompt: 'Which sentence owns a slip while protecting scope?',
      options: [
        'The delay is on me, and we are happy to fold the extra export in provided we treat it as a separate add-on.',
        'Sorry, maybe the system slipped and I guess free extras are okay.',
        'No extras ever, wait until next year.',
      ],
      correctIndex: 0,
      rationale: 'Active accountability pairs seamlessly with a firm commercial boundary.',
    },
    {
      id: 'd14-try-2',
      prompt: 'Which line cleanly translates technical risk for a buyer?',
      options: [
        'In plain terms, adding live sync now could trigger a safety cap and slow dashboards.',
        'Live sync breaks token bucket throughput.',
        'It is just complicated computer stuff.',
      ],
      correctIndex: 0,
      rationale: 'Clear cause-and-effect preserves credibility without hiding behind jargon.',
    },
  ],
  phrases: [
    'That is on me',
    'Happy to fold that in',
    'Where I hesitate is',
    'In plain terms',
    'What I can confirm is',
    'Going forward, I will',
  ],
  selfChecks: [
    'Owned the delay directly in active voice.',
    'Tied extra scope to a clear conditional trade-off.',
    'Translated technical detail into plain business impact.',
  ],
  testBank: [
    {
      id: 'd14-t1',
      prompt: 'Complete: "We can add reporting, ______ we move launch by three days."',
      options: ['provided', 'despite', 'until unless'],
      correctIndex: 0,
      rationale: '"Provided" smoothly attaches a fair condition.',
    },
    {
      id: 'd14-t2',
      prompt: 'Which phrase opens a respectful disagreement with leadership?',
      options: [
        'Where I hesitate is shipping without a lean round of checks.',
        'Your plan is obviously flawed.',
        'I will stay quiet even though it fails.',
      ],
      correctIndex: 0,
      rationale: 'Naming hesitation keeps dialogue constructive.',
    },
    {
      id: 'd14-t3',
      prompt: 'Pick the jargon-free explanation:',
      options: [
        'In plain terms, the system paused requests to protect stability.',
        'The ingress limiter tripped circuit states.',
        'Everything just exploded randomly.',
      ],
      correctIndex: 0,
      rationale: 'Plain English communicates accurately to every audience.',
    },
    {
      id: 'd14-t4',
      prompt: 'Which response handles an unknown figure during Q&A?',
      options: [
        'I would rather verify than guess—I will circle back today.',
        'Let me guess roughly thirty percent.',
        'Skip that question please.',
      ],
      correctIndex: 0,
      rationale: 'Verification preserves trust far better than guessing.',
    },
    {
      id: 'd14-t5',
      prompt: 'Which contrast frame sharpens a pitch?',
      options: [
        'Rather than repeating status calls, let’s pilot one shared note.',
        'Status calls are bad and I dislike them.',
        'Maybe try writing something sometime.',
      ],
      correctIndex: 0,
      rationale: 'Parallel "Rather than..." contrast highlights tangible relief.',
    },
    {
      id: 'd14-t6',
      prompt: 'Which sentence reflects active ownership?',
      options: [
        'That is on me—I missed Tuesday’s review window.',
        'The review window was unfortunately missed.',
        'Circumstances made Tuesday vanish.',
      ],
      correctIndex: 0,
      rationale: 'Active framing earns faster forgiveness and trust.',
    },
  ],
  recapSummary:
    'Halfway through the studio: you now handle negotiation, upward disagreement, plain-English translation, tough Q&A, and accountability with one consistent calm voice.',
}
