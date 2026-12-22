import type { DayContent } from '@/domain'

export const day01: DayContent = {
  dayId: 1,
  dayType: 'standard',
  title: 'State a Clear Position Without Hedging',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt:
    'Your team wants to add two new features right before launch. Explain why you recommend holding them for the next release and propose a clear next step.',
  wordTarget: 80,
  grammarTitle: 'Replacing weak hedges with calibrated stance verbs',
  grammarNote:
    'B1/B2 speakers often soften strong points with "maybe we should" or "I think it is kind of risky." At C1, keep politeness through calibrated framing ("I would hold off on...", "My concern is that...") instead of burying your conclusion.',
  tryIt: [
    {
      id: 'd1-try-1',
      prompt: 'Choose the sharpest, most professional recommendation:',
      options: [
        'Maybe we could possibly wait on those features.',
        'I would hold off on those features until after launch.',
        'I think those features are kind of not ready.',
      ],
      correctIndex: 1,
      rationale:
        '"I would hold off on..." states a decisive recommendation while remaining diplomatic.',
    },
    {
      id: 'd1-try-2',
      prompt: 'Which opener directly frames the main risk before details?',
      options: [
        'My main concern is that extra scope could slip the launch date.',
        'Just to say something quickly about maybe the schedule.',
        'There are some things that are maybe a problem.',
      ],
      correctIndex: 0,
      rationale:
        '"My main concern is that..." foregrounds the risk cleanly without hedging.',
    },
  ],
  phrases: [
    'I would hold off on',
    'My main concern is that',
    'at this stage',
    'protect the launch window',
    'revisit this once we ship',
    'to keep the scope tight',
  ],
  selfChecks: [
    'Stated my recommendation in the first two sentences.',
    'Explained one concrete risk without using "maybe" or "kind of".',
    'Closed with a clear next step and timeline.',
  ],
  testBank: [
    {
      id: 'd1-t1',
      prompt: 'Which sentence expresses a firm but polite delay?',
      options: [
        'I would hold off on the redesign until Q2.',
        'I guess we should not maybe do the redesign.',
        'We stop the redesign because no.',
      ],
      correctIndex: 0,
      rationale:
        '"Hold off on" is natural, decisive C1 phrasing for intentionally postponing work.',
    },
    {
      id: 'd1-t2',
      prompt: 'Complete the sentence: "We need to freeze new tickets ______."',
      options: ['at this stage', 'on this stage', 'for this timing'],
      correctIndex: 0,
      rationale:
        'The fixed collocation is "at this stage" (not "on" or "for this timing").',
    },
    {
      id: 'd1-t3',
      prompt: 'Which option best communicates guarding a release deadline?',
      options: [
        'protect the launch window',
        'save the opening door',
        'keep safe the starting moment',
      ],
      correctIndex: 0,
      rationale:
        '"Protect the launch window" is idiomatic executive English for defending a release date.',
    },
    {
      id: 'd1-t4',
      prompt:
        'Replace the hedged line: "I think maybe the risk is we miss testing."',
      options: [
        'My main concern is that we will cut testing short.',
        'I feel like maybe testing could be a bit less.',
        'Possibly the problem is somewhat testing.',
      ],
      correctIndex: 0,
      rationale:
        '"My main concern is that..." states the exact consequence cleanly and directly.',
    },
    {
      id: 'd1-t5',
      prompt: 'Which phrase naturally defers a debate until after release?',
      options: [
        'revisit this once we ship',
        'go back to this after shipping day happens',
        'look again this when we sent',
      ],
      correctIndex: 0,
      rationale:
        '"Revisit this once we ship" is concise and pairs a strong verb with a clear milestone.',
    },
    {
      id: 'd1-t6',
      prompt: 'Pick the correct preposition: "hold off ___ adding extra scope."',
      options: ['on', 'at', 'to'],
      correctIndex: 0,
      rationale:
        'The phrasal verb is always "hold off on + noun/gerund".',
    },
    {
      id: 'd1-t7',
      prompt: 'Which phrase explains why you declined optional requests?',
      options: [
        'to keep the scope tight',
        'to make the border small',
        'for holding the range closed',
      ],
      correctIndex: 0,
      rationale:
        '"Keep the scope tight" is the standard idiomatic collocation in project discussions.',
    },
    {
      id: 'd1-t8',
      prompt:
        'Which structure balances firmness and diplomacy in a stakeholder email?',
      options: [
        'Lead with the recommendation, name the trade-off, then propose when to revisit.',
        'Apologize twice, list every detail, and avoid making a decision.',
        'Soften every sentence with "maybe" and "just" so no one disagrees.',
      ],
      correctIndex: 0,
      rationale:
        'Decision-first framing with a clear trade-off and follow-up reads as confident and respectful.',
    },
  ],
  recapSummary:
    'Strong positions do not sound blunt when framed through calibrated verbs and concrete trade-offs. You swapped vague hedges for direct recommendation markers and anchored the next step to a real milestone.',
}
