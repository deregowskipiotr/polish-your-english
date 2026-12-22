import type { DayContent } from '@/domain'

export const day04: DayContent = {
  dayId: 4,
  dayType: 'standard',
  title: 'Deliver Constructive Feedback Without Softening Away the Point',
  modalityLabel: 'Speaking + Follow-up Note · ~20 min',
  prompt:
    'A colleague submitted a strong deck, but the conclusion buries the main recommendation and lacks cost figures. Give balanced, actionable feedback.',
  wordTarget: 85,
  grammarTitle: 'Separating praise from the specific gap with "where"',
  grammarNote:
    'Avoid the predictable "good job, but..." pivot, which cancels out your praise. Anchor the strength first, then isolate the exact area for adjustment using "Where it would land harder is..." or "What would strengthen this is...".',
  tryIt: [
    {
      id: 'd4-try-1',
      prompt: 'Which feedback sentence sounds both supportive and precise?',
      options: [
        'Nice slides, but everything at the end is kind of messy.',
        'The analysis is solid; what would strengthen the close is pairing your recommendation with rough cost figures.',
        'Great deck, literally no complaints, well except the numbers.',
      ],
      correctIndex: 1,
      rationale: 'A cleft "What would strengthen..." clause spotlights one concrete improvement.',
    },
    {
      id: 'd4-try-2',
      prompt: 'Which line focuses on reader impact instead of personal blame?',
      options: [
        'You always forget to put numbers at the end.',
        'Moving the recommendation up front will make the decision easier for leadership to act on.',
        'Leadership will hate reading this version.',
      ],
      correctIndex: 1,
      rationale: 'Impact-based framing keeps feedback collaborative and actionable.',
    },
  ],
  phrases: [
    'What would strengthen this is',
    'The research itself is thorough',
    'lands much harder',
    'make the decision easier to act on',
    'if you tighten the closing slide',
    'Happy to walk through it together',
  ],
  selfChecks: [
    'Praised one genuine, specific strength before the critique.',
    'Focused on one actionable edit rather than a vague impression.',
    'Tied the change directly to audience impact.',
  ],
  testBank: [
    {
      id: 'd4-t1',
      prompt: 'Which cleft structure highlights a specific revision diplomatically?',
      options: [
        'What would strengthen this is adding clear cost estimates.',
        'What makes you wrong is missing costs.',
        'That you forgot numbers is bad.',
      ],
      correctIndex: 0,
      rationale: '"What would strengthen X is..." frames revision as elevation rather than fault.',
    },
    {
      id: 'd4-t2',
      prompt: 'Complete: "A concise headline ______ with executives."',
      options: ['lands much harder', 'falls very heavier', 'hits more loudness'],
      correctIndex: 0,
      rationale: '"Lands much harder" is natural C1 idiom for stronger audience impact.',
    },
    {
      id: 'd4-t3',
      prompt: 'Which phrase suggests trimming excess text cleanly?',
      options: [
        'tighten the closing slide',
        'squeeze short the end paper',
        'cut tiny the last board',
      ],
      correctIndex: 0,
      rationale: '"Tighten" means edit for clarity and conciseness.',
    },
    {
      id: 'd4-t4',
      prompt: 'Why avoid saying "Great job, but..." in feedback?',
      options: [
        'The word "but" often signals listeners to dismiss the praise before it.',
        'It is grammatically incorrect in formal English.',
        'Praise should never appear in workplace notes.',
      ],
      correctIndex: 0,
      rationale: 'Replacing "but" with a period or "What would strengthen..." keeps both points credible.',
    },
    {
      id: 'd4-t5',
      prompt: 'Choose the collaborative closing offer:',
      options: [
        'Happy to walk through it together for ten minutes.',
        'Fix everything and resend whenever.',
        'Just read my comments and do them.',
      ],
      correctIndex: 0,
      rationale: '"Walk through it together" signals partnership without micromanaging.',
    },
    {
      id: 'd4-t6',
      prompt: 'Which wording keeps feedback anchored in thoroughness?',
      options: [
        'The research itself is thorough; only the framing needs tightening.',
        'Research is kinda ok-ish maybe.',
        'Good try on the deck stuff.',
      ],
      correctIndex: 0,
      rationale: 'Naming the exact strength distinguishes content quality from presentation polish.',
    },
  ],
  recapSummary:
    'Precise feedback pairs genuine praise with one concrete edit tied to listener impact. Cleft clauses like "What would strengthen this is..." keep tone calm and direct.',
}
