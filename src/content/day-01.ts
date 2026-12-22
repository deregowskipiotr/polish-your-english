import type { DayContent } from '@/domain'

export const day01: DayContent = {
  dayId: 1,
  dayType: 'standard',
  title: 'The Neighbour Who Drums at Midnight',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt:
    'Your new neighbour practises the drums late at night, and you have to get up early. Explain the problem in a friendly way, ask them to change what they do and suggest a solution that works for both of you.',
  wordTarget: 80,
  grammarTitle: 'Making polite requests that are still clear',
  grammarNote:
    'Direct orders such as "Stop playing at night" can sound rude, but too many words like "maybe" and "possibly" hide what you want. Use "Could you...?", "Would you mind + -ing?" or "I was wondering if you could...". To ask someone not to do something, say "Would you mind not playing after ten?" A more advanced option is "I\'d rather you didn\'t play after ten" (past form, present or future meaning).',
  tryIt: [
    {
      id: 'd1-try-1',
      prompt: 'Choose the request that is both polite and clear:',
      options: [
        'You have to stop playing your drums now.',
        'Could you maybe think about possibly drumming a bit less?',
        'Would you mind not playing after ten?',
      ],
      correctIndex: 2,
      rationale:
        '"Would you mind not + -ing" is polite and says exactly what you want.',
    },
    {
      id: 'd1-try-2',
      prompt: 'Which sentence explains your problem without blaming anyone?',
      options: [
        'You are always so loud and you never think about others.',
        'The thing is, I have to get up at six.',
        'I am not sure, but there might be some sort of sound.',
      ],
      correctIndex: 1,
      rationale:
        '"The thing is..." introduces your reason calmly, and the fact speaks for itself.',
    },
  ],
  phrases: [
    'Would you mind',
    'I was wondering if you could',
    'The thing is',
    'keep the noise down',
    'appreciate it if',
    'works for both of us',
  ],
  selfChecks: [
    'Explained the problem without insulting or blaming my neighbour.',
    'Made one clear, polite request.',
    'Suggested a solution that works for both of us.',
  ],
  testBank: [
    {
      id: 'd1-t1',
      prompt: 'Complete the request: "Would you mind ______ after ten?"',
      options: ['to not play', 'not playing', 'don\'t play'],
      correctIndex: 1,
      rationale:
        'After "Would you mind" we use the -ing form. The negative is "not + -ing".',
    },
    {
      id: 'd1-t2',
      prompt:
        'Complete the sentence: "I was wondering if you ______ practise a bit earlier."',
      options: ['can to', 'will can', 'could'],
      correctIndex: 2,
      rationale:
        '"I was wondering if you could..." is a polite, indirect request.',
    },
    {
      id: 'd1-t3',
      prompt: 'Complete the phrase: "Could you keep the noise ______, please?"',
      options: ['under', 'down', 'off'],
      correctIndex: 1,
      rationale: '"Keep the noise down" means to be quieter.',
    },
    {
      id: 'd1-t4',
      prompt:
        'Complete the sentence: "I would really appreciate ______ if you could finish by ten."',
      options: ['that', 'this', 'it'],
      correctIndex: 2,
      rationale:
        'The fixed pattern is "I would appreciate it if...". Do not leave out "it".',
    },
    {
      id: 'd1-t5',
      prompt: 'Which request is the most polite and still clear?',
      options: [
        'Stop playing the drums at night, please.',
        'Perhaps the drums could be a little different sometimes.',
        'Could you finish playing by ten, please?',
      ],
      correctIndex: 2,
      rationale:
        '"Could you...?" is polite, and "by ten" makes the request precise. The first is an order and the second is too vague.',
    },
    {
      id: 'd1-t6',
      prompt:
        'Complete the sentence: "He didn\'t stop ______ until two in the morning."',
      options: ['to play', 'playing', 'play'],
      correctIndex: 1,
      rationale:
        '"Stop + -ing" means to finish an activity. "Stop to play" means to pause in order to play.',
    },
    {
      id: 'd1-t7',
      prompt: 'Complete the sentence: "The thing is, I have to ______ at six."',
      options: ['stand up', 'raise', 'get up'],
      correctIndex: 2,
      rationale:
        '"Get up" means to leave your bed. "Stand up" means to rise to your feet.',
    },
    {
      id: 'd1-t8',
      prompt: 'Which sentence suggests a compromise?',
      options: [
        'I can hear every single beat through the wall.',
        'Could we agree on a time that works for both of us?',
        'I need to get up very early for work.',
      ],
      correctIndex: 1,
      rationale:
        'A compromise invites both people to agree. The other sentences only describe the problem.',
    },
    {
      id: 'd1-t9',
      prompt:
        'Complete the sentence: "I don\'t mind you playing, ______ not so late."',
      options: ['despite', 'unless', 'but'],
      correctIndex: 2,
      rationale: '"But" adds the limit to what you accept.',
    },
    {
      id: 'd1-t10',
      prompt: 'Complete the sentence: "I\'d rather you ______ play after ten."',
      options: ['don\'t', 'didn\'t', 'won\'t'],
      correctIndex: 1,
      rationale:
        'After "I\'d rather you..." we use a past form, even when we mean now or the future.',
    },
  ],
  recapSummary:
    'A good request is friendly and clear at the same time. You explained your reason, asked politely with "Would you mind" or "I was wondering if you could", and offered a solution for both sides.',
}