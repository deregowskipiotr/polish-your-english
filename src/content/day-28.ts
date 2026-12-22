import type { DayContent } from '@/domain'

export const day28: DayContent = {
  dayId: 28,
  dayType: 'review',
  title: 'Week 4 Review: Nuance, Impact & Presence',
  modalityLabel: 'Speaking + Executive Summary · ~25 min',
  prompt:
    'Reflect on a high-stakes milestone that went well overall yet revealed a process flaw. Blend nuanced critique, measured ownership, calm de-escalation, and one memorable closing line.',
  wordTarget: 110,
  grammarTitle: 'Full C1 synthesis: nuance, ownership, and restrained emphasis',
  grammarNote:
    'Week 4 brought your voice to full maturity: calibrated modifiers (Day 22), grounded impact (Day 23), balanced critique (Day 24), calm de-escalation (Day 25), natural intros (Day 26), and one clean emphatic close (Day 27).',
  tryIt: [
    {
      id: 'd28-try-1',
      prompt: 'Which line blends balanced praise with exact critique?',
      options: [
        'The launch held up well in everyday use, though onboarding still falls short on edge cases.',
        'It was super awesome and also super broken.',
        'Everything went completely wrong forever.',
      ],
      correctIndex: 0,
      rationale: 'Measured contrast sounds credible and senior.',
    },
    {
      id: 'd28-try-2',
      prompt: 'Select the accurate inversion structure:',
      options: [
        'Not only did we resolve the issue quickly, we also closed the gap in the process.',
        'Not only we resolved the issue, we closed the gap.',
        'Not only resolving quickly, closed gap.',
      ],
      correctIndex: 0,
      rationale: 'Auxiliary inversion ("did we resolve") anchors clean C1 emphasis.',
    },
  ],
  phrases: [
    'holds up well in everyday use',
    'falls short on edge cases',
    'The measurable payoff was',
    'rings true up to a point',
    'take the heat out of this',
    'Not only did we',
  ],
  selfChecks: [
    'Balanced strength and flaw using calibrated modifiers.',
    'Credited the team while owning one specific contribution.',
    'Closed with one restrained emphatic sentence.',
  ],
  testBank: [
    {
      id: 'd28-t1',
      prompt: 'Which modifier describes a modest gain accurately?',
      options: ['marginally faster', 'wildly exploding faster', 'super-duper fast'],
      correctIndex: 0,
      rationale: '"Marginally" conveys exact proportion.',
    },
    {
      id: 'd28-t2',
      prompt: 'Complete: "I drove scoping, and engineering ______."',
      options: [
        'brought it across the finish line',
        'dropped it on the rope',
        'threw it past the line',
      ],
      correctIndex: 0,
      rationale: 'Generous team credit signals strong leadership.',
    },
    {
      id: 'd28-t3',
      prompt: 'Pick the analytical phrase for partial agreement:',
      options: ['rings true up to a point', 'hits right near border', 'talks true slightly'],
      correctIndex: 0,
      rationale: 'Acknowledging partial truth elevates critical commentary.',
    },
    {
      id: 'd28-t4',
      prompt: 'Which line lowers tension without ignoring conflict?',
      options: [
        'Let’s take the heat out of this and get the customer unstuck first.',
        'Stop complaining immediately.',
        'Pretend nothing happened.',
      ],
      correctIndex: 0,
      rationale: 'Focus on the immediate fix resets strained teams.',
    },
    {
      id: 'd28-t5',
      prompt: 'Choose the correct inversion:',
      options: [
        'Not only did we ship on time, we lowered support volume.',
        'Not only we shipped on time, lowered support.',
        'Not only shipped we, lowered support.',
      ],
      correctIndex: 0,
      rationale: 'Inversion follows fronted "Not only".',
    },
    {
      id: 'd28-t6',
      prompt: 'Which intro replaces buzzwords with vivid action?',
      options: [
        'I help teams turn fuzzy ideas into clear release plans.',
        'I drive synergistic transformative paradigms.',
        'I do stuff at work.',
      ],
      correctIndex: 0,
      rationale: 'Concrete outcomes stick effortlessly.',
    },
  ],
  recapSummary:
    'Week 4 solidified C1 polish: nuanced judgment, grounded impact without boasting, calm de-escalation, and understated rhetorical control.',
}
