import type { DayContent } from '@/domain'

export const day13: DayContent = {
  dayId: 13,
  dayType: 'standard',
  title: 'Write High-Trust Apologies That Move Forward',
  modalityLabel: 'Speaking + Apology Email · ~20 min',
  prompt:
    'You missed a promised review window and delayed a teammate’s handoff. Own the slip cleanly without over-apologizing, explain the fix, and reset expectations.',
  wordTarget: 80,
  grammarTitle: 'Owning mistakes cleanly without defensive passive voice',
  grammarNote:
    'Passive excuses ("Mistakes were made", "The email somehow got delayed") erode trust. Use clear active ownership once ("I missed the Tuesday review window"), skip self-blame spirals, and focus immediately on the remedy.',
  tryIt: [
    {
      id: 'd13-try-1',
      prompt: 'Which apology sounds accountable and calm?',
      options: [
        'I dropped the ball on Tuesday’s review. I have finished it now and flagged the two priority edits.',
        'So sorry, so sorry, I am the worst teammate, things were crazy.',
        'Unfortunately, the review was somehow missed due to busyness.',
      ],
      correctIndex: 0,
      rationale: 'One clean active admission followed by the fix respects the reader.',
    },
    {
      id: 'd13-try-2',
      prompt: 'Which line focuses constructively on the path ahead?',
      options: [
        'Going forward, I will block review time on my calendar a day earlier.',
        'I promise I will never ever make a mistake in my life again.',
        'Next time please remind me three times.',
      ],
      correctIndex: 0,
      rationale: 'A concrete workflow adjustment reads far more credible than dramatic promises.',
    },
  ],
  phrases: [
    'That is on me',
    'I missed the window we agreed on',
    'Here is where things stand now',
    'to make up the lost time',
    'Going forward, I will',
    'Thanks for your patience',
  ],
  selfChecks: [
    'Owned the slip in active voice without excuses or passive evasion.',
    'Apologized once—no groveling or over-explaining.',
    'Included one specific safeguard for next time.',
  ],
  testBank: [
    {
      id: 'd13-t1',
      prompt: 'Which line takes direct, calm accountability?',
      options: [
        'That is on me—I missed the review window we agreed on.',
        'The deadline unfortunately passed by itself.',
        'Somehow the email didn’t get sent to you.',
      ],
      correctIndex: 0,
      rationale: '"That is on me" is concise, confident ownership.',
    },
    {
      id: 'd13-t2',
      prompt: 'Pick the healthiest transition after owning a mistake:',
      options: [
        'Going forward, I will send a quick checkpoint at midday.',
        'Please tell everyone I am terrible.',
        'Next time I will just hope for the best.',
      ],
      correctIndex: 0,
      rationale: '"Going forward" shifts energy toward a repeatable fix.',
    },
    {
      id: 'd13-t3',
      prompt: 'Which closing sounds appreciative rather than needy?',
      options: [
        'Thanks for your patience while I closed the gap.',
        'Please forgive me a hundred times.',
        'I hope you are not too mad forever.',
      ],
      correctIndex: 0,
      rationale: 'Thanking for patience reinforces partnership instead of guilt.',
    },
    {
      id: 'd13-t4',
      prompt: 'Why avoid passive voice like "The handoff was delayed"?',
      options: [
        'It sounds evasive when you personally own the task.',
        'Passive voice is banned in all English writing.',
        'It uses too few syllables.',
      ],
      correctIndex: 0,
      rationale: 'Active voice signals integrity when apologizing.',
    },
    {
      id: 'd13-t5',
      prompt: 'Complete: "I prioritized this morning ______."',
      options: [
        'to make up the lost time',
        'for buying back slow clocks',
        'to win gone hours again',
      ],
      correctIndex: 0,
      rationale: '"Make up (the) lost time" is the standard idiomatic phrase.',
    },
    {
      id: 'd13-t6',
      prompt: 'Which opener pivots straight to current status?',
      options: [
        'Here is where things stand now.',
        'Let me justify why Tuesday was chaotic.',
        'Everyone else was also late last month.',
      ],
      correctIndex: 0,
      rationale: 'Giving current status immediately removes uncertainty.',
    },
  ],
  recapSummary:
    'High-trust apologies are brief, active, and forward-looking. Say "That is on me," deliver the fix, and name one habit that prevents a repeat.',
}
