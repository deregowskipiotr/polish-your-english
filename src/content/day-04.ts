import type { DayContent } from '@/domain'

export const day04: DayContent = {
  dayId: 4,
  dayType: 'standard',
  title: 'The Friend Who Is Always Late',
  modalityLabel: 'Speaking + Message · ~20 min',
  prompt: 'Your close friend is late again and you have been waiting outside the cinema. Leave a message: describe the habit, say how it makes you feel and suggest a change without ending the friendship.',
  wordTarget: 80,
  grammarTitle: 'Talking about habits that annoy you',
  grammarNote: 'Use the present simple for routines ("You usually arrive late"). Use "are always + -ing" to show annoyance ("You are always cancelling"). Use the present continuous for now ("I am standing outside").',
  tryIt: [
    {
      id: 'd4-try-1',
      prompt: 'Which sentence shows annoyance at a habit?',
      options: [
        'You leave now to the last minute.',
        'You always leaving it late.',
        'You are always leaving it to the last minute.',
      ],
      correctIndex: 2,
      rationale: '"Always" + continuous expresses irritation.',
    },
    {
      id: 'd4-try-2',
      prompt: 'Which is the kindest way to raise it?',
      options: [
        'You are a hopeless person.',
        'I know you do not mean to, but it gets to me.',
        'Time is money, goodbye.',
      ],
      correctIndex: 1,
      rationale: 'It separates the person from the behaviour.',
    },
  ],
  phrases: [
    'running late',
    'it gets to me',
    'at the last minute',
    'on time',
    'heads-up',
    'no offence',
  ],
  selfChecks: [
    'Described a habit, not only today.',
    'Said how you feel with an I sentence.',
    'Suggested one realistic change.',
  ],
  testBank: [
    {
      id: 'd4-t1',
      prompt: 'I ___ outside the cinema right now.',
      options: [
        'stand',
        'am standing',
        'have stand',
      ],
      correctIndex: 1,
      rationale: 'It is happening at this moment.',
    },
    {
      id: 'd4-t2',
      prompt: 'You are always ___ your phone at home.',
      options: [
        'leave',
        'left',
        'leaving',
      ],
      correctIndex: 2,
      rationale: 'Always + -ing for an annoying habit.',
    },
    {
      id: 'd4-t3',
      prompt: 'She usually ___ ten minutes late.',
      options: [
        'turning up',
        'is turn up',
        'turns up',
      ],
      correctIndex: 2,
      rationale: 'A routine takes the present simple with -s.',
    },
    {
      id: 'd4-t4',
      prompt: 'Just give me a ___ if you are going to be late.',
      options: [
        'head',
        'heading',
        'heads-up',
      ],
      correctIndex: 2,
      rationale: 'A "heads-up" is an early warning.',
    },
    {
      id: 'd4-t5',
      prompt: 'It really ___ to me when plans change.',
      options: [
        'makes',
        'gets',
        'does',
      ],
      correctIndex: 1,
      rationale: '"It gets to me" means it upsets me.',
    },
    {
      id: 'd4-t6',
      prompt: 'Can you try to be ___ time next week?',
      options: [
        'in',
        'at',
        'on',
      ],
      correctIndex: 2,
      rationale: '"On time" means punctual.',
    },
    {
      id: 'd4-t7',
      prompt: 'We only just made it ___ time for the film.',
      options: [
        'on',
        'in',
        'at',
      ],
      correctIndex: 1,
      rationale: '"In time" means early enough.',
    },
    {
      id: 'd4-t8',
      prompt: 'He cancelled ___ the last minute.',
      options: [
        'in',
        'on',
        'at',
      ],
      correctIndex: 2,
      rationale: 'The phrase is "at the last minute".',
    },
    {
      id: 'd4-t9',
      prompt: '___ offence, but you never check the time.',
      options: [
        'Not',
        'No',
        'Without',
      ],
      correctIndex: 1,
      rationale: '"No offence" warns of a frank comment.',
    },
    {
      id: 'd4-t10',
      prompt: 'Which question invites a solution?',
      options: [
        'Why are you like this?',
        'What would help you leave earlier?',
        'Do you even own a watch?',
      ],
      correctIndex: 1,
      rationale: 'It looks forward instead of attacking.',
    },
  ],
  recapSummary: 'You talked about a habit honestly and kindly. An I sentence and one concrete suggestion keep a hard message friendly.',
}
