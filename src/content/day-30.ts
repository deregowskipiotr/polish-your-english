import type { DayContent } from '@/domain'
import { day01 } from './day-01'

export const day30: DayContent = {
  dayId: 30,
  dayType: 'retake',
  title: 'The Midnight Drummer Returns',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt: day01.prompt,
  wordTarget: 150,
  grammarTitle: 'Choosing your tone',
  grammarNote: 'You now have many ways to say one thing: request, concede, stress and set conditions. Choose by relationship and situation. Simple and natural beats complicated.',
  tryIt: [
    {
      id: 'd30-try-1',
      prompt: 'Which request is the most tactful?',
      options: [
        'You will stop now.',
        'I was wondering if we could find a time that suits us both.',
        'The drumming must be terminated by you.',
      ],
      correctIndex: 1,
      rationale: 'Indirect and collaborative.',
    },
    {
      id: 'd30-try-2',
      prompt: 'Which concedes before asking?',
      options: [
        'Much I admire, midnight line.',
        'I admire despite of midnight.',
        'Much as I admire the practice, midnight is where I draw the line.',
      ],
      correctIndex: 2,
      rationale: 'Concession, then limit.',
    },
  ],
  phrases: [
    'Would you mind',
    'much as',
    'as long as',
    'I would rather',
    'fair enough',
    'works for both of us',
  ],
  selfChecks: [
    'Reused at least four expressions from the course.',
    'Handled a possible objection before it was raised.',
    'Sounded natural when you read it aloud.',
  ],
  testBank: [
    {
      id: 'd30-t1',
      prompt: 'I would rather you ___ play after ten.',
      options: [
        'don\'t',
        'didn\'t',
        'won\'t',
      ],
      correctIndex: 1,
      rationale: 'From day 1.',
    },
    {
      id: 'd30-t2',
      prompt: 'You can practise, ___ long as you stop by nine.',
      options: [
        'so much',
        'too',
        'as',
      ],
      correctIndex: 2,
      rationale: 'Condition.',
    },
    {
      id: 'd30-t3',
      prompt: 'Much as I like music, I ___ to sleep.',
      options: [
        'am needing',
        'needs',
        'need',
      ],
      correctIndex: 2,
      rationale: 'State verb.',
    },
    {
      id: 'd30-t4',
      prompt: 'Had we agreed on hours earlier, we ___ having this chat tonight.',
      options: [
        'won\'t be',
        'wouldn\'t be',
        'hadn\'t been',
      ],
      correctIndex: 1,
      rationale: 'Inverted mixed conditional linking a missed past agreement to tonight.',
    },
    {
      id: 'd30-t5',
      prompt: 'You must have ___ I was asleep.',
      options: [
        'think',
        'to think',
        'thought',
      ],
      correctIndex: 2,
      rationale: 'Deduction.',
    },
    {
      id: 'd30-t6',
      prompt: 'If you had told me, I ___ bought earplugs.',
      options: [
        'had',
        'will have',
        'would have',
      ],
      correctIndex: 2,
      rationale: 'Third conditional.',
    },
    {
      id: 'd30-t7',
      prompt: 'What I am asking ___ a quiet night.',
      options: [
        'is for it',
        'for is',
        'it is',
      ],
      correctIndex: 1,
      rationale: 'Cleft sentence.',
    },
    {
      id: 'd30-t8',
      prompt: 'Would you mind ___ a timetable?',
      options: [
        'to agree on',
        'agreeing on',
        'agree',
      ],
      correctIndex: 1,
      rationale: 'Mind + -ing.',
    },
    {
      id: 'd30-t9',
      prompt: 'I take your ___, you need to practise.',
      options: [
        'opinion of',
        'point',
        'mind',
      ],
      correctIndex: 1,
      rationale: 'Concede.',
    },
    {
      id: 'd30-t10',
      prompt: 'At no point ___ to stop you practising altogether.',
      options: [
        'I have meant',
        'have I meant',
        'I meant',
      ],
      correctIndex: 1,
      rationale: 'Fronted negative phrase "At no point" triggers auxiliary inversion.',
    },
  ],
  recapSummary: 'You returned to day 1 with thirty days of tools. Compare both versions and notice what now comes without thinking.',
}
