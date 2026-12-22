import type { DayContent } from '@/domain'

export const day27: DayContent = {
  dayId: 27,
  dayType: 'standard',
  title: 'Think Fast With Inversion & Emphasis',
  modalityLabel: 'Speaking + Keynote Close · ~20 min',
  prompt:
    'Close a short team town hall by highlighting why consistency beats occasional intensity. Use one polished emphatic structure to make your closing line linger.',
  wordTarget: 85,
  grammarTitle: 'Subtle C1 emphasis: cleft sentences and "Not only..., but..."',
  grammarNote:
    'Use emphasis sparingly—one sharp sentence per talk hits harder than five loud ones. Frames like "What separates good teams from great ones is..." or "Not only did we hit the date, we kept quality high" create memorable cadence.',
  tryIt: [
    {
      id: 'd27-try-1',
      prompt: 'Pick the grammatically accurate inversion after "Not only":',
      options: [
        'Not only did we hit the deadline, we also preserved quality.',
        'Not only we hit the deadline, we also preserved quality.',
        'Not only hitting deadline, preserved quality.',
      ],
      correctIndex: 0,
      rationale: 'Fronted "Not only" triggers auxiliary inversion ("did we hit").',
    },
    {
      id: 'd27-try-2',
      prompt: 'Which closing line carries quiet rhetorical punch?',
      options: [
        'What endures is not the sprint we survived, but the habits we kept.',
        'So thanks everyone, goodbye and bye.',
        'Everything is very very awesome now.',
      ],
      correctIndex: 0,
      rationale: 'A clean cleft contrast creates natural rhythm and stays memorable.',
    },
  ],
  phrases: [
    'Not only did we',
    'What separates steady progress from',
    'rarely comes down to',
    'It is easy to overlook',
    'compounds quietly over time',
    'That is the standard worth keeping',
  ],
  selfChecks: [
    'Used exactly one emphatic cleft or inversion structure naturally.',
    'Checked subject-auxiliary inversion after "Not only".',
    'Finished on a calm, memorable final sentence.',
  ],
  testBank: [
    {
      id: 'd27-t1',
      prompt: 'Choose the correct inversion with "Not only":',
      options: [
        'Not only did the team finish early, they documented every step.',
        'Not only the team finished early, they documented every step.',
        'Not only finished the team early, documented steps.',
      ],
      correctIndex: 0,
      rationale: 'Negative/restrictive openers like "Not only" invert subject and auxiliary.',
    },
    {
      id: 'd27-t2',
      prompt: 'Complete: "Long-term fluency ______."',
      options: [
        'compounds quietly over time',
        'stacks noisily by clock',
        'multiplies loudly near week',
      ],
      correctIndex: 0,
      rationale: '"Compounds quietly over time" is vivid, restrained C1 metaphor.',
    },
    {
      id: 'd27-t3',
      prompt: 'Which phrase means "is seldom caused by"?',
      options: ['rarely comes down to', 'barely falls below', 'never jumps into'],
      correctIndex: 0,
      rationale: '"Comes down to" highlights the decisive underlying factor.',
    },
    {
      id: 'd27-t4',
      prompt: 'Which cleft opener creates poise and focus?',
      options: [
        'What separates steady progress from burnout is pacing.',
        'That separates pacing is good.',
        'Which separating thing is pacing.',
      ],
      correctIndex: 0,
      rationale: '"What X is Y" spotlights the key idea gracefully.',
    },
    {
      id: 'd27-t5',
      prompt: 'Why use emphatic structures sparingly?',
      options: [
        'When every sentence is dramatic, nothing stands out.',
        'They are forbidden in spoken English.',
        'They shorten every sentence too much.',
      ],
      correctIndex: 0,
      rationale: 'Restraint gives your single key line real weight.',
    },
    {
      id: 'd27-t6',
      prompt: 'Pick the closing line with quiet authority:',
      options: [
        'That is the standard worth keeping.',
        'So yeah hope you liked it.',
        'Okay meeting over now.',
      ],
      correctIndex: 0,
      rationale: 'Crisp declarative closers linger in memory.',
    },
  ],
  recapSummary:
    'One well-placed rhetorical turn outweighs ten exaggerated adjectives. Use "Not only did we..." or a clean cleft contrast once—and let silence carry the final beat.',
}
