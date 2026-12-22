import type { DayContent } from '@/domain'

export const day16: DayContent = {
  dayId: 16,
  dayType: 'standard',
  title: 'Coach Instead of Fixing It Yourself',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt:
    'A newer teammate feels stuck on how to structure a client presentation and asks you to write the outline. Encourage ownership with two guiding prompts and a quick check-in.',
  wordTarget: 80,
  grammarTitle: 'Empowering prompts with "Walk me through..." and "How would you...?"',
  grammarNote:
    'Rescuing teammates feels fast today but builds dependency tomorrow. Swap directives ("Do slides 1–3 like this") for reflective coaching stems ("What is the single decision you want from them?", "Take a first pass and...").',
  tryIt: [
    {
      id: 'd16-try-1',
      prompt: 'Which reply builds autonomy while offering real support?',
      options: [
        'Take a first pass at three bullet points—what is the one decision you want the client to make?',
        'Send me the file, I will just rewrite it tonight.',
        'Figure it out yourself, I am too busy.',
      ],
      correctIndex: 0,
      rationale: 'One sharp prompt plus a low-pressure draft empowers the teammate.',
    },
    {
      id: 'd16-try-2',
      prompt: 'Pick the encouraging check-in line:',
      options: [
        'Once you have a rough skeleton, let’s pressure-test it together for ten minutes.',
        'I will grade every slide carefully later.',
        'Do not bother me until it is completely final.',
      ],
      correctIndex: 0,
      rationale: '"Rough skeleton" lowers perfectionism; "pressure-test" frames review as teamwork.',
    },
  ],
  phrases: [
    'Take a first pass at',
    'Walk me through your thinking',
    'a rough skeleton',
    'the single decision you want',
    'pressure-test it together',
    'I am happy to be a sounding board',
  ],
  selfChecks: [
    'Declined rewriting the work for them without sounding cold.',
    'Asked at least one clarifying coaching question.',
    'Set a short, concrete check-in once a draft exists.',
  ],
  testBank: [
    {
      id: 'd16-t1',
      prompt: 'Which phrase means creating an initial draft attempt?',
      options: [
        'take a first pass at',
        'throw a first turn to',
        'make a start run over',
      ],
      correctIndex: 0,
      rationale: '"Take a first pass at" is idiomatic collaborative English.',
    },
    {
      id: 'd16-t2',
      prompt: 'What is a "sounding board"?',
      options: [
        'Someone you test ideas with to gain perspective before finalizing.',
        'A noisy hardware monitor.',
        'A checklist of formatting rules.',
      ],
      correctIndex: 0,
      rationale: 'Offering to be a sounding board signals support without taking over.',
    },
    {
      id: 'd16-t3',
      prompt: 'Complete: "Send over ______ before spending hours polishing slides."',
      options: ['a rough skeleton', 'a hard bone', 'a loose wire'],
      correctIndex: 0,
      rationale: '"Rough skeleton" vividly describes a bare-bones outline.',
    },
    {
      id: 'd16-t4',
      prompt: 'Which stem encourages the teammate to articulate reasoning?',
      options: [
        'Walk me through your thinking on slide two.',
        'Copy my template word for word.',
        'Why did you fail to finish?',
      ],
      correctIndex: 0,
      rationale: '"Walk me through..." invites structured ownership.',
    },
    {
      id: 'd16-t5',
      prompt: 'What does "pressure-test an outline" mean?',
      options: [
        'Check its logic and flow against tough questions before presenting.',
        'Increase font size until it looks bold.',
        'Delete half the slides randomly.',
      ],
      correctIndex: 0,
      rationale: '"Pressure-test" signals constructive stress-checking of ideas.',
    },
    {
      id: 'd16-t6',
      prompt: 'Why anchor coaching in "the single decision you want"?',
      options: [
        'It cuts clutter and organizes the whole deck around one outcome.',
        'It removes the need for supporting evidence.',
        'It shortens the meeting to thirty seconds.',
      ],
      correctIndex: 0,
      rationale: 'Starting from the desired decision sharpens every slide.',
    },
  ],
  recapSummary:
    'Strong mentors ask sharp questions before picking up the keyboard. Invite a rough skeleton, clarify the target decision, and act as a sounding board.',
}
