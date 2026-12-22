import type { DayContent } from '@/domain'

export const day20: DayContent = {
  dayId: 20,
  dayType: 'standard',
  title: 'Convince Your Family to Get a Dog',
  modalityLabel: 'Speaking + Email · ~20 min',
  prompt: 'You want a dog. Your family says it means mess, cost and no holidays. Present your case, answer each worry and admit the strongest point against you.',
  wordTarget: 110,
  grammarTitle: 'Arguing for something with -ing and to',
  grammarNote: 'Some verbs take -ing (enjoy, avoid, mind, suggest), others take "to" (promise, offer, agree, decide). Use these to make commitments believable.',
  tryIt: [
    {
      id: 'd20-try-1',
      prompt: 'Which promise is correct?',
      options: [
        'I promise walking it every morning.',
        'I promise that to walk it.',
        'I promise to walk it every morning.',
      ],
      correctIndex: 2,
      rationale: '"Promise" + to.',
    },
    {
      id: 'd20-try-2',
      prompt: 'Which concedes a point?',
      options: [
        'Holidays are not existing.',
        'I take your point about holidays, but we could plan ahead.',
        'You are wrong about all.',
      ],
      correctIndex: 1,
      rationale: 'Concede, then answer.',
    },
  ],
  phrases: [
    'I take your point',
    'pitch in',
    'look after',
    'in the long run',
    'I am willing to',
    'think it over',
  ],
  selfChecks: [
    'Gave two arguments for.',
    'Answered at least two worries.',
    'Admitted one real disadvantage.',
  ],
  testBank: [
    {
      id: 'd20-t1',
      prompt: 'I would not mind ___ up early.',
      options: [
        'to get',
        'getting',
        'get',
      ],
      correctIndex: 1,
      rationale: 'Mind + -ing.',
    },
    {
      id: 'd20-t2',
      prompt: 'I am willing ___ pay part of the cost.',
      options: [
        'for',
        'of',
        'to',
      ],
      correctIndex: 2,
      rationale: '"Willing to".',
    },
    {
      id: 'd20-t3',
      prompt: 'We could avoid ___ long trips.',
      options: [
        'to take',
        'take',
        'taking',
      ],
      correctIndex: 2,
      rationale: 'Avoid + -ing.',
    },
    {
      id: 'd20-t4',
      prompt: 'Who will look ___ it when we are away?',
      options: [
        'for at',
        'after',
        'over to',
      ],
      correctIndex: 1,
      rationale: '"Look after" means care for.',
    },
    {
      id: 'd20-t5',
      prompt: 'Everyone will have to pitch ___.',
      options: [
        'up',
        'in',
        'on',
      ],
      correctIndex: 1,
      rationale: 'Help together.',
    },
    {
      id: 'd20-t6',
      prompt: 'In the long ___, it will be good for us.',
      options: [
        'term of',
        'way of',
        'run',
      ],
      correctIndex: 2,
      rationale: '"In the long run".',
    },
    {
      id: 'd20-t7',
      prompt: 'Please think it ___ before you say no.',
      options: [
        'on',
        'about of',
        'over',
      ],
      correctIndex: 2,
      rationale: 'Consider it.',
    },
    {
      id: 'd20-t8',
      prompt: 'I would hate to stop ___ to the park just because we got busy.',
      options: [
        'to go',
        'going',
        'go',
      ],
      correctIndex: 1,
      rationale: '"Stop + -ing" means quit an activity; "stop + to" means pause in order to do something.',
    },
    {
      id: 'd20-t9',
      prompt: 'It is no use ___ about it.',
      options: [
        'to argue',
        'arguing',
        'argue',
      ],
      correctIndex: 1,
      rationale: '"It is no use" + -ing.',
    },
    {
      id: 'd20-t10',
      prompt: 'Remember ___ the vet before we bring the puppy home.',
      options: [
        'calling',
        'to call',
        'call',
      ],
      correctIndex: 1,
      rationale: '"Remember + to" means do not forget to do it; "remember + -ing" recalls a past event.',
    },
  ],
  recapSummary: 'You argued, listened and answered. Admitting a weak point made the rest of your case more believable.',
}
