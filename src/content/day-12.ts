import type { DayContent } from '@/domain'

export const day12: DayContent = {
  dayId: 12,
  dayType: 'standard',
  title: 'Handle Tough Q&A Without Freezing',
  modalityLabel: 'Speaking + Written Follow-up · ~20 min',
  prompt:
    'After a presentation, someone asks a sharp question whose exact number you do not have on hand. Acknowledge the question, share what you do know, and commit to following up.',
  wordTarget: 80,
  grammarTitle: 'Bridging honesty with authority using "What I can confirm is..."',
  grammarNote:
    'Panicking leads to guesswork ("maybe around 20%..."). Credible speakers state the gap plainly ("I do not have the exact figure in front of me"), anchor on verified facts ("What I can confirm is..."), and promise a time-stamped answer.',
  tryIt: [
    {
      id: 'd12-try-1',
      prompt: 'Which answer protects credibility best when you lack a statistic?',
      options: [
        'Uh maybe around forty percent, probably?',
        'I do not have the exact figure in front of me—what I can confirm is the trend is upward, and I will send the breakdown by 4 p.m.',
        'That is a really hard question, ask finance.',
      ],
      correctIndex: 1,
      rationale: 'Direct honesty plus verified context builds far more trust than guessing.',
    },
    {
      id: 'd12-try-2',
      prompt: 'Pick the clean bridging phrase that pivots to what you DO know:',
      options: [
        'What I can confirm right now is that',
        'To ignore that question completely',
        'Changing subject very quickly',
      ],
      correctIndex: 0,
      rationale: '"What I can confirm..." maintains momentum and authority.',
    },
  ],
  phrases: [
    'That is a fair question',
    'in front of me right now',
    'What I can confirm is',
    'I would rather verify than guess',
    'circling back with the exact figure',
    'by the end of the day',
  ],
  selfChecks: [
    'Resisted guessing an unverified number.',
    'Shared one solid fact that directly relates to the question.',
    'Named a specific time for the written follow-up.',
  ],
  testBank: [
    {
      id: 'd12-t1',
      prompt: 'Which line turns missing data into professionalism?',
      options: [
        'I would rather verify than guess, so I will send the exact figure today.',
        'I forgot all the numbers, sorry.',
        'Let me make up a rough estimate right now.',
      ],
      correctIndex: 0,
      rationale: '"I would rather verify than guess" frames caution as rigor.',
    },
    {
      id: 'd12-t2',
      prompt: 'Complete: "I don’t have that breakdown ______."',
      options: ['in front of me', 'at my head top', 'near my hand side'],
      correctIndex: 0,
      rationale: '"In front of me" is idiomatic for notes/data not immediately on hand.',
    },
    {
      id: 'd12-t3',
      prompt: 'Which phrase warmly validates a challenging audience question?',
      options: [
        'That is a fair question.',
        'Why would you even ask that?',
        'That question is distracting me.',
      ],
      correctIndex: 0,
      rationale: '"Fair question" signals composure under scrutiny.',
    },
    {
      id: 'd12-t4',
      prompt: 'Choose the cleanest bridge back to verified facts:',
      options: [
        'What I can confirm is that churn dropped this quarter.',
        'Anyways look at my next slide please.',
        'Forget numbers, vibes are strong.',
      ],
      correctIndex: 0,
      rationale: 'A cleft "What I can confirm..." pivots smoothly without dodging.',
    },
    {
      id: 'd12-t5',
      prompt: 'Which phrase naturally promises a quick follow-up?',
      options: [
        'I will circle back with the exact figure by end of day.',
        'I will return round maybe someday.',
        'Expect a message at unknown time.',
      ],
      correctIndex: 0,
      rationale: '"Circle back with [item] by [time]" sets clear accountability.',
    },
    {
      id: 'd12-t6',
      prompt: 'What is the biggest credibility trap in tough Q&A?',
      options: [
        'Inventing a number under pressure instead of promising to verify.',
        'Pausing two seconds before speaking.',
        'Promising to follow up by email.',
      ],
      correctIndex: 0,
      rationale: 'One wrong guess damages trust far more than a verified follow-up.',
    },
  ],
  recapSummary:
    'Composure beats improvisation in Q&A. Admit what is missing, pivot cleanly to what you can confirm, and commit to circling back by a concrete time.',
}
