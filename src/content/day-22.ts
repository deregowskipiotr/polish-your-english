import type { DayContent } from '@/domain'

export const day22: DayContent = {
  dayId: 22,
  dayType: 'standard',
  title: 'The Wedding Table of Strangers',
  modalityLabel: 'Speaking + Note · ~20 min',
  prompt: 'At a wedding you sit with strangers. One asks a personal question you do not want to answer. Start a conversation, sidestep the question politely and move the talk somewhere better. React on the spot.',
  wordTarget: 130,
  grammarTitle: 'Asking and dodging with indirect and tag questions',
  grammarNote: 'Indirect questions sound softer and keep statement word order: "Do you know where the bar is?". Tags invite a reply: "Lovely ceremony, wasn\'t it?".',
  tryIt: [
    {
      id: 'd22-try-1',
      prompt: 'Which indirect question is correct?',
      options: [
        'Do you mind me asking how do you know the couple?',
        'Can you say me how know you the couple?',
        'Do you mind me asking how you know the couple?',
      ],
      correctIndex: 2,
      rationale: 'Statement order inside the question.',
    },
    {
      id: 'd22-try-2',
      prompt: 'Which sidesteps politely?',
      options: [
        'None of your business.',
        'That is a long story. How about you?',
        'I will not provide this information.',
      ],
      correctIndex: 1,
      rationale: 'It deflects and returns the question.',
    },
  ],
  phrases: [
    'how do you know',
    'long story',
    'speaking of which',
    'I would rather not say',
    'what about you',
    'break the ice',
  ],
  selfChecks: [
    'Opened with a natural question.',
    'Avoided the personal question politely.',
    'Changed the topic smoothly.',
  ],
  testBank: [
    {
      id: 'd22-t1',
      prompt: 'It was a beautiful speech, ___?',
      options: [
        'isn\'t it',
        'didn\'t it',
        'wasn\'t it',
      ],
      correctIndex: 2,
      rationale: 'The tag matches "was".',
    },
    {
      id: 'd22-t2',
      prompt: 'You have been here before, ___?',
      options: [
        'didn\'t you',
        'aren\'t you',
        'haven\'t you',
      ],
      correctIndex: 2,
      rationale: 'The tag matches "have".',
    },
    {
      id: 'd22-t3',
      prompt: 'Could you tell me where ___?',
      options: [
        'is the cloakroom',
        'the cloakroom is',
        'does the cloakroom be',
      ],
      correctIndex: 1,
      rationale: 'No inversion.',
    },
    {
      id: 'd22-t4',
      prompt: 'A joke can help to break the ___.',
      options: [
        'wall',
        'ice',
        'silence of',
      ],
      correctIndex: 1,
      rationale: 'Start a relaxed talk.',
    },
    {
      id: 'd22-t5',
      prompt: 'Speaking ___ which, have you tried the cake?',
      options: [
        'about',
        'from',
        'of',
      ],
      correctIndex: 2,
      rationale: 'Linking to a topic.',
    },
    {
      id: 'd22-t6',
      prompt: 'I would rather ___ say.',
      options: [
        'no',
        'don\'t',
        'not',
      ],
      correctIndex: 2,
      rationale: '"Would rather not".',
    },
    {
      id: 'd22-t7',
      prompt: 'You do not smoke, ___?',
      options: [
        'don\'t you',
        'do you',
        'are you',
      ],
      correctIndex: 1,
      rationale: 'Negative sentence, positive tag.',
    },
    {
      id: 'd22-t8',
      prompt: 'Do you happen to know ___ the band starts?',
      options: [
        'when does',
        'at when will',
        'when',
      ],
      correctIndex: 2,
      rationale: 'Indirect question.',
    },
    {
      id: 'd22-t9',
      prompt: 'Nobody warned us about the seating plan, ___ they?',
      options: [
        'didn\'t',
        'hadn\'t',
        'did',
      ],
      correctIndex: 2,
      rationale: 'Negative pronoun "nobody" takes a positive plural tag ("did they?").',
    },
    {
      id: 'd22-t10',
      prompt: 'I\'d rather you ___ where I work just yet.',
      options: [
        'don\'t mention',
        'didn\'t mention',
        'wouldn\'t mention',
      ],
      correctIndex: 1,
      rationale: 'After "I\'d rather you...", use a past form to deflect politely about the present.',
    },
  ],
  recapSummary: 'You kept control of a conversation without being rude. Returning the question is one of the most useful social moves.',
}
