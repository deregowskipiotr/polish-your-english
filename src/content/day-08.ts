import type { DayContent } from '@/domain'

export const day08: DayContent = {
  dayId: 8,
  dayType: 'standard',
  title: 'Negotiate Scope Without Sounding Defensive',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt:
    'A partner asks to fold an extra deliverable into your existing agreement for free. Stay warm, acknowledge the value of the idea, and tie any extra work to scope or budget.',
  wordTarget: 85,
  grammarTitle: 'Conditionals with "provided that" and "happy to... as long as"',
  grammarNote:
    'Saying "no, that is out of scope" sounds rigid. Linking agreement to a condition ("We would be glad to include that, provided we adjust...") keeps the tone generous while protecting boundaries.',
  tryIt: [
    {
      id: 'd8-try-1',
      prompt: 'Which sentence protects scope while keeping momentum positive?',
      options: [
        'Happy to fold that in, provided we push the handover back by a week.',
        'That was not in the contract so stop asking.',
        'Sure maybe we can do it for free somehow.',
      ],
      correctIndex: 0,
      rationale: '"Provided we..." turns refusal into a transparent exchange.',
    },
    {
      id: 'd8-try-2',
      prompt: 'Choose the most diplomatic phrase for pricing extra work:',
      options: [
        'Treat this as a separate add-on so the original budget stays intact.',
        'You need to pay us way more money now.',
        'We do not do favors like this.',
      ],
      correctIndex: 0,
      rationale: 'Framing around the original budget sounds neutral and commercial.',
    },
  ],
  phrases: [
    'Happy to fold that in',
    'provided we adjust',
    'outside the original scope',
    'as a separate add-on',
    'keeps the core timeline intact',
    'Which trade-off suits you better',
  ],
  selfChecks: [
    'Acknowledged the extra idea positively before setting terms.',
    'Used a clear conditional link ("provided..." or "as long as...").',
    'Offered a choice rather than a flat wall.',
  ],
  testBank: [
    {
      id: 'd8-t1',
      prompt: 'Complete: "We can include localization, ______ we extend testing by four days."',
      options: ['provided', 'unless if', 'despite'],
      correctIndex: 0,
      rationale: '"Provided (that)" states the exact condition required for saying yes.',
    },
    {
      id: 'd8-t2',
      prompt: 'Which phrasing politely flags unbudgeted extras?',
      options: [
        'This sits outside the original scope.',
        'This is completely banned by us.',
        'You are breaking all the rules.',
      ],
      correctIndex: 0,
      rationale: '"Sits outside the original scope" stays objective and unemotional.',
    },
    {
      id: 'd8-t3',
      prompt: 'Which option frames an incremental fee neutrally?',
      options: [
        'We can quote it as a separate add-on.',
        'We will charge extra punishment fees.',
        'Pay double if you want extras.',
      ],
      correctIndex: 0,
      rationale: '"Separate add-on" is clean commercial terminology.',
    },
    {
      id: 'd8-t4',
      prompt: 'Which verb pairs naturally with incorporating an extra item?',
      options: ['fold that in', 'stuff that over', 'push that up-in'],
      correctIndex: 0,
      rationale: '"Fold [something] in" means seamlessly integrate into an existing plan.',
    },
    {
      id: 'd8-t5',
      prompt: 'Pick the closing question that preserves goodwill:',
      options: [
        'Which trade-off suits you better?',
        'Do you finally accept my terms?',
        'Take it or leave it.',
      ],
      correctIndex: 0,
      rationale: 'Inviting a choice between options keeps negotiation collaborative.',
    },
    {
      id: 'd8-t6',
      prompt: 'Complete: "Splitting this into Phase 2 ______."',
      options: [
        'keeps the core timeline intact',
        'holds the main time unbroken-like',
        'leaves the schedule not brokened',
      ],
      correctIndex: 0,
      rationale: '"Keep [the timeline] intact" is crisp C1 collocation.',
    },
  ],
  recapSummary:
    'Strong negotiators rarely lead with "no." They say "yes, provided..."—tying added value cleanly to time, scope, or a separate add-on.',
}
