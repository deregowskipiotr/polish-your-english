import type { DayContent } from '@/domain'

export const day29: DayContent = {
  dayId: 29,
  dayType: 'standard',
  title: 'Synthesize Your Personal Voice & Playbook',
  modalityLabel: 'Speaking + Reflection Note · ~20 min',
  prompt:
    'Explain how your spoken and written English feel different today compared with a month ago. Highlight two habits that now come naturally and one area you will keep sharpening.',
  wordTarget: 95,
  grammarTitle: 'Comparing past habit vs. present fluency ("used to" vs. "now tend to")',
  grammarNote:
    'Clear self-reflection contrasts earlier habits with current defaults using tight temporal framing ("Early on, I tended to hedge...", "These days I lead with the takeaway and leave silence after it").',
  tryIt: [
    {
      id: 'd29-try-1',
      prompt: 'Which contrast captures real growth crisply?',
      options: [
        'Early on, I used to bury my point behind hedges; now I lead with the recommendation.',
        'Before I was bad and now maybe I am fine.',
        'English is hard sometimes but good.',
      ],
      correctIndex: 0,
      rationale: '"Used to..." vs. "now..." makes progression concrete and measurable.',
    },
    {
      id: 'd29-try-2',
      prompt: 'Pick the grounded phrasing for ongoing mastery:',
      options: [
        'What I still want to sharpen is pacing when answering unexpected questions.',
        'I have learned 100% of English forever.',
        'Nothing left to improve ever.',
      ],
      correctIndex: 0,
      rationale: 'Naming one specific edge shows self-awareness and momentum.',
    },
  ],
  phrases: [
    'Early on, I tended to',
    'What feels most natural now is',
    'instead of filling every pause',
    'second nature',
    'What I still want to sharpen is',
    'keep building on this momentum',
  ],
  selfChecks: [
    'Contrasted a specific Day 1 habit against a new default.',
    'Named two concrete structures that now feel natural.',
    'Identified one focused skill to keep practicing after Day 30.',
  ],
  testBank: [
    {
      id: 'd29-t1',
      prompt: 'What does it mean when a phrase becomes "second nature"?',
      options: [
        'It feels automatic and effortless through repeated practice.',
        'It is forgotten right after studying.',
        'It only works outdoors.',
      ],
      correctIndex: 0,
      rationale: '"Second nature" captures true fluency internalization.',
    },
    {
      id: 'd29-t2',
      prompt: 'Complete: "______ hedge before stating my view."',
      options: ['Early on, I tended to', 'Before time, I was tending', 'Start of, I tend'],
      correctIndex: 0,
      rationale: '"Tended to + verb" accurately describes a recurring past habit.',
    },
    {
      id: 'd29-t3',
      prompt: 'Which line describes confident spoken pacing?',
      options: [
        'Instead of filling every pause, I let key points breathe.',
        'I talk non-stop so nobody interrupts.',
        'I rush every sentence quickly.',
      ],
      correctIndex: 0,
      rationale: 'Comfortable silence strengthens clarity and authority.',
    },
    {
      id: 'd29-t4',
      prompt: 'Pick the phrase naming your next deliberate practice target:',
      options: [
        'What I still want to sharpen is spontaneous Q&A.',
        'My English is finished permanently.',
        'There are zero edges left.',
      ],
      correctIndex: 0,
      rationale: 'Targeted reflection fuels continued growth beyond Day 30.',
    },
    {
      id: 'd29-t5',
      prompt: 'Which phrase cleanly names a newly internalized strength?',
      options: [
        'What feels most natural now is opening with the outcome.',
        'Maybe I accidentally do okay.',
        'Nothing changed at all.',
      ],
      correctIndex: 0,
      rationale: 'Cleft reflection makes growth tangible.',
    },
    {
      id: 'd29-t6',
      prompt: 'Complete: "My goal after Day 30 is to ______."',
      options: [
        'keep building on this momentum',
        'throw away all habits',
        'forget the toolkit quickly',
      ],
      correctIndex: 0,
      rationale: '"Build on this momentum" connects today’s practice to long-term habit.',
    },
  ],
  recapSummary:
    'Fluency is measured by defaults, not perfection. Tomorrow you revisit the exact prompt from Day 1—side by side—to hear and read thirty days of real progress.',
}
