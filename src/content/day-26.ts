import type { DayContent } from '@/domain'

export const day26: DayContent = {
  dayId: 26,
  dayType: 'standard',
  title: 'Deliver a Crisp Elevator Intro That Sounds Human',
  modalityLabel: 'Speaking + Intro Note · ~20 min',
  prompt:
    'Someone at a conference asks what you do. Avoid robotic job titles—explain who you help, what problem you sharpen, and invite a natural follow-up.',
  wordTarget: 70,
  grammarTitle: 'Concrete action verbs over buzzword strings',
  grammarNote:
    'Buzzwords ("synergistic digital transformation specialist") evaporate instantly. Anchor introductions on plain verbs and outcomes ("I help product teams cut launch delays by turning fuzzy briefs into clear plans").',
  tryIt: [
    {
      id: 'd26-try-1',
      prompt: 'Which intro actually makes someone curious to ask a follow-up?',
      options: [
        'I work with engineering teams to untangle messy releases so they ship on schedule without burnout.',
        'I am a dynamic cross-functional synergy optimization lead.',
        'Uh just normal office computer stuff mostly.',
      ],
      correctIndex: 0,
      rationale: 'Plain verbs + tangible outcome beat buzzwords every time.',
    },
    {
      id: 'd26-try-2',
      prompt: 'Pick the natural conversation opener after introducing yourself:',
      options: [
        'How about you—what brings you to the event this year?',
        'Do you want to buy my consulting package right now?',
        'Anyway I am very busy.',
      ],
      correctIndex: 0,
      rationale: 'A warm, open hand-off turns a pitch into real rapport.',
    },
  ],
  phrases: [
    'The short version is I help',
    'turn fuzzy ideas into',
    'without the usual chaos',
    'lately I have been focused on',
    'That is the part I enjoy most',
    'What brings you here today',
  ],
  selfChecks: [
    'Zero corporate buzzwords or empty title jargon.',
    'Explained a real outcome in plain, memorable language.',
    'Turned the conversation warmly back to the listener.',
  ],
  testBank: [
    {
      id: 'd26-t1',
      prompt: 'Which phrasing makes abstract work immediately vivid?',
      options: [
        'turn fuzzy ideas into shippable plans',
        'leverage synergistic ideation paradigms',
        'facilitate conceptual alignment matrices',
      ],
      correctIndex: 0,
      rationale: '"Turn fuzzy ideas into..." paints a concrete before-and-after picture.',
    },
    {
      id: 'd26-t2',
      prompt: 'Complete: "______ improving onboarding for new customers."',
      options: [
        'Lately I have been focused on',
        'Recently I am busy making',
        'Since soon I work near',
      ],
      correctIndex: 0,
      rationale: 'Present perfect continuous smoothly shares current work.',
    },
    {
      id: 'd26-t3',
      prompt: 'Which phrase softens a self-intro naturally?',
      options: [
        'The short version is I help teams ship cleanly.',
        'Allow me to recite my full resume.',
        'I have won seventeen awards.',
      ],
      correctIndex: 0,
      rationale: '"The short version is..." sounds relaxed and considerate.',
    },
    {
      id: 'd26-t4',
      prompt: 'Pick the natural warm follow-up question:',
      options: [
        'What brings you here today?',
        'How much money do you make?',
        'Why did you pick this job?',
      ],
      correctIndex: 0,
      rationale: 'Open curiosity builds easy conference rapport.',
    },
    {
      id: 'd26-t5',
      prompt: 'Which line signals genuine energy without hype?',
      options: [
        'That is the part I enjoy most.',
        'I am passionately disrupted daily.',
        'My synergy level is maxed out.',
      ],
      correctIndex: 0,
      rationale: 'Understated sincerity sounds far more confident than hype.',
    },
    {
      id: 'd26-t6',
      prompt: 'Why skip dense buzzwords in introductions?',
      options: [
        'Concrete outcomes stick in memory and invite natural follow-ups.',
        'Buzzwords are banned by grammar textbooks.',
        'Short sentences sound less professional.',
      ],
      correctIndex: 0,
      rationale: 'Plain, vivid language creates immediate connection.',
    },
  ],
  recapSummary:
    'Memorable intros sound human, not rehearsed. Skip buzzwords, state who you help and what changes, and hand the conversation warmly back.',
}
