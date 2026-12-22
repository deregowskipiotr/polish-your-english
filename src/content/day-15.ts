import type { DayContent } from '@/domain'

export const day15: DayContent = {
  dayId: 15,
  dayType: 'standard',
  title: 'Tell a Short Story That Makes a Point',
  modalityLabel: 'Speaking + Anecdote · ~20 min',
  prompt:
    'Illustrate why early alignment matters by sharing a brief real or plausible work anecdote. Keep it tight: context, turning point, lesson.',
  wordTarget: 90,
  grammarTitle: 'Crisp narrative pacing with past simple vs. past continuous',
  grammarNote:
    'Weak anecdotes bury the punchline in background details. Set the scene swiftly with past continuous ("We were preparing to ship..."), snap into the turning point with past simple ("Then one call exposed..."), and link directly to today’s takeaway.',
  tryIt: [
    {
      id: 'd15-try-1',
      prompt: 'Which sentence creates sharp narrative momentum?',
      options: [
        'We were finalizing the deck when a client note revealed we had solved the wrong problem.',
        'We had a project and it was long and then someone wrote something.',
        'So basically like alignment is good because stuff happened.',
      ],
      correctIndex: 0,
      rationale: 'Past continuous sets the backdrop so past simple lands the twist cleanly.',
    },
    {
      id: 'd15-try-2',
      prompt: 'Which closing ties the story immediately back to the meeting?',
      options: [
        'That taught us to confirm the goal in one page before building.',
        'Anyway that is the end of my story.',
        'So yeah, interesting times.',
      ],
      correctIndex: 0,
      rationale: 'One clear takeaway turns an anecdote into persuasion.',
    },
  ],
  phrases: [
    'We were gearing up to',
    'The turning point came when',
    'It hit us that',
    'Caught us completely off guard',
    'The takeaway stayed with me',
    'Ever since then, I make a point of',
  ],
  selfChecks: [
    'Kept background setup to two sentences or fewer.',
    'Used one vivid turning point in past simple.',
    'Connected the story directly to a practical lesson.',
  ],
  testBank: [
    {
      id: 'd15-t1',
      prompt: 'Choose the sentence combining backdrop and twist properly:',
      options: [
        'We were wrapping up testing when a key assumption collapsed.',
        'We wrapped up when assumption was collapsing.',
        'We wrap up when assumption collapses yesterday.',
      ],
      correctIndex: 0,
      rationale: 'Past continuous + "when" + past simple creates sharp timing.',
    },
    {
      id: 'd15-t2',
      prompt: 'Which phrase means preparing energetically for a milestone?',
      options: ['gearing up to', 'putting wheel on', 'speeding gear near'],
      correctIndex: 0,
      rationale: '"Gear up to + verb" is vivid, natural C1 phrasing.',
    },
    {
      id: 'd15-t3',
      prompt: 'Complete: "That mismatch ______."',
      options: [
        'caught us completely off guard',
        'grabbed us out of wall',
        'took us outside fence',
      ],
      correctIndex: 0,
      rationale: '"Catch [someone] off guard" means surprise unexpectedly.',
    },
    {
      id: 'd15-t4',
      prompt: 'Which phrase introduces a lasting habit learned from the event?',
      options: [
        'Ever since then, I make a point of confirming goals early.',
        'Always from that day I try maybe doing it.',
        'Since when I check goals sometimes.',
      ],
      correctIndex: 0,
      rationale: '"Make a point of + gerund" denotes an intentional, reliable habit.',
    },
    {
      id: 'd15-t5',
      prompt: 'Which line cleanly marks the story’s hinge moment?',
      options: [
        'The turning point came when we tested with real users.',
        'And then another email happened.',
        'Moving on to Tuesday afternoon.',
      ],
      correctIndex: 0,
      rationale: '"The turning point came when..." guides the listener right to the lesson.',
    },
    {
      id: 'd15-t6',
      prompt: 'What gives a workplace anecdote persuasive power?',
      options: [
        'Short setup, clear twist, and one explicit lesson.',
        'Listing every participant’s name and calendar invite.',
        'Ending without linking back to the topic.',
      ],
      correctIndex: 0,
      rationale: 'Tight structure keeps stories memorable instead of rambling.',
    },
  ],
  recapSummary:
    'A great anecdote earns its time in three beats: rapid scene-setting, one crisp turning point, and a lesson linked directly to what matters today.',
}
