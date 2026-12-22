import type { DayContent } from '@/domain'

export const day20: DayContent = {
  dayId: 20,
  dayType: 'standard',
  title: 'Trim Wordiness Into Executive Brevity',
  modalityLabel: 'Speaking + 4-Sentence Brief · ~20 min',
  prompt:
    'You need to brief a VP who only has 45 seconds before a board call. Compress a complex vendor evaluation into four crisp sentences: recommendation, reason, risk, ask.',
  wordTarget: 70,
  grammarTitle: 'Nominalization cleanup: swap heavy nouns for sharp verbs',
  grammarNote:
    'Wordy writing hides energy inside clunky nouns ("make a decision", "perform a review", "due to the fact that"). Replace them with direct verbs ("decide", "review", "because") to cut 30% of syllables instantly.',
  tryIt: [
    {
      id: 'd20-try-1',
      prompt: 'Pick the tightest, most energetic rewrite of "conduct an assessment of costs":',
      options: [
        'compare costs',
        'perform an evaluation procedure on the pricing',
        'do a cost-looking investigation',
      ],
      correctIndex: 0,
      rationale: 'One sharp verb ("compare") beats five bureaucratic words.',
    },
    {
      id: 'd20-try-2',
      prompt: 'Replace "due to the fact that the vendor provides stronger uptime":',
      options: [
        'because the vendor delivers stronger uptime',
        'on account of the factual reason of uptime',
        'in light of the situation where uptime exists',
      ],
      correctIndex: 0,
      rationale: '"Because" says the same thing in one word instead of five.',
    },
  ],
  phrases: [
    'The bottom line is',
    'stands out on reliability',
    'The only caveat is',
    'to keep it brief',
    'All I need from you is',
    'before Friday’s cutoff',
  ],
  selfChecks: [
    'Cut filler phrases like "due to the fact that" and "in order to".',
    'Covered recommendation, reason, caveat, and ask in four tight lines.',
    'Ended with one unmistakable decision or approval needed.',
  ],
  testBank: [
    {
      id: 'd20-t1',
      prompt: 'Which swap eliminates weak nominalization?',
      options: [
        '"make a recommendation" → "recommend"',
        '"decide" → "come to a decision regarding"',
        '"because" → "due to the fact that"',
      ],
      correctIndex: 0,
      rationale: 'Active verbs deliver more clarity and velocity than noun phrases.',
    },
    {
      id: 'd20-t2',
      prompt: 'Complete: "______ a higher setup fee, offset within four months."',
      options: ['The only caveat is', 'The sad warning is', 'The small hurt is'],
      correctIndex: 0,
      rationale: '"Caveat" is exact, succinct C1 vocabulary for a key condition or exception.',
    },
    {
      id: 'd20-t3',
      prompt: 'Which opener delivers the verdict immediately?',
      options: [
        'The bottom line is we should select Vendor B.',
        'Before getting to the point, let me trace every email.',
        'There are many nuanced thoughts floating around.',
      ],
      correctIndex: 0,
      rationale: '"The bottom line is..." respects executive time.',
    },
    {
      id: 'd20-t4',
      prompt: 'Pick the crispest way to make your final ask:',
      options: [
        'All I need from you is sign-off before Friday’s cutoff.',
        'If you ever get a spare moment maybe read stuff.',
        'Let me know various thoughts at your leisure.',
      ],
      correctIndex: 0,
      rationale: 'Specificity ("sign-off before Friday’s cutoff") speeds up decisions.',
    },
    {
      id: 'd20-t5',
      prompt: 'Which sentence highlights a vendor’s clear edge?',
      options: [
        'Vendor B stands out on reliability and response time.',
        'Vendor B is notably adequate in a variety of areas.',
        'Vendor B has the capability to execute reliableness.',
      ],
      correctIndex: 0,
      rationale: '"Stands out on [strength]" is razor-sharp comparative English.',
    },
    {
      id: 'd20-t6',
      prompt: 'What is the quickest edit to cut 25% of sentence bloat?',
      options: [
        'Replace multi-word noun phrases with direct verbs and cut redundant hedges.',
        'Remove all punctuation and verbs.',
        'Add more parenthetical disclaimers.',
      ],
      correctIndex: 0,
      rationale: 'Direct verbs carry meaning with minimal friction.',
    },
  ],
  recapSummary:
    'Brevity is a signal of mastery. Trade heavy noun phrases for vivid verbs, lead with the bottom line, flag one caveat, and close with an unmistakable ask.',
}
