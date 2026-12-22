import type { DayContent } from '@/domain'

export const day21: DayContent = {
  dayId: 21,
  dayType: 'review',
  title: 'Week 3 Review: Stories, Facilitation & Judgment',
  modalityLabel: 'Speaking + Decision Brief · ~25 min',
  prompt:
    'A team discussion is circling around an uncertain product bet. Share a two-sentence lesson from past experience, redirect the room cleanly, surface one untested assumption, and make a concise recommendation.',
  wordTarget: 105,
  grammarTitle: 'Blending narrative contrast, facilitation, and epistemic framing',
  grammarNote:
    'Week 3 elevated you from clear phrasing to executive influence: fast narrative turns (Day 15), coaching prompts (Day 16), meeting resets (Day 17), assumption checks (Day 18), and crisp brevity under uncertainty (Days 19–20).',
  tryIt: [
    {
      id: 'd21-try-1',
      prompt: 'Which line cleanly redirects a drifting call toward a decision?',
      options: [
        'Conscious of the clock, let’s park the pricing debate and decide on the pilot scope.',
        'Stop talking about pricing because I am annoyed.',
        'Maybe let’s schedule four more meetings.',
      ],
      correctIndex: 0,
      rationale: 'Acknowledging the clock plus parking tangents maintains harmony and focus.',
    },
    {
      id: 'd21-try-2',
      prompt: 'Which sentence surfaces an assumption without losing authority?',
      options: [
        'One assumption worth testing is whether users spot the feature unprompted.',
        'You obviously forgot to think about users.',
        'Probably everything fails anyway.',
      ],
      correctIndex: 0,
      rationale: 'Testable framing keeps the group curious and aligned.',
    },
  ],
  phrases: [
    'The turning point came when',
    'Conscious of the clock',
    'One assumption worth testing is',
    'Given what we know today',
    'The bottom line is',
    'All I need from you is',
  ],
  selfChecks: [
    'Included one brief narrative pivot or concrete lesson.',
    'Surfaced one testable assumption neutrally.',
    'Closed with a crisp bottom line and explicit ask.',
  ],
  testBank: [
    {
      id: 'd21-t1',
      prompt: 'Which phrase pairs a scene-setter with a sudden lesson?',
      options: [
        'We were gearing up to launch when feedback exposed a blind spot.',
        'We geared up when feedback exposes tomorrow.',
        'We gearing up and then email happened.',
      ],
      correctIndex: 0,
      rationale: 'Past continuous + past simple delivers clean narrative contrast.',
    },
    {
      id: 'd21-t2',
      prompt: 'Complete: "Send ______ before spending days polishing slides."',
      options: ['a rough skeleton', 'a big paper wall', 'a heavy final copy'],
      correctIndex: 0,
      rationale: 'Inviting a rough skeleton coaches ownership without perfectionism.',
    },
    {
      id: 'd21-t3',
      prompt: 'Which phrase neutrally labels an unproven belief?',
      options: [
        'a hunch rather than verified behavior',
        'an embarrassing guess',
        'a total lie',
      ],
      correctIndex: 0,
      rationale: 'Neutral distinction encourages objective verification.',
    },
    {
      id: 'd21-t4',
      prompt: 'Choose the calibrated recommendation under uncertainty:',
      options: [
        'Given what we know today, I recommend starting with a 30-day review point.',
        'It is impossible to decide until we know everything.',
        'There is zero risk whatsoever.',
      ],
      correctIndex: 0,
      rationale: 'Calibrated judgment acknowledges limits while moving forward.',
    },
    {
      id: 'd21-t5',
      prompt: 'Pick the tighter rewrite of "perform an evaluation of options":',
      options: ['evaluate options', 'do an evaluation procedure', 'make assessing'],
      correctIndex: 0,
      rationale: 'Direct verbs eliminate bureaucratic clutter.',
    },
    {
      id: 'd21-t6',
      prompt: 'Which line cleanly flags a single exception in a brief?',
      options: ['The only caveat is', 'The big sad fear is', 'The weird stop is'],
      correctIndex: 0,
      rationale: '"Caveat" introduces a condition succinctly.',
    },
  ],
  recapSummary:
    'Week 3 sharpened your room presence: concise storytelling, coaching over rescuing, calm facilitation, sharp assumption checks, and four-sentence executive brevity.',
}
