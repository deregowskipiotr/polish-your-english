import type { DayContent } from '@/domain'

export const day19: DayContent = {
  dayId: 19,
  dayType: 'standard',
  title: 'Make a Recommendation Under Uncertainty',
  modalityLabel: 'Speaking + Decision Note · ~20 min',
  prompt:
    'Market data is incomplete, but your team must pick between entering Region A or Region B before Friday. State your best judgment, name the main risk, and outline how you will monitor early results.',
  wordTarget: 90,
  grammarTitle: 'Epistemic precision: "On current evidence", "unlikely to", "remains open"',
  grammarNote:
    'Real decisions rarely have 100% certainty. Replace shaky fillers ("I don’t know maybe...") with calibrated probability language ("Given what we know today...", "The bigger risk appears to be...").',
  tryIt: [
    {
      id: 'd19-try-1',
      prompt: 'Which sentence commits decisively while staying honest about uncertainty?',
      options: [
        'Given what we know today, I recommend starting in Region A with a clear 30-day review point.',
        'Because data is incomplete, let’s delay forever.',
        'I am 100% guaranteed Region A cannot fail.',
      ],
      correctIndex: 0,
      rationale: 'Calibrated conviction combines honest limits with forward motion.',
    },
    {
      id: 'd19-try-2',
      prompt: 'Pick the clearest phrase for setting a trigger to change course:',
      options: [
        'If early conversion trails target, we pivot without sunk-cost hesitation.',
        'If it goes badly, we will probably panic.',
        'Let’s never revisit the plan.',
      ],
      correctIndex: 0,
      rationale: 'Pre-committing to a review threshold makes bold decisions safer.',
    },
  ],
  phrases: [
    'Given what we know today',
    'the data is admittedly incomplete',
    'with a clear review point',
    'reversibility makes this easier',
    'early indicators to watch',
    'adjust course if needed',
  ],
  selfChecks: [
    'Named what is still uncertain without freezing.',
    'Picked one explicit option rather than sitting on the fence.',
    'Defined one early indicator and review checkpoint.',
  ],
  testBank: [
    {
      id: 'd19-t1',
      prompt: 'Which phrase acknowledges incomplete information gracefully?',
      options: [
        'The data is admittedly incomplete, yet the direction is consistent.',
        'Everything is blindly random.',
        'We know literally zero facts.',
      ],
      correctIndex: 0,
      rationale: '"Admittedly" cleanly concedes a limit before pivoting to judgment.',
    },
    {
      id: 'd19-t2',
      prompt: 'Complete: "Starting small lets us ______ after week four."',
      options: ['adjust course if needed', 'flip wheel randomly', 'stop road quickly'],
      correctIndex: 0,
      rationale: '"Adjust course" is idiomatic executive English for steering based on feedback.',
    },
    {
      id: 'd19-t3',
      prompt: 'Which phrase pairs a clear commitment with current evidence?',
      options: [
        'Given what we know today, Region A is the stronger bet.',
        'Because of magic guessing, Region A maybe.',
        'Region A is guaranteed forever with zero doubt.',
      ],
      correctIndex: 0,
      rationale: '"Given what we know today" sets honest epistemic framing.',
    },
    {
      id: 'd19-t4',
      prompt: 'What does "early indicators to watch" refer to?',
      options: [
        'Leading signals that show quickly whether a decision is working.',
        'Traffic lights outside the office.',
        'End-of-year audit reports.',
      ],
      correctIndex: 0,
      rationale: 'Tracking leading indicators lowers risk under uncertainty.',
    },
    {
      id: 'd19-t5',
      prompt: 'Why mention "reversibility" when recommending under uncertainty?',
      options: [
        'Low-cost reversible choices merit faster action than permanent bets.',
        'It avoids accountability for outcomes.',
        'It means refusing to choose either option.',
      ],
      correctIndex: 0,
      rationale: 'Distinguishing reversible vs. irreversible calls sharpens judgment.',
    },
    {
      id: 'd19-t6',
      prompt: 'Which sentence avoids sitting on the fence?',
      options: [
        'I recommend launching in Region A with a 30-day review point.',
        'Both regions are interesting in different ways so good luck.',
        'Maybe Region A or maybe Region B or neither.',
      ],
      correctIndex: 0,
      rationale: 'A clear recommendation plus checkpoint beats indefinite deferral.',
    },
  ],
  recapSummary:
    'Leadership shows up when data is imperfect. State what is admittedly unknown, commit to the strongest bet today, and attach a concrete review point.',
}
