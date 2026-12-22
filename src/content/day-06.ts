import type { DayContent } from '@/domain'

export const day06: DayContent = {
  dayId: 6,
  dayType: 'standard',
  title: 'Think Out Loud Without Rambling',
  modalityLabel: 'Speaking + Voice Note · ~20 min',
  prompt:
    'In a meeting, someone asks whether you should hire a contractor or build capacity in-house. Structure an impromptu answer with two criteria and a leaning.',
  wordTarget: 85,
  grammarTitle: 'Signposting with "Two things come to mind" and "On balance"',
  grammarNote:
    'Spontaneous answers wander when speakers start defending before mapping the answer. Buy crisp thinking space with structural signposts ("I weigh this on two fronts...") and land clearly with "On balance, I lean toward...".',
  tryIt: [
    {
      id: 'd6-try-1',
      prompt: 'Which opener immediately gives your answer structure?',
      options: [
        'Um, well, it depends on lots of stuff actually, let me think...',
        'I would look at this through two lenses: speed and long-term ownership.',
        'Hiring is hard and contractors are expensive sometimes.',
      ],
      correctIndex: 1,
      rationale: 'Naming two criteria up front keeps your answer crisp and easy to follow.',
    },
    {
      id: 'd6-try-2',
      prompt: 'Which phrase cleanly signals your final leaning after weighing both sides?',
      options: [
        'On balance, I lean toward bringing the role in-house.',
        'Whatever happens happens I guess.',
        'So anyway that is just random thoughts.',
      ],
      correctIndex: 0,
      rationale: '"On balance" signals reasoned weighing before stating a clear preference.',
    },
  ],
  phrases: [
    'through two lenses',
    'The first consideration is',
    'The trade-off, however, is',
    'On balance, I lean toward',
    'if speed is the priority',
    'Where that flips is when',
  ],
  selfChecks: [
    'Framed exactly two decision criteria before diving into detail.',
    'Named one real trade-off on the other side.',
    'Finished with a clear leaning instead of trailing off.',
  ],
  testBank: [
    {
      id: 'd6-t1',
      prompt: 'Complete: "______, I lean toward keeping the capability in-house."',
      options: ['On balance', 'By heavy side', 'Under weight'],
      correctIndex: 0,
      rationale: '"On balance" is the idiomatic marker for a measured conclusion.',
    },
    {
      id: 'd6-t2',
      prompt: 'Which phrase introduces the condition that reverses your choice?',
      options: [
        'Where that flips is when',
        'Where that jumps down is',
        'How that falls over is',
      ],
      correctIndex: 0,
      rationale: '"Where that flips is when..." crisply highlights a decision boundary.',
    },
    {
      id: 'd6-t3',
      prompt: 'Which signpost best structures an unprepared spoken answer?',
      options: [
        'I look at this through two lenses: cost and speed.',
        'There are maybe forty random points to mention.',
        'Let me start talking and find out later.',
      ],
      correctIndex: 0,
      rationale: 'Two-lens framing controls pacing and gives listeners a mental map.',
    },
    {
      id: 'd6-t4',
      prompt: 'Pick the clean contrast marker:',
      options: [
        'The trade-off, however, is longer onboarding time.',
        'The bad thing although is time.',
        'However problem is longer wait.',
      ],
      correctIndex: 0,
      rationale: 'Parenthetical "however" with "The trade-off" reads sharply and naturally.',
    },
    {
      id: 'd6-t5',
      prompt: 'Which conditional keeps your preference grounded in goals?',
      options: [
        'If speed is the priority, a contractor buys immediate traction.',
        'If speed were fast, contractors are doing.',
        'Speed being maybe important, we hire.',
      ],
      correctIndex: 0,
      rationale: 'Linking the choice directly to a priority makes reasoning transparent.',
    },
    {
      id: 'd6-t6',
      prompt: 'Why name the trade-off explicitly when thinking aloud?',
      options: [
        'It shows balanced judgment rather than blind advocacy.',
        'It weakens your recommendation so nobody agrees.',
        'It lets you skip naming a leaning at the end.',
      ],
      correctIndex: 0,
      rationale: 'Balanced trade-offs build credibility in senior discussions.',
    },
  ],
  recapSummary:
    'Impromptu speaking feels calm when you signpost early. Frame two criteria, admit one trade-off, and conclude cleanly with "On balance, I lean toward...".',
}
