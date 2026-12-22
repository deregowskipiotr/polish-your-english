import type { DayContent } from '@/domain'

export const day11: DayContent = {
  dayId: 11,
  dayType: 'standard',
  title: 'Make a Crisp Pitch Using Contrast',
  modalityLabel: 'Speaking + Intro Paragraph · ~20 min',
  prompt:
    'Introduce a new internal habit or workflow to skeptical teammates in 90 seconds. Contrast the current friction with the payoff of trying it for two weeks.',
  wordTarget: 85,
  grammarTitle: 'Balanced "rather than" and "instead of" contrast frames',
  grammarNote:
    'Flat pitches list features. Persuasive C1 pitches pivot sharply from pain to relief using balanced parallel contrast ("Rather than spending an hour in status calls, we post one brief note...").',
  tryIt: [
    {
      id: 'd11-try-1',
      prompt: 'Which parallel contrast sounds cleanest?',
      options: [
        'Rather than sitting in weekly status calls, we can share a two-minute async note.',
        'Rather than sit in calls, sharing async notes happens.',
        'Instead weekly calls, we doing async note.',
      ],
      correctIndex: 0,
      rationale: 'Parallel "-ing" structures ("sitting" / "share" or matched clauses) keep rhythm sharp.',
    },
    {
      id: 'd11-try-2',
      prompt: 'Which line lowers resistance to trying something new?',
      options: [
        'Let’s pilot it for two weeks and keep what works.',
        'Everyone must adopt this permanently starting today.',
        'I promise it is the best idea ever made.',
      ],
      correctIndex: 0,
      rationale: 'Time-boxed experiments feel safe and pragmatic to skeptics.',
    },
  ],
  phrases: [
    'Rather than spending',
    'cuts out the back-and-forth',
    'frees up focus time',
    'pilot it for two weeks',
    'If it pulls its weight',
    'we can roll it out more broadly',
  ],
  selfChecks: [
    'Contrasted current friction with the proposed improvement.',
    'Proposed a reversible, low-risk pilot.',
    'Defined a concrete signal for keeping or dropping it.',
  ],
  testBank: [
    {
      id: 'd11-t1',
      prompt: 'Which phrase means removing unnecessary message chains?',
      options: [
        'cuts out the back-and-forth',
        'breaks up the front-and-behind',
        'stops the talk-and-walk',
      ],
      correctIndex: 0,
      rationale: '"Back-and-forth" is idiomatic for repetitive coordination.',
    },
    {
      id: 'd11-t2',
      prompt: 'Complete: "If the workflow ______, we adopt it for Q3."',
      options: ['pulls its weight', 'lifts its box', 'holds its body'],
      correctIndex: 0,
      rationale: '"Pull its weight" means justify its cost or effort through results.',
    },
    {
      id: 'd11-t3',
      prompt: 'Choose the parallel sentence using "rather than":',
      options: [
        'Rather than repeating updates twice, we keep one shared log.',
        'Rather than to repeat updates, one log keeping.',
        'Rather than repetition, shared log.',
      ],
      correctIndex: 0,
      rationale: '"Rather than + gerund" pairs smoothly with a crisp main clause.',
    },
    {
      id: 'd11-t4',
      prompt: 'Which phrase means expanding a trial to the whole organization?',
      options: [
        'roll it out more broadly',
        'push it wide outside',
        'turn it open everywhere',
      ],
      correctIndex: 0,
      rationale: '"Roll out" is standard phrasing for staged adoption.',
    },
    {
      id: 'd11-t5',
      prompt: 'Pick the sentence expressing a reversible trial:',
      options: [
        'Let’s pilot it for two weeks and judge it on real time saved.',
        'Everyone has to switch forever immediately.',
        'Try it whenever you feel bored.',
      ],
      correctIndex: 0,
      rationale: 'Time-boxed pilots reduce adoption friction.',
    },
    {
      id: 'd11-t6',
      prompt: 'Complete: "Async briefs ______ for deep work."',
      options: [
        'free up focus time',
        'open empty brain hours',
        'release free attention',
      ],
      correctIndex: 0,
      rationale: '"Free up" collocates naturally with time, budget, and capacity.',
    },
  ],
  recapSummary:
    'Contrast makes change tangible. Show what friction disappears, propose a two-week pilot, and tie full rollout to whether the habit pulls its weight.',
}
