import type { DayContent } from '@/domain'

export const day23: DayContent = {
  dayId: 23,
  dayType: 'standard',
  title: 'Articulate a Career Achievement Without Bragging',
  modalityLabel: 'Speaking + Bio Paragraph · ~20 min',
  prompt:
    'In an interview or client intro, share a project you led that made a measurable difference. Strike the balance between clear ownership ("I") and generous team credit ("we").',
  wordTarget: 90,
  grammarTitle: 'Precision ownership verbs: spearheaded, streamlined, aligned',
  grammarNote:
    'Saying only "we did everything" hides your contribution; boasting sounds tone-deaf. Pair concrete verbs for your role ("I coordinated...", "I simplified...") with verifiable outcomes ("cutting turnaround from five days to two").',
  tryIt: [
    {
      id: 'd23-try-1',
      prompt: 'Which sentence sounds confident, factual, and grounded?',
      options: [
        'I streamlined our handover checklist, helping the team cut onboarding time by a third.',
        'I am basically a genius who saved the whole company single-handedly.',
        'We sort of worked on a nice thing together and people liked it.',
      ],
      correctIndex: 0,
      rationale: 'Specific action + team benefit + metric conveys authority without arrogance.',
    },
    {
      id: 'd23-try-2',
      prompt: 'Which line cleanly shares credit while preserving your role?',
      options: [
        'I drove the initial alignment, and engineering brought the launch home ahead of schedule.',
        'Nobody else helped me at all.',
        'I just watched while others did the work.',
      ],
      correctIndex: 0,
      rationale: 'Explicit split of ownership shows leadership maturity.',
    },
  ],
  phrases: [
    'I spearheaded the shift from',
    'streamlined the handover',
    'aligned cross-functional teams',
    'brought it across the finish line',
    'The measurable payoff was',
    'What I am most proud of is',
  ],
  selfChecks: [
    'Used specific ownership verbs instead of "helped with" or "worked on".',
    'Grounded the claim in at least one concrete outcome or contrast.',
    'Credited teammates naturally without erasing my own contribution.',
  ],
  testBank: [
    {
      id: 'd23-t1',
      prompt: 'Which verb best replaces vague "worked on improving"?',
      options: ['streamlined', 'touched nicely', 'handled around'],
      correctIndex: 0,
      rationale: '"Streamlined" conveys concrete simplification and speed.',
    },
    {
      id: 'd23-t2',
      prompt: 'Complete: "Engineering ______ ahead of schedule."',
      options: [
        'brought it across the finish line',
        'ran it over the winning rope',
        'dropped it past the goal line',
      ],
      correctIndex: 0,
      rationale: '"Bring [a project] across the finish line" is vivid, warm team credit.',
    },
    {
      id: 'd23-t3',
      prompt: 'Which phrasing introduces results neutrally?',
      options: [
        'The measurable payoff was a 30% drop in rework.',
        'And magically everyone cheered loudly.',
        'It was wildly awesome obviously.',
      ],
      correctIndex: 0,
      rationale: 'Letting the measurable outcome speak eliminates boasting.',
    },
    {
      id: 'd23-t4',
      prompt: 'What does "spearheaded" mean?',
      options: [
        'Led or initiated an effort from the front.',
        'Criticized a project from afar.',
        'Joined briefly on the final day.',
      ],
      correctIndex: 0,
      rationale: '"Spearhead" is crisp C1 vocabulary for active leadership.',
    },
    {
      id: 'd23-t5',
      prompt: 'Choose the most credible blend of "I" and "we":',
      options: [
        'I framed the scope early so the wider team could execute cleanly.',
        'I did literally everything alone because others were slow.',
        'We just kind of helped out on stuff.',
      ],
      correctIndex: 0,
      rationale: 'Clarifying your leverage point shows true senior impact.',
    },
    {
      id: 'd23-t6',
      prompt: 'Complete: "I ______ around one shared release calendar."',
      options: [
        'aligned cross-functional teams',
        'lined up different offices',
        'matched separate worker circles',
      ],
      correctIndex: 0,
      rationale: '"Aligned cross-functional teams" is standard, clear leadership language.',
    },
  ],
  recapSummary:
    'Credible impact needs zero hype. Name your exact lever with crisp verbs, anchor on one real metric or contrast, and bring the team across the finish line in the story.',
}
