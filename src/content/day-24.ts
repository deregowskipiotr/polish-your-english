import type { DayContent } from '@/domain'

export const day24: DayContent = {
  dayId: 24,
  dayType: 'standard',
  title: 'Think Critically About a Trend or Article',
  modalityLabel: 'Speaking + Commentary · ~20 min',
  prompt:
    'A widely shared article claims "AI tools will completely replace junior roles within two years." Offer a thoughtful, balanced critique: what rings true, what is overstated, and what actually shifts.',
  wordTarget: 95,
  grammarTitle: 'Distancing claims with "What the piece gets right / overlooks"',
  grammarNote:
    'Analytical English separates source claims from your own judgment ("The headline overstates...", "That rings true up to a point, yet..."). Balanced framing sounds sharp and intellectual without sounding reactionary.',
  tryIt: [
    {
      id: 'd24-try-1',
      prompt: 'Which opener delivers sharp, balanced commentary?',
      options: [
        'That claim rings true on routine tasks, yet it overlooks how judgment is actually built.',
        'This article is completely stupid and totally false.',
        'Yeah I agree 100% with every headline online.',
      ],
      correctIndex: 0,
      rationale: 'Partial agreement + exact blind spot signals strong analytical depth.',
    },
    {
      id: 'd24-try-2',
      prompt: 'Which phrase cleanly names an exaggeration?',
      options: [
        'The headline overstates the pace of change.',
        'The title screams big crazy lies.',
        'The words are super loud.',
      ],
      correctIndex: 0,
      rationale: '"Overstates" critiques proportion calmly and accurately.',
    },
  ],
  phrases: [
    'rings true up to a point',
    'overstates the pace of change',
    'What the piece overlooks is',
    'reshapes rather than replaces',
    'a subtler reality',
    'The harder question is how',
  ],
  selfChecks: [
    'Acknowledged one kernel of truth before pushing back.',
    'Identified one specific blind spot in the claim.',
    'Replaced the dramatic binary with a nuanced alternative.',
  ],
  testBank: [
    {
      id: 'd24-t1',
      prompt: 'Which phrase expresses partial agreement before nuance?',
      options: [
        'rings true up to a point',
        'sounds right to a corner',
        'hits true near a line',
      ],
      correctIndex: 0,
      rationale: '"Rings true up to a point" is classic analytical C1 phrasing.',
    },
    {
      id: 'd24-t2',
      prompt: 'Complete: "Automation often ______ early-career roles."',
      options: [
        'reshapes rather than replaces',
        'rebuilds instead of throwing',
        'breaks up without doing',
      ],
      correctIndex: 0,
      rationale: 'Alliterative contrast ("reshapes rather than replaces") lands crisply.',
    },
    {
      id: 'd24-t3',
      prompt: 'Which verb calmly flags an exaggerated headline?',
      options: ['overstates', 'screams out', 'blows wildly'],
      correctIndex: 0,
      rationale: '"Overstate" keeps criticism measured and credible.',
    },
    {
      id: 'd24-t4',
      prompt: 'Pick the clearest transition to a missing angle:',
      options: [
        'What the piece overlooks is the mentorship pipeline.',
        'Also the writer forgot random stuff.',
        'Another angry thing is missing.',
      ],
      correctIndex: 0,
      rationale: 'Cleft "What X overlooks is..." focuses commentary cleanly.',
    },
    {
      id: 'd24-t5',
      prompt: 'Which phrase moves debate past simplistic yes/no answers?',
      options: ['a subtler reality', 'a tiny secret', 'a smaller fake'],
      correctIndex: 0,
      rationale: '"A subtler reality" cues nuanced interpretation.',
    },
    {
      id: 'd24-t6',
      prompt: 'Choose the sharpest closing thought:',
      options: [
        'The harder question is how teams train judgment when routine drafts are automated.',
        'Anyway we will see what happens someday.',
        'End of opinion.',
      ],
      correctIndex: 0,
      rationale: 'Reframing around the deeper question elevates the entire argument.',
    },
  ],
  recapSummary:
    'Thoughtful critique avoids knee-jerk reactions. Grant what rings true, pinpoint what the claim overstates or overlooks, and close with the harder question worth discussing.',
}
