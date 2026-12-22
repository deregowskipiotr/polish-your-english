import type { DayContent } from '@/domain'

export const day18: DayContent = {
  dayId: 18,
  dayType: 'standard',
  title: 'Challenge an Unstated Assumption',
  modalityLabel: 'Speaking + Comment · ~20 min',
  prompt:
    'Your team assumes customers will naturally discover a newly launched feature without onboarding prompts. Surface that assumption politely and suggest a quick validation step.',
  wordTarget: 85,
  grammarTitle: 'Modal hedging for sharp inquiry ("Are we assuming...?", "It might be worth...")',
  grammarNote:
    'Notice the difference between timid hedging ("maybe possibly") and analytical questioning ("One assumption worth checking is whether..."). Precision turns skepticism into shared problem-solving.',
  tryIt: [
    {
      id: 'd18-try-1',
      prompt: 'Which question surfaces an assumption without sounding cynical?',
      options: [
        'One assumption worth testing is whether users will notice the feature unprompted.',
        'You are naive if you think anyone finds that.',
        'Nobody ever looks at anything anyway.',
      ],
      correctIndex: 0,
      rationale: 'Framing an idea as a testable assumption invites curiosity rather than ego.',
    },
    {
      id: 'd18-try-2',
      prompt: 'Pick the sentence that distinguishes facts from beliefs:',
      options: [
        'Right now that is a hunch rather than verified behavior.',
        'Everything you said is totally fake.',
        'I know the future for certain.',
      ],
      correctIndex: 0,
      rationale: '"A hunch rather than verified behavior" draws a sharp, neutral boundary.',
    },
  ],
  phrases: [
    'One assumption worth testing is',
    'a hunch rather than verified',
    'unprompted',
    'What evidence would change our mind',
    'sanity-check that early',
    'a lightweight prompt',
  ],
  selfChecks: [
    'Named the hidden assumption explicitly and neutrally.',
    'Separated assumption from verified evidence.',
    'Proposed a fast, low-cost test to confirm or refute it.',
  ],
  testBank: [
    {
      id: 'd18-t1',
      prompt: 'Which phrase neutrally labels an unproven belief?',
      options: [
        'a hunch rather than verified behavior',
        'a crazy fairy tale',
        'a hopeless guess',
      ],
      correctIndex: 0,
      rationale: '"A hunch" is respectful, idiomatic C1 phrasing for intuition lacking proof.',
    },
    {
      id: 'd18-t2',
      prompt: 'What does "unprompted" mean?',
      options: [
        'Spontaneously, without a nudge or reminder.',
        'Written on a teleprompter.',
        'Delayed past deadline.',
      ],
      correctIndex: 0,
      rationale: '"Find it unprompted" describes organic discovery accurately.',
    },
    {
      id: 'd18-t3',
      prompt: 'Complete: "Let’s ______ before investing two more sprints."',
      options: [
        'sanity-check that early',
        'mind-wash that quick',
        'crazy-look that soon',
      ],
      correctIndex: 0,
      rationale: '"Sanity-check" means perform a quick, pragmatic reality check.',
    },
    {
      id: 'd18-t4',
      prompt: 'Which question promotes objective decision criteria?',
      options: [
        'What evidence would change our mind?',
        'Why won’t you just agree with me?',
        'Who wants to argue longer?',
      ],
      correctIndex: 0,
      rationale: 'Defining falsifying evidence lowers ego in strategic debates.',
    },
    {
      id: 'd18-t5',
      prompt: 'Pick the natural phrase for a minimal UI hint:',
      options: ['a lightweight prompt', 'a feather shout', 'a tiny push-box'],
      correctIndex: 0,
      rationale: '"Lightweight prompt" is exact, understated product English.',
    },
    {
      id: 'd18-t6',
      prompt: 'Choose the cleanest opener to raise a blind spot:',
      options: [
        'One assumption worth testing is whether new users spot the toggle.',
        'Your blind spot is embarrassing.',
        'Probably nobody understands software.',
      ],
      correctIndex: 0,
      rationale: 'Curious inquiry protects collaboration while sharpening strategy.',
    },
  ],
  recapSummary:
    'Questioning assumptions well is a force multiplier. Name the belief neutrally, contrast hunches with evidence, and ask what small check would prove it right or wrong.',
}
