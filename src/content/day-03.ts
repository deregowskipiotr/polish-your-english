import type { DayContent } from '@/domain'

export const day03: DayContent = {
  dayId: 3,
  dayType: 'standard',
  title: 'Summarize a Complex Update in 60 Seconds',
  modalityLabel: 'Speaking + Status Note · ~20 min',
  prompt:
    'A vendor delay affected your rollout plan, but you found a workaround. Give a calm executive summary covering the current status, the impact, and your mitigation.',
  wordTarget: 85,
  grammarTitle: 'Front-loading outcomes with participle clauses',
  grammarNote:
    'Avoid narrating events chronologically ("First they emailed, then I checked..."). Lead with the outcome using compact framing ("Following a vendor delay, we shifted...") so busy listeners grasp the situation immediately.',
  tryIt: [
    {
      id: 'd3-try-1',
      prompt: 'Which opener delivers the update with executive clarity?',
      options: [
        'So yesterday morning I got a weird message and then I talked to Dave.',
        'Following a two-day vendor delay, we have activated a backup plan to hold our launch date.',
        'There was a delay from somebody and maybe things are okay.',
      ],
      correctIndex: 1,
      rationale: 'Outcome-first framing gives the headline and resolution in one breath.',
    },
    {
      id: 'd3-try-2',
      prompt: 'Choose the clearest wording for the current status:',
      options: [
        'The short version is that core launch scope remains on track.',
        'Basically maybe the project is kind of fine mostly.',
        'Long story about emails that happened all week.',
      ],
      correctIndex: 0,
      rationale: '"The short version is that..." cues a crisp takeaway before supporting detail.',
    },
  ],
  phrases: [
    'The short version is that',
    'Following a brief delay',
    'to keep impact minimal',
    'remains on track',
    'Our contingency plan is to',
    'I will flag any change immediately',
  ],
  selfChecks: [
    'Led with the headline status instead of a timeline story.',
    'Named one concrete mitigation clearly.',
    'Stated when I would send the next update.',
  ],
  testBank: [
    {
      id: 'd3-t1',
      prompt: 'Which phrase cleanly signals an executive summary?',
      options: [
        'The short version is that',
        'The small talking about',
        'For cutting long things',
      ],
      correctIndex: 0,
      rationale: '"The short version is that..." signals a concise high-level conclusion.',
    },
    {
      id: 'd3-t2',
      prompt: 'Complete: "Core testing ______ for Thursday."',
      options: ['remains on track', 'stays on rail', 'keeps in road'],
      correctIndex: 0,
      rationale: '"Remain on track" is the fixed collocation for schedule status.',
    },
    {
      id: 'd3-t3',
      prompt: 'Which option correctly uses a cause-and-effect opener?',
      options: [
        'Following a brief delay, we rerouted shipments overnight.',
        'Followed by brief delay, shipments were maybe rerouted.',
        'Because brief delay happened, we start talking.',
      ],
      correctIndex: 0,
      rationale: '"Following + noun" cleanly links the preceding event to the action taken.',
    },
    {
      id: 'd3-t4',
      prompt: 'Which phrase introduces a fallback measure?',
      options: [
        'Our contingency plan is to',
        'Our accident wish is to',
        'Our maybe paper says to',
      ],
      correctIndex: 0,
      rationale: '"Contingency plan" is exact C1 vocabulary for a prepared backup option.',
    },
    {
      id: 'd3-t5',
      prompt: 'Pick the most reassuring ownership statement:',
      options: [
        'I will flag any change immediately.',
        'Maybe you will hear something later somehow.',
        'Ask me again if anything breaks.',
      ],
      correctIndex: 0,
      rationale: '"Flag any change" shows proactive monitoring without overpromising.',
    },
    {
      id: 'd3-t6',
      prompt: 'Choose the natural phrasing for reducing disruption:',
      options: [
        'to keep impact minimal',
        'for holding damage tiny-like',
        'to let harm stay lowish',
      ],
      correctIndex: 0,
      rationale: '"Keep impact minimal" is concise and idiomatic in stakeholder updates.',
    },
  ],
  recapSummary:
    'Strong updates lead with status, name the risk once, and pivot to the workaround. Front-loaded clauses let leaders understand your point in under a minute.',
}
