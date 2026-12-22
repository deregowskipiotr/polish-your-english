import type { DayContent } from '@/domain'

export const day30: DayContent = {
  dayId: 30,
  dayType: 'retake',
  title: 'Final Retake: Day 1 Revisited',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt:
    'Your team wants to add two new features right before launch. Explain why you recommend holding them for the next release and propose a clear next step.',
  wordTarget: 90,
  grammarTitle: 'Capstone comparison: Day 1 baseline vs. Day 30 voice',
  grammarNote:
    'This is the exact prompt from Day 1. In Compare, your original Day 1 Take 1 will appear beside today’s Take 2—listen for calmer pacing, zero weak hedges, sharper collocations, and an effortless recommendation.',
  tryIt: [
    {
      id: 'd30-try-1',
      prompt: 'Which final version reflects poised Day 30 authority?',
      options: [
        'I would hold off on both additions to protect the launch window, and revisit them once we ship.',
        'Maybe we could possibly wait a little bit if that is okay.',
        'We cannot do that because there is no time.',
      ],
      correctIndex: 0,
      rationale: 'Direct stance, clear rationale, and concrete milestone in one fluid sentence.',
    },
    {
      id: 'd30-try-2',
      prompt: 'Which line pairs diplomatic concession with crisp action?',
      options: [
        'While I see the appeal of shipping them now, keeping scope tight protects quality for our customers.',
        'I guess I understand, but actually no.',
        'Adding features is totally wrong always.',
      ],
      correctIndex: 0,
      rationale: 'Concession + trade-off + shared customer quality is signature C1 framing.',
    },
  ],
  phrases: [
    'I would hold off on',
    'While I see the appeal of',
    'protect the launch window',
    'My main concern is that',
    'revisit this once we ship',
    'The bottom line is',
  ],
  selfChecks: [
    'Opened with a clear recommendation—zero vague hedging.',
    'Balanced empathy for the request with one concrete trade-off.',
    'Ended with a calm, specific next step and timeline.',
  ],
  testBank: [
    {
      id: 'd30-t1',
      prompt: 'Choose the cleanest final recommendation:',
      options: [
        'I would hold off on those additions until after launch.',
        'Maybe wait on adding stuff if people agree.',
        'No new features ever.',
      ],
      correctIndex: 0,
      rationale: 'Calibrated stance verbs sound decisive yet respectful.',
    },
    {
      id: 'd30-t2',
      prompt: 'Which opener acknowledges value before pushing back?',
      options: [
        'While I see the appeal of both ideas, scope risk is too high right now.',
        'I see the appeal, but actually no.',
        'Your ideas are distracting us.',
      ],
      correctIndex: 0,
      rationale: 'Subordinating the concession keeps momentum constructive.',
    },
    {
      id: 'd30-t3',
      prompt: 'Complete: "We should freeze new tickets to ______."',
      options: [
        'protect the launch window',
        'lock the start gate',
        'hold safe the open date',
      ],
      correctIndex: 0,
      rationale: 'Exact executive collocation for safeguarding a release date.',
    },
    {
      id: 'd30-t4',
      prompt: 'Which line cleanly flags the core consequence?',
      options: [
        'My main concern is that extra scope compresses final QA.',
        'Maybe testing gets a little shorter somehow.',
        'Risk is kinda highish.',
      ],
      correctIndex: 0,
      rationale: '"My main concern is that..." foregrounds real risk plainly.',
    },
    {
      id: 'd30-t5',
      prompt: 'Pick the crisp deferral phrase:',
      options: [
        'revisit this once we ship',
        'check again after shipping day passes',
        'return back later sometime',
      ],
      correctIndex: 0,
      rationale: 'Concise milestone-anchored follow-up.',
    },
    {
      id: 'd30-t6',
      prompt: 'Which closing sentence gives clear executive synthesis?',
      options: [
        'The bottom line is we launch clean on schedule and queue both items for next cycle.',
        'Anyway I hope everyone is okay with that maybe.',
        'That is all my random thoughts.',
      ],
      correctIndex: 0,
      rationale: 'One crisp verdict locks alignment across the whole room.',
    },
  ],
  recapSummary:
    'Thirty takes later, your English speaks with restraint and clarity. Compare Day 1 against Day 30 whenever you need proof of how quietly consistency compounds.',
}
