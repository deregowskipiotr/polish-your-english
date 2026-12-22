import type { DayContent } from '@/domain'

export const day07: DayContent = {
  dayId: 7,
  dayType: 'review',
  title: 'The Weekend Where Everything Went Wrong',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt: 'Your weekend was a disaster: noisy neighbours, a missing parcel, a bad meal and a late friend. Tell someone close what happened, which problem annoyed you most and how you tried to fix it.',
  wordTarget: 80,
  grammarTitle: 'Putting it together: requests, past events and habits',
  grammarNote: 'Choose the form by what you want to do: past simple to tell what happened, present perfect for how things stand now, "always + -ing" to complain about a habit and "Could you" to ask for help.',
  tryIt: [
    {
      id: 'd7-try-1',
      prompt: 'Which sentence tells a finished event?',
      options: [
        'My friend has arrived an hour late yesterday.',
        'My friend arrived an hour late.',
        'My friend arrive an hour late.',
      ],
      correctIndex: 1,
      rationale: 'A finished past event.',
    },
    {
      id: 'd7-try-2',
      prompt: 'Which shows the situation now?',
      options: [
        'I still did not found my parcel.',
        'I still not find my parcel.',
        'I still have not found my parcel.',
      ],
      correctIndex: 2,
      rationale: '"Still have not" connects to now.',
    },
  ],
  phrases: [
    'Would you mind',
    'ended up',
    'I am afraid',
    'it gets to me',
    'make it',
    'something came up',
  ],
  selfChecks: [
    'Told the events in order.',
    'Used at least three phrases from days 1 to 6.',
    'Finished with what you want to happen next.',
  ],
  testBank: [
    {
      id: 'd7-t1',
      prompt: 'Would you mind ___ the music down?',
      options: [
        'to turn',
        'turning',
        'turn',
      ],
      correctIndex: 1,
      rationale: 'Mind + -ing.',
    },
    {
      id: 'd7-t2',
      prompt: 'My parcel ___ up at number 12 in the end.',
      options: [
        'has been end',
        'finishing',
        'ended',
      ],
      correctIndex: 2,
      rationale: 'A completed result.',
    },
    {
      id: 'd7-t3',
      prompt: 'I am ___ the soup was cold.',
      options: [
        'scared of',
        'afraid',
        'fearing',
      ],
      correctIndex: 1,
      rationale: '"I am afraid" softens bad news.',
    },
    {
      id: 'd7-t4',
      prompt: 'My neighbour is always ___ at night.',
      options: [
        'drums',
        'drum',
        'drumming',
      ],
      correctIndex: 2,
      rationale: 'Always + -ing.',
    },
    {
      id: 'd7-t5',
      prompt: 'I ___ not slept well since Friday.',
      options: [
        'did',
        'am',
        'have',
      ],
      correctIndex: 2,
      rationale: 'Since needs the present perfect.',
    },
    {
      id: 'd7-t6',
      prompt: 'The food was not ___.',
      options: [
        'enough good',
        'good enough',
        'too enough',
      ],
      correctIndex: 1,
      rationale: 'Adjective + enough.',
    },
    {
      id: 'd7-t7',
      prompt: 'She could not ___ it to the cinema on time.',
      options: [
        'do',
        'have',
        'make',
      ],
      correctIndex: 2,
      rationale: '"Make it" means arrive.',
    },
    {
      id: 'd7-t8',
      prompt: 'Turn left at ___ bank next to my house.',
      options: [
        'a',
        'the',
        'an',
      ],
      correctIndex: 1,
      rationale: 'A known place.',
    },
    {
      id: 'd7-t9',
      prompt: 'Sorry to ___ you with all this.',
      options: [
        'annoy of',
        'disturbing',
        'bother',
      ],
      correctIndex: 2,
      rationale: 'Recycled from day 2.',
    },
    {
      id: 'd7-t10',
      prompt: 'Next weekend I ___ to stay at home.',
      options: [
        'will going',
        'am going',
        'go',
      ],
      correctIndex: 1,
      rationale: 'An intention takes "going to".',
    },
  ],
  recapSummary: 'In one week you have asked, complained, refused and explained. You can now handle everyday friction without losing your calm.',
}
