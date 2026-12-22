import type { DayContent } from '@/domain'

export const day09: DayContent = {
  dayId: 9,
  dayType: 'standard',
  title: 'Disagree With a Senior Voice Gracefully',
  modalityLabel: 'Speaking + Comment · ~20 min',
  prompt:
    'In a planning call, your director proposes cutting user research to save two weeks. Express a respectful counterpoint focused on risk and evidence.',
  wordTarget: 85,
  grammarTitle: 'Distancing disagreements with "I see the case for..., though..."',
  grammarNote:
    'Blunt opposition triggers defensiveness. Validate the intent first ("I see the appeal of..."), then frame your counter-angle around evidence ("Where I hesitate is...") rather than attacking the person.',
  tryIt: [
    {
      id: 'd9-try-1',
      prompt: 'Choose the sharpest respectful disagreement:',
      options: [
        'I see the appeal of moving faster; where I hesitate is skipping research before a costly build.',
        'Cutting research is a terrible idea and you are wrong.',
        'Well sure whatever you think boss, maybe research matters.',
      ],
      correctIndex: 0,
      rationale: 'Validating the goal before pinpointing the risk elevates the debate.',
    },
    {
      id: 'd9-try-2',
      prompt: 'Which phrase softens delivery without erasing your stance?',
      options: [
        'To offer a slightly different perspective',
        'Not to be rude maybe possibly sorry',
        'Actually you forgot everything about users',
      ],
      correctIndex: 0,
      rationale: 'It invites dialogue clearly while owning the viewpoint.',
    },
  ],
  phrases: [
    'I see the appeal of',
    'Where I hesitate is',
    'a slightly different perspective',
    'run a lean round instead',
    'the cost of fixing it later',
    'That gives us faster signal',
  ],
  selfChecks: [
    'Validated the director’s underlying goal first.',
    'Pinned the counterpoint to risk or rework cost.',
    'Proposed a lighter compromise instead of only objecting.',
  ],
  testBank: [
    {
      id: 'd9-t1',
      prompt: 'Which stem introduces a measured reservation?',
      options: [
        'Where I hesitate is assuming we already know user needs.',
        'You are obviously mistaken about users.',
        'I hate skipping steps always.',
      ],
      correctIndex: 0,
      rationale: '"Where I hesitate is..." flags concern without hostility.',
    },
    {
      id: 'd9-t2',
      prompt: 'Complete: "I ______ saving two weeks, though rework could erase that gain."',
      options: ['see the appeal of', 'look the shine on', 'watch the nice in'],
      correctIndex: 0,
      rationale: '"See the appeal of" validates the logic behind the opposing idea.',
    },
    {
      id: 'd9-t3',
      prompt: 'Which phrase proposes a smaller version of a research step?',
      options: [
        'run a lean round instead',
        'do a thin circle instead',
        'play a tiny turn instead',
      ],
      correctIndex: 0,
      rationale: '"Lean round" is concise, authentic product/business English.',
    },
    {
      id: 'd9-t4',
      prompt: 'What does "faster signal" mean in decision-making?',
      options: [
        'Quick, early evidence that validates or challenges an assumption.',
        'A louder microphone in meetings.',
        'Sending emails twice as quickly.',
      ],
      correctIndex: 0,
      rationale: '"Signal" is idiomatic C1 usage for actionable evidence.',
    },
    {
      id: 'd9-t5',
      prompt: 'Pick the sentence that frames disagreement around consequences:',
      options: [
        'The cost of fixing a wrong flow later outweighs a three-day check now.',
        'I just prefer doing research because I like it.',
        'Trust me, everyone always makes mistakes.',
      ],
      correctIndex: 0,
      rationale: 'Comparing immediate effort with downstream cost keeps the argument objective.',
    },
    {
      id: 'd9-t6',
      prompt: 'Which opener signals dissent politely in a group meeting?',
      options: [
        'Could I offer a slightly different perspective?',
        'Let me interrupt because that makes no sense.',
        'Sorry sorry sorry I disagree totally.',
      ],
      correctIndex: 0,
      rationale: 'Composed framing signals confidence and invites openness.',
    },
  ],
  recapSummary:
    'Disagreeing upward works best when you honor the goal, isolate one concrete risk, and pair your objection with a leaner alternative.',
}
