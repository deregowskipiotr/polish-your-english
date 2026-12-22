import type { DayContent } from '@/domain'

export const day25: DayContent = {
  dayId: 25,
  dayType: 'standard',
  title: 'De-Escalate a Tense Conversation',
  modalityLabel: 'Speaking + Calm Reset · ~20 min',
  prompt:
    'A cross-team call turns heated over who owns a missed customer issue. Lower the temperature in 45 seconds, validate frustration, and steer both sides back to the fix.',
  wordTarget: 85,
  grammarTitle: 'Neutral de-escalation language: drop "you always" and focus on "we"',
  grammarNote:
    'Blame sentences ("You didn’t tell us") escalate friction immediately. Shift to shared facts and calm tempo ("Let’s take a breath on blame for a second—right now the customer needs X, and we can sort ownership right after").',
  tryIt: [
    {
      id: 'd25-try-1',
      prompt: 'Which sentence cools the room fastest?',
      options: [
        'I hear the frustration—let’s get the customer unstuck first, then untangle the handoff calmly.',
        'Stop yelling, it was clearly your team’s fault.',
        'Why is everyone being so dramatic today?',
      ],
      correctIndex: 0,
      rationale: 'Validating emotion plus sequencing fix-before-postmortem resets the room.',
    },
    {
      id: 'd25-try-2',
      prompt: 'Pick the non-accusatory phrasing for a breakdown:',
      options: [
        'There was a gap in the handoff we need to close.',
        'You completely failed to send the email.',
        'Someone ruined everything again.',
      ],
      correctIndex: 0,
      rationale: '"A gap in the handoff" targets the process instead of attacking people.',
    },
  ],
  phrases: [
    'I hear the frustration on both sides',
    'get the customer unstuck first',
    'untangle the handoff afterward',
    'a gap in the process',
    'take the heat out of this',
    'We are on the same side here',
  ],
  selfChecks: [
    'Acknowledged tension neutrally without dismissing it.',
    'Separated fixing the immediate issue from assigning process improvements.',
    'Avoided "you always / you never" accusations.',
  ],
  testBank: [
    {
      id: 'd25-t1',
      prompt: 'Which phrase prioritizes solving the immediate customer pain?',
      options: [
        'get the customer unstuck first',
        'hide the customer away',
        'push the client later',
      ],
      correctIndex: 0,
      rationale: '"Get [someone] unstuck" is practical, empathetic C1 phrasing.',
    },
    {
      id: 'd25-t2',
      prompt: 'What does "untangle the handoff" mean?',
      options: [
        'Clarify calmly where ownership blurred between teams.',
        'Cancel all future teamwork.',
        'Assign blame in front of the client.',
      ],
      correctIndex: 0,
      rationale: '"Untangle" implies methodical clarification without anger.',
    },
    {
      id: 'd25-t3',
      prompt: 'Complete: "Let’s ______ and focus on the immediate fix."',
      options: [
        'take the heat out of this',
        'throw warm fire out',
        'cool the wall down',
      ],
      correctIndex: 0,
      rationale: '"Take the heat out of" is idiomatic for de-escalating tension.',
    },
    {
      id: 'd25-t4',
      prompt: 'Which phrasing focuses on systems rather than individuals?',
      options: [
        'We spotted a gap in the process.',
        'Your team never reads tickets.',
        'You always drop everything.',
      ],
      correctIndex: 0,
      rationale: 'Process language lowers defensiveness immediately.',
    },
    {
      id: 'd25-t5',
      prompt: 'Pick the sentence that restores shared purpose:',
      options: [
        'We are on the same side here—we both want this resolved cleanly.',
        'Clearly it is me versus all of you.',
        'I do not care who wins this fight.',
      ],
      correctIndex: 0,
      rationale: 'Re-establishing shared goals resets tone fast.',
    },
    {
      id: 'd25-t6',
      prompt: 'Which opener validates tension without taking sides?',
      options: [
        'I hear the frustration on both sides.',
        'Only one of you is making sense.',
        'Nobody should be frustrated.',
      ],
      correctIndex: 0,
      rationale: 'Balanced acknowledgment makes both parties willing to listen.',
    },
  ],
  recapSummary:
    'In tense moments, tone is strategy. Acknowledge frustration, take the heat out of blame, fix the immediate impact first, and untangle the process calmly afterward.',
}
