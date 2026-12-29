// Week 5 practice, examples and lessons by topic: can / can’t · have to / has to · don’t / doesn’t have to.
// The first 300 questions (week5-questions.mjs) keep their ids and move to the topic they practise.
import { buildSentence } from '../../site/js/core/school.js';
import { QUESTIONS as FIRST, CARDS as FIRST_CARDS, PASSAGES as FIRST_PASSAGES } from './week5-questions.mjs';
import { LEARN as FIRST_LEARN, EXAMPLES as FIRST_EXAMPLES } from './week5-week.mjs';
import { SCENES } from './week5-data.mjs';
import { items, createSet, makeBanks, move, inside, isSingle, ingForm, curly, PEOPLE, harder, withPronoun, pronounQuestion } from './topic-kit.mjs';
import * as MORE_CONTENT from './week5-more.mjs';
import { FILLS, CLOZES, CLOZE_HINTS, FILL_CARDS } from './week5-fill.mjs';

const say = (item, form) => inside(buildSentence(item.who, item.verb, form).text, item.who);
const { list, choose, jumble, change, fix, decide, dialogue, reading, more, fills, clozes } = createSet('w5');
const { SAY, NOTES, LESSON_SAY } = MORE_CONTENT;
const rest = (item) => item.verb.rest.replace('{poss}', item.who.poss);
const tail = (item) => `${rest(item) ? ` ${rest(item)}` : ''}.`;
const wordAt = (text, word) => text.replace(/[.?]$/, '').split(' ').indexOf(word);

// ===================== sentences =====================
const CAN = items([
  ['leo', 'run', 'very fast', 'Leo wins every race.'], ['mia', 'swim', 'well', 'Mia is on the swimming team.'],
  ['bird', 'fly', '', 'A bird has strong wings.'], ['I', 'count', 'to one hundred', 'I know all the numbers in English.'],
  ['we', 'use', 'our tablets', 'The teacher says yes to tablets today.'], ['sam', 'ride', 'a bike', 'Sam doesn’t need help on two wheels.'],
  ['ana', 'play', 'the piano', 'Ana has music lessons every Monday.'], ['they', 'speak', 'two languages', 'They use English at school and Turkish at home.'],
  ['pepper', 'climb', 'trees', 'Pepper the cat has sharp claws.'], ['dad', 'cook', 'very well', 'Everyone loves Dad’s food.'],
  ['you', 'sit', 'here', 'This chair is free.'], ['you', 'open', 'the window', 'It is hot, and the teacher says OK.'],
  ['we', 'play', 'in the garden', 'It is sunny, and Mom says yes.'], ['children', 'eat', 'their snacks now', 'It is break time.'],
  ['mom', 'drive', 'a bus', 'Mom is a bus driver.'], ['sister', 'write', 'her name', 'My sister knows all the letters in her name.'],
  ['fish', 'breathe', 'under water', 'A fish lives in the sea.'], ['brother', 'carry', 'the heavy box', 'My brother is very strong.'],
  ['miasam', 'sing', 'the new song', 'Mia and Sam know all the words.'], ['I', 'see', 'the board', 'I have my new glasses.'],
  ['we', 'borrow', 'two books', 'The library rule says “Two books each.”'], ['leo', 'jump', 'over the box', 'The box is small, and Leo is good at sports.'],
  ['ana', 'draw', 'a horse', 'Ana’s pictures look real.'], ['you', 'have', 'some cake', 'There is birthday cake for everyone.']
]);
const CANT = items([
  ['fish', 'walk', 'on land', 'A fish has no legs.'], ['penguin', 'fly', '', 'A penguin has very small wings.'],
  ['we', 'run', 'in the hall', 'The sign says “Walk!”'], ['leo', 'swim', 'yet', 'Leo is still learning in the small pool.'],
  ['baby', 'talk', 'yet', 'The baby is three months old.'], ['you', 'eat', 'in the library', 'The sign says “No food.”'],
  ['I', 'reach', 'the top shelf', 'I am too short.'], ['sam', 'play', 'outside', 'It is raining hard, and Mom says no.'],
  ['ana', 'hear', 'the teacher', 'The class is very noisy.'], ['they', 'use', 'their phones', 'The school rule says “No phones.”'],
  ['mia', 'open', 'the door', 'The door is locked.'], ['dad', 'find', 'his keys', 'The keys are not in Dad’s bag or on the table.'],
  ['we', 'cross', 'the road now', 'The light is red.'], ['brother', 'drive', 'a car', 'My brother is only ten.'],
  ['children', 'swim', 'here', 'The sign says “Deep water! Danger!”'], ['I', 'read', 'this word', 'The word is too long and difficult for me.'],
  ['you', 'touch', 'the paintings', 'The museum sign says “Hands off!”'], ['sister', 'ride', 'a bike', 'My sister always falls off.'],
  ['pepper', 'open', 'the tin', 'Pepper is a cat. It has paws, not hands.'], ['leo', 'lift', 'the big box', 'The box is much too heavy for Leo.'],
  ['we', 'go', 'to the gym', 'The gym is closed today.'], ['miasam', 'sit', 'on this bench', 'The paint is wet.'],
  ['ana', 'sleep', '', 'The dogs are very loud tonight.'], ['you', 'stand', 'up now', 'The bus is moving fast.']
]);
const CAN_Q = items([
  ['you', 'swim', '', 'Ask a friend about the pool.', true], ['you', 'ride', 'a horse', 'Ask a friend about horses.', false],
  ['I', 'open', 'the window', 'You are hot. Ask your teacher.', true], ['we', 'play', 'outside', 'It is raining. Ask Mom for you and your friend.', false],
  ['you', 'help', 'me', 'Your bag is heavy. Ask a friend.', true], ['you', 'lend', 'me a pencil', 'You forgot your pencil. Ask a friend.', true],
  ['leo', 'play', 'the guitar', 'Ask about Leo and music.', false], ['ana', 'speak', 'French', 'Ask about Ana and languages.', true],
  ['penguin', 'fly', '', 'Ask about a penguin.', false], ['they', 'come', 'to the party', 'Ask about your friends and Saturday.', true],
  ['we', 'use', 'our books', 'It is a test. Ask the teacher for the class.', false], ['sam', 'cook', 'pasta', 'Ask about Sam in the kitchen.', true],
  ['mia', 'skate', '', 'Ask about Mia on the ice.', false], ['I', 'have', 'some water', 'You are thirsty. Ask Grandma.', true],
  ['we', 'sit', 'together', 'Ask the teacher for you and your friend.', true], ['you', 'see', 'the moon', 'It is cloudy. Ask a friend at the window.', false],
  ['pepper', 'swim', '', 'Ask about Pepper the cat.', false], ['you', 'say', 'that again', 'You didn’t hear. Ask your friend.', true],
  ['I', 'go', 'home now', 'You feel sick at school. Ask the nurse.', true], ['they', 'hear', 'us', 'Your friends are far away. Ask about them.', false]
], 'yes');

const HAVE = items([
  ['I', 'wear', 'a uniform', 'It is a school rule.'], ['I', 'get', 'up at seven', 'School starts at eight.'],
  ['we', 'wear', 'helmets', 'We are riding our bikes.'], ['we', 'be', 'quiet', 'The baby is sleeping.'],
  ['they', 'wait', 'in line', 'There are many people at the bus stop.'], ['you', 'turn', 'off your phone', 'The film is starting.'],
  ['you', 'brush', 'your teeth', 'It is bedtime.'], ['children', 'stay', 'with the teacher', 'The zoo is big and busy.'],
  ['friends', 'finish', 'their project', 'The project is for tomorrow.'], ['miasam', 'clean', 'their desks', 'There is paint on the desks.'],
  ['I', 'feed', 'the cat', 'Pepper is hungry.'], ['I', 'study', 'tonight', 'There is a test tomorrow.'],
  ['we', 'take', 'off our shoes', 'Our shoes are full of mud.'], ['we', 'leave', 'now', 'The bus comes in two minutes.'],
  ['they', 'buy', 'some milk', 'There is no milk at home.'], ['they', 'listen', 'to the coach', 'They want to learn the game.'],
  ['you', 'stop', 'here', 'The traffic light is red.'], ['you', 'return', 'this book', 'The library needs it today.'],
  ['children', 'wash', 'their hands', 'Lunch is ready.'], ['friends', 'bring', 'a signed form', 'The class trip is on Friday.'],
  ['miasam', 'practise', 'every day', 'Their show is next week.'], ['I', 'help', 'my mom', 'Ten people are coming to dinner.'],
  ['we', 'recycle', 'the paper', 'It is a rule at our green school.'], ['they', 'sit', 'down', 'The bus is moving.']
]);
const HAS = items([
  ['leo', 'wear', 'a tie', 'It is a rule for photo day.'], ['mia', 'take', 'the bus', 'Mia lives far from school.'],
  ['ana', 'finish', 'her homework', 'The homework is for tomorrow.'], ['sam', 'clean', 'his room', 'There are toys everywhere!'],
  ['brother', 'go', 'to bed early', 'My brother has a match in the morning.'], ['sister', 'wear', 'her glasses', 'My sister wants to see the board.'],
  ['dad', 'work', 'on Saturday', 'Dad’s restaurant is open all week.'], ['mom', 'drive', 'to work', 'There is no bus to Mom’s office.'],
  ['rosa', 'check', 'our tests', 'We gave Ms. Rosa our tests today.'], ['pepper', 'stay', 'at the vet', 'Pepper the cat is very sick.'],
  ['baby', 'sleep', 'in the afternoon', 'The baby gets very tired.'], ['leo', 'raise', 'his hand', 'Leo wants to ask a question in class.'],
  ['mia', 'return', 'her library book', 'Today is the last day.'], ['ana', 'wear', 'a coat', 'It is snowing.'],
  ['sam', 'share', 'a book', 'There aren’t enough books today.'], ['brother', 'walk', 'the dog', 'It is my brother’s turn today.'],
  ['sister', 'practise', 'the piano', 'My sister’s concert is on Sunday.'], ['dad', 'fix', 'the car', 'The car doesn’t start.'],
  ['mom', 'buy', 'some bread', 'There is no bread for breakfast.'], ['driver', 'stop', 'at the light', 'The light is red.'],
  ['leo', 'drink', 'more water', 'It is very hot today.'], ['mia', 'call', 'her grandma', 'It is Grandma’s birthday.'],
  ['ana', 'wait', 'for her brother', 'Ana’s brother is still in class.'], ['sam', 'carry', 'his own bag', 'It is a rule on the class trip.']
]);
const HAVE_Q = items([
  ['you', 'wear', 'a uniform', 'Ask a new friend about school clothes.', true], ['leo', 'wear', 'glasses', 'Ask about Leo in class.', true],
  ['we', 'bring', 'lunch', 'Ask the teacher about the class trip.', false], ['ana', 'walk', 'to school', 'Ask about Ana in the morning.', false],
  ['I', 'finish', 'this today', 'Ask your teacher about your work.', true], ['mia', 'get', 'up early', 'Ask about Mia on Sunday.', false],
  ['they', 'take', 'a test', 'Ask about the other class.', true], ['sam', 'help', 'at home', 'Ask about Sam and housework.', true],
  ['you', 'feed', 'the cat', 'Ask your friend about Pepper.', true], ['dad', 'work', 'today', 'Ask about Dad. It is a holiday.', false],
  ['children', 'wait', 'outside', 'Ask about the children at the door.', true], ['rosa', 'teach', 'on Saturday', 'Ask about Ms. Rosa and the weekend.', false],
  ['they', 'wear', 'helmets', 'Ask about your friends and their bikes.', true], ['pepper', 'go', 'to the vet', 'Ask about Pepper. The cat is sick.', true],
  ['we', 'read', 'this page', 'Ask the teacher for the class.', true], ['mia', 'practise', 'every day', 'Ask about Mia and the piano.', true],
  ['you', 'go', 'now', 'Ask your friend at the door.', false], ['ana', 'clean', 'her room', 'Ask about Ana. Her room is tidy.', false],
  ['I', 'write', 'my name', 'Ask your teacher about the test paper.', true], ['sam', 'learn', 'all the words', 'Ask about Sam and the quiz.', true]
], 'yes');

const DONT = items([
  ['I', 'get', 'up early', 'It is Sunday.'], ['I', 'wear', 'a uniform', 'My school has no uniform.'],
  ['I', 'cook', 'tonight', 'We are eating at a restaurant.'], ['we', 'bring', 'pencils', 'The teacher has pencils for everyone.'],
  ['we', 'do', 'homework today', 'It is the first day of the holiday.'], ['we', 'hurry', '', 'We have lots of time.'],
  ['they', 'take', 'the bus', 'They live next to the school.'], ['they', 'buy', 'tickets', 'The museum is free.'],
  ['they', 'pay', 'for lunch', 'Lunch is free at their school.'], ['you', 'finish', 'the soup', 'You are full. That’s OK.'],
  ['you', 'speak', 'in front of the class', 'You can write your answer if you want.'], ['you', 'help', 'me', 'I can do it alone, thank you.'],
  ['children', 'wear', 'coats', 'It is warm today.'], ['children', 'sit', 'in a circle', 'They can choose any place.'],
  ['friends', 'come', 'early', 'Any time is fine for the party.'], ['friends', 'bring', 'presents', 'Mia says, “Presents are optional.”'],
  ['miasam', 'study', 'tonight', 'Their test is next month.'], ['miasam', 'share', 'a book', 'There is a book for everyone.'],
  ['I', 'wash', 'the dishes', 'Dad is washing them.'], ['we', 'wait', 'in line', 'There is nobody here.'],
  ['they', 'learn', 'the whole song', 'One part is enough.'], ['you', 'answer', 'every question', 'You can choose five questions.'],
  ['I', 'clean', 'my room today', 'My room is clean.'], ['we', 'wear', 'helmets', 'We are walking, not riding bikes.']
]);
const DOESNT = items([
  ['sam', 'wear', 'a tie', 'A tie is optional at Sam’s school.'], ['leo', 'go', 'to school today', 'It is Saturday.'],
  ['mia', 'take', 'an umbrella', 'It is sunny.'], ['ana', 'walk', 'home', 'Dad is coming by car.'],
  ['brother', 'share', 'his room', 'There is a room for everyone in our house.'], ['sister', 'go', 'to school', 'My sister is only two.'],
  ['dad', 'work', 'today', 'It is a holiday.'], ['mom', 'cook', 'dinner', 'We are having pizza from the shop.'],
  ['rosa', 'speak', 'loudly', 'The class is very quiet.'], ['pepper', 'take', 'a bath', 'Cats clean themselves.'],
  ['baby', 'brush', 'her teeth', 'The baby has no teeth.'], ['leo', 'carry', 'his books', 'Leo keeps his books at school.'],
  ['mia', 'write', 'with a pen', 'Pencils are fine too.'], ['ana', 'buy', 'a costume', 'Ana has one from last year.'],
  ['sam', 'eat', 'the carrots', 'Sam can choose his vegetables.'], ['brother', 'feed', 'the cat', 'I gave Pepper some food.'],
  ['sister', 'finish', 'the book today', 'My sister can keep it for two weeks.'], ['dad', 'drive', 'to work', 'Dad works at home.'],
  ['mom', 'wait', 'for us', 'We know the way home.'], ['driver', 'stop', 'at the light', 'The light is green.'],
  ['leo', 'hurry', '', 'Leo is early today.'], ['mia', 'sing', 'in the show', 'Mia can dance or read a poem.'],
  ['ana', 'wear', 'her boots', 'The ground is dry.'], ['sam', 'get', 'up at six', 'Sam’s school starts at ten.']
]);
const DONT_Q = items([
  ['you', 'wear', 'a tie', 'Ties are optional.', false], ['leo', 'work', 'on Sunday', 'Sunday is a free day.', false],
  ['we', 'bring', 'a notebook', 'The teacher has extra notebooks.', false], ['ana', 'wear', 'a coat', 'It is a hot day.', false],
  ['they', 'pay', 'for the bus', 'The school bus is free.', false], ['sam', 'show', 'his card', 'The library rule says “Show your card.”', true],
  ['I', 'read', 'aloud', 'You can read in your head.', false], ['mia', 'share', 'her room', 'Mia has her own room.', false],
  ['you', 'cook', 'today', 'Grandma is cooking.', false], ['dad', 'get', 'up early', 'Dad is on holiday.', false],
  ['we', 'write', 'in pen', 'Pencils are fine.', false], ['they', 'wear', 'helmets', 'The bike club rule says “Helmets on!”', true],
  ['pepper', 'wear', 'a hat', 'Cats don’t need hats.', false], ['children', 'stand', 'up', 'There are seats for everyone.', false],
  ['mia', 'bring', 'a form', 'The teacher needs a form from everyone.', true], ['sister', 'go', 'to school', 'My sister is two.', false]
], 'yes');

// ===================== Can / Can’t =====================
for (const [set, form, right, wrong] of [[CAN, 'positive', 'can', 'can’t'], [CANT, 'negative', 'can’t', 'can']]) {
  const target = form === 'positive' ? 'affirmative' : 'negative';
  const why = right === 'can' ? 'Is it possible or OK? Yes → can.' : 'Is it possible or OK? No → can’t.';
  const make = (x) => `${x.clue} ${x.who.text} ___ ${x.verb.base}${tail(x)}`;
  set.slice(0, 12).forEach((x) => choose('can-gap', make(x), right, [wrong], why, make(x).replace('___', right), target));
  set.slice(12).forEach((x, i) => {
    const t = say(x, form);
    const word = right.replace('’', "'");
    const bad = [t.replace(`${word} ${x.verb.base}`, `${word} ${x.verb.s}`), t.replace(`${word} ${x.verb.base}`, `${word} to ${x.verb.base}`), right === 'can' ? t.replace(' can ', ' cans ') : t.replace(" can't ", " don't can ")];
    choose('can-sentence', `${x.clue} Which sentence is right?`, t, [bad[i % 3], bad[(i + 1) % 3]], `${right} + ${x.verb.base}. The verb never changes.`, t, target);
  });
  (right === 'can' ? set.slice(12, 20) : set.slice(0, 8)).forEach((x) => jumble('can-order', say(x, form), `Start with ${x.who.text}. Then ${right}.`, target));
  set.filter((_, i) => i % 3 === 0).forEach((x, i) => {
    const t = say(x, form);
    const word = right.replace('’', "'");
    if (right === 'can' && i % 2) fix('can-fix', t, wordAt(t, 'can'), 'cans', 'can to', 'Can never changes: he can, she can, they can.', target);
    else fix('can-fix', t, wordAt(t, word) + 1, x.verb.s, ingForm(x.verb.base), `${right} + base verb.`, target);
  });
}
CAN_Q.slice(0, 10).forEach((x, i) => {
  const t = say(x, 'question');
  const who = t.split(' ').slice(1).join(' ');
  const bad = [`Do ${who.replace(` ${x.verb.base}`, ` can ${x.verb.base}`)}`, t.replace(` ${x.verb.base}`, ` ${x.verb.s}`), t.replace(` ${x.verb.base}`, ` to ${x.verb.base}`)];
  choose('can-sentence', `${x.clue} Which question is right?`, t, [bad[i % 3], bad[(i + 1) % 3]], 'Can + who + base verb?', t, 'question');
});
CAN_Q.slice(8).forEach((x) => jumble('can-order', say(x, 'question'), 'Start with Can.', 'question'));
CAN_Q.slice(0, 8).forEach((x) => { const t = say(x, 'question'); fix('can-fix', t, wordAt(t, x.verb.base), x.verb.s, ingForm(x.verb.base), 'Can + who + base verb?', 'question'); });
const people = (x) => !['bird', 'fish', 'penguin', 'pepper'].includes(x.who.id);
CAN.filter(people).slice(0, 12).forEach((x) => change('can-change', say(x, 'positive'), 'Make it negative (−).', say(x, 'negative'), 'can → can’t. The verb stays the same.', 'negative', 'negative'));
CAN.filter((x) => people(x) && !['I', 'you', 'we'].includes(x.who.id)).slice(0, 12).forEach((x) => change('can-change', say(x, 'positive'), 'Make a question (?).', say(x, 'question'), 'Can jumps to the front.', 'question', 'question'));
const reply = (x, form, yes) => buildSentence(x.who.id === 'we' ? { ...x.who, short: 'you' } : x.who, x.verb, form).answers[yes ? 'yes' : 'no'];
CAN_Q.forEach((x) => {
  const right = reply(x, 'question', x.yes);
  const other = reply(x, 'question', !x.yes);
  choose('can-short', `${say(x, 'question')} ${x.yes ? '✓' : '✗'}`, right, [other, reply(x, 'have-question', x.yes)], `${x.yes ? '✓ = yes' : '✗ = no'}. A Can question → a can answer.`, `${say(x, 'question')} ${right}`, 'question');
});
const CARDS = {
  'can-club': { title: 'The talent club', lines: [{ mark: 'yes', text: 'Mia: sing, dance' }, { mark: 'no', text: 'Mia: juggle' }, { mark: 'yes', text: 'Leo: juggle, do magic' }, { mark: 'no', text: 'Leo: sing' }] },
  'can-pool': { title: 'Pool rules', lines: [{ mark: 'yes', text: 'swim with a friend' }, { mark: 'yes', text: 'use the slide' }, { mark: 'no', text: 'run' }, { mark: 'no', text: 'eat in the water' }] },
  'can-animals': { title: 'Amazing animals', text: 'A dolphin can swim fast and jump high, but it can’t walk. A parrot can fly, and some parrots can say words. A kangaroo can jump very far, but it can’t walk backwards easily.' },
  'can-robot': { title: 'Robo, the class robot', text: 'Robo can clean the board and carry books. It can answer questions in three languages. Robo can’t climb stairs, and it can’t work in the rain.' },
  'have-morning': { title: 'Sam’s school morning', lines: [{ mark: 'time', text: 'get up', time: '7:00' }, { mark: 'time', text: 'feed the dog', time: '7:15' }, { mark: 'time', text: 'catch the bus', time: '8:00' }] },
  'have-chef': { title: 'Rules for the cooking club', text: 'Everyone has to wear an apron. We have to wash our hands first. The teacher has to turn on the oven. At the end, we have to clean the tables.' },
  'have-jobs': { title: 'Jobs at Ana’s home', text: 'Ana has to make her bed every day. Her brother has to walk the dog. Mom and Dad have to cook dinner. On Saturday, they all have to clean the house.' },
  'have-football': { title: 'The football team', text: 'The players have to come at four. They have to wear blue shirts. Leo is the goalkeeper, so he has to wear gloves. The coach has to bring the ball.' },
  'dont-party': { title: 'Mia’s party', text: 'Come to my party on Saturday! You don’t have to bring a present. You don’t have to wear a costume, but you can. You have to tell me your name by Thursday.' },
  'dont-holiday': { title: 'Leo’s holiday', text: 'Leo is on holiday. He doesn’t have to get up early, and he doesn’t have to wear a uniform. He has to feed the cat. His parents don’t have to work this week.' },
  'dont-camp': { title: 'Summer camp', lines: [{ mark: 'yes', text: 'You have to bring: a hat, a water bottle' }, { mark: 'no', text: 'You don’t have to bring: food, a tent' }] },
  'dont-art': { title: 'The art lesson', text: 'Today we are painting. You have to use a brush, but you don’t have to paint a person. You can choose. You don’t have to finish today. Sam doesn’t have to buy paint. The school has it.' }
};
decide('can-decide', 'can-club', [['Mia can sing.', true, 'Look at the ✓ next to Mia.'], ['Mia can juggle.', false, 'Mia can’t juggle.'], ['Leo can’t sing.', true, 'Look at the ✗ next to Leo.'], ['Leo can’t do magic.', false, 'Leo can do magic.']]);
decide('can-decide', 'can-pool', [['You can use the slide.', true, 'The slide is OK.'], ['You can run at the pool.', false, 'You can’t run.'], ['You can’t eat in the water.', true, 'Look at the last ✗.'], ['You can’t swim with a friend.', false, 'You can swim with a friend.']]);
decide('can-decide', 'can-animals', [['A dolphin can jump high.', true, 'It can swim fast and jump high.'], ['A dolphin can walk.', false, 'It can’t walk.'], ['A parrot can’t fly.', false, 'A parrot can fly.'], ['Some parrots can say words.', true, 'The text says so.']]);
decide('can-decide', 'can-robot', [['Robo can carry books.', true, 'It can clean the board and carry books.'], ['Robo can climb stairs.', false, 'Robo can’t climb stairs.'], ['Robo can’t answer questions.', false, 'It can answer in three languages.'], ['Robo can’t work in the rain.', true, 'Read the last sentence.']]);
dialogue('can-dialogue', [
  ['Leo', 'Can you play chess?', 'Ana', '___ I play with my dad.', ['Yes, I can.', 'Yes, I do.', 'No, I can’t.'], 'Can you …? → I can.', 'affirmative'],
  ['Mia', 'Can your brother drive?', 'Sam', '___ He is only nine!', ['No, he can’t.', 'Yes, he can.', 'No, he doesn’t.'], 'Nine is too young.', 'negative'],
  ['Sam', '___ go to the bathroom, please?', 'Ms. Rosa', 'Yes, you can.', ['Can I', 'Do I', 'I can'], 'Sam asks if it is OK.', 'question'],
  ['Ana', '___ close the door, please? It’s cold.', 'Leo', 'Sure!', ['Can you', 'Can I', 'You can'], 'Ana asks Leo to do it.', 'question'],
  ['Mom', 'It’s nine o’clock.', 'Mia', '___ watch one more cartoon, please?', ['Can I', 'Can you', 'I can'], 'Mia asks for herself.', 'question'],
  ['Leo', 'This box is very heavy.', 'Dad', 'I ___ carry it. I’m strong.', ['can', 'can’t', 'cans'], 'Dad is strong.', 'affirmative'],
  ['Ana', 'Why are you standing?', 'Sam', 'I ___ see the screen from my chair.', ['can’t', 'can', 'don’t can'], 'So he stands up.', 'negative'],
  ['Mia', 'Can Pepper open the door?', 'Leo', '___ Look! It jumps on the handle.', ['Yes, it can.', 'Yes, he does.', 'No, it can’t.'], 'Pepper does it!', 'affirmative'],
  ['Sam', 'Can we eat here?', 'Librarian', '___ This is a library.', ['No, you can’t.', 'Yes, you can.', 'No, you don’t.'], 'No food in the library.', 'negative'],
  ['Mia', '___ speak Spanish?', 'Ana', 'Yes, they can. They live in Spain.', ['Can your cousins', 'Can your cousin', 'Do your cousins can'], 'The answer has they.', 'question']
]);
const PASSAGES = {
  'can-circus': { title: 'The school show', text: 'The school show is tonight. Leo can walk on his hands. Mia can play the drums and Ana can dance. Sam can’t sing or dance, but he can draw. So he is making the posters.' },
  'can-parrot': { title: 'A clever parrot', text: 'Kiki is a green parrot. She can fly around the room and say ten words. She can’t read, but she can count to five! Kiki can’t go outside because the cat is there.' },
  'have-busy': { title: 'A busy Saturday', text: 'It is Saturday, but Ana is busy. She has to clean her room and wash her bike. Her parents have to go to the market. At five, they all have to be ready for Grandma’s party.' },
  'have-zoo': { title: 'A job at the zoo', text: 'Mr. Bell works at the zoo. He has to get up at five. First, he has to feed the elephants. They eat a lot! Then he has to clean the water. Visitors have to stay behind the fence.' },
  'dont-sunday': { title: 'A free Sunday', text: 'It is Sunday. Sam doesn’t have to get up early. He doesn’t have to wear his uniform. His parents don’t have to work. They have to do one thing: water the plants. Then they go to the beach!' },
  'dont-library': { title: 'The new library', text: 'The new library is great. You don’t have to pay, and you don’t have to be quiet in the game room. Children don’t have to bring a card. Mia has to return her book in two weeks.' }
};
reading('can-reading', 'can-circus', [
  ['What can Leo do?', ['Walk on his hands.', 'Play the drums.', 'Draw.'], 'Read the second sentence.'],
  ['Who can play the drums?', ['Mia.', 'Ana.', 'Sam.'], 'Find drums.'],
  ['Can Sam sing?', ['No, he can’t.', 'Yes, he can.'], 'Read about Sam.'],
  ['Why is Sam making the posters?', ['He can draw.', 'He can dance.', 'He can’t draw.'], 'Read the last two sentences.']]);
reading('can-reading', 'can-parrot', [
  ['How many words can Kiki say?', ['Ten.', 'Five.', 'Two.'], 'Read the second sentence.'],
  ['Can Kiki read?', ['No, she can’t.', 'Yes, she can.'], 'Read the third sentence.'],
  ['What can Kiki do with numbers?', ['Count to five.', 'Count to ten.', 'Write them.'], 'Find count.'],
  ['Why can’t Kiki go outside?', ['The cat is there.', 'She can’t fly.', 'It is raining.'], 'Read the last sentence.']]);

// ===================== Have to / Has to =====================
const pickHave = (x) => (isSingle(x) ? 'has to' : 'have to');
const pair = (a, b) => a.flatMap((x, i) => [x, b[i]]).filter(Boolean);
pair(HAVE.slice(0, 13), HAS.slice(0, 13)).forEach((x) => {
  const t = `${x.clue} ${x.who.text} ___ ${x.verb.base}${tail(x)}`;
  const right = pickHave(x);
  choose('have-gap', t, right, [right === 'has to' ? 'have to' : 'has to'], isSingle(x) ? 'he / she / it → has to' : 'I / you / we / they → have to', t.replace('___', right), 'affirmative');
});
pair(HAVE.slice(12), HAS.slice(12)).forEach((x, i) => {
  const t = say(x, 'have-positive');
  const right = pickHave(x);
  const bad = [t.replace(right, right === 'has to' ? 'have to' : 'has to'), t.replace(`${right} ${x.verb.base}`, `${right} ${x.verb.s}`), t.replace(right, right.slice(0, -3))];
  choose('have-sentence', `${x.clue} Which sentence is right?`, t, [bad[0], bad[1 + (i % 2)]], isSingle(x) ? 'he / she / it → has to + base verb' : 'I / you / we / they → have to + base verb', t, 'affirmative');
});
pair(HAVE.slice(0, 9), HAS.slice(14, 23)).forEach((x) => jumble('have-order', say(x, 'have-positive'), `Start with ${x.who.text}.`, 'affirmative'));
HAVE_Q.slice(10).forEach((x) => jumble('have-order', say(x, 'have-question'), `Start with ${isSingle(x) ? 'Does' : 'Do'}.`, 'question'));
HAVE_Q.slice(0, 12).forEach((x, i) => {
  const t = say(x, 'have-question');
  const bad = [isSingle(x) ? t.replace('Does', 'Do') : t.replace('Do ', 'Does '), t.replace('have to', 'has to'), t.replace(`have to ${x.verb.base}`, `have to ${x.verb.s}`)];
  choose('have-sentence', `${x.clue} Which question is right?`, t, [bad[i % 3], bad[(i + 1) % 3]], isSingle(x) ? 'Does + who + have to …?' : 'Do + who + have to …?', t, 'question');
});
// One person → another person: I have to … → Leo has to …
const NEXT = ['leo', 'mia', 'ana', 'sam', 'brother', 'sister'];
const swap = (x, id) => ({ ...x, who: PEOPLE[id], verb: { ...x.verb, rest: x.verb.rest.replace(/\b(my|our|their|your)\b/, '{poss}') } });
HAVE.filter((x) => ['I', 'we'].includes(x.who.id) && !/helmets|my mom/.test(x.verb.rest)).slice(0, 10).forEach((x, i) => {
  const y = swap(x, NEXT[i % 6]);
  change('have-change', say(x, 'have-positive'), `Now start with “${y.who.text}”.`, say(y, 'have-positive'), 'I / we have to → he / she has to', 'affirmative', 'person');
});
[...HAS.slice(0, 8), ...HAVE.filter((x) => ['they', 'children', 'miasam'].includes(x.who.id)).slice(0, 5)].forEach((x) => change('have-change', say(x, 'have-positive'), 'Make a question (?).', say(x, 'have-question'), isSingle(x) ? 'Does + who + have to …?' : 'Do + who + have to …?', 'question', 'question'));
pair(HAS.filter((_, i) => i % 2), HAVE.filter((_, i) => i % 2)).slice(0, 18).forEach((x, i) => {
  const t = say(x, 'have-positive');
  const helper = isSingle(x) ? 'has' : 'have';
  if (i % 3 === 2) fix('have-fix', t, wordAt(t, helper) + 2, x.verb.s, ingForm(x.verb.base), `${helper} to + base verb`, 'affirmative');
  else fix('have-fix', t, wordAt(t, helper), helper === 'has' ? 'have' : 'has', 'having', isSingle(x) ? 'he / she / it → has to' : 'I / you / we / they → have to', 'affirmative');
});
HAVE_Q.slice(0, 10).forEach((x, i) => {
  const t = say(x, 'have-question');
  if (i % 2 && isSingle(x)) fix('have-fix', t, wordAt(t, 'have'), 'has', 'having', 'After Does, use have to.', 'question');
  else fix('have-fix', t, 0, isSingle(x) ? 'Do' : 'Does', isSingle(x) ? 'Is' : 'Are', isSingle(x) ? 'he / she / it → Does' : 'I / you / we / they → Do', 'question');
});
const shortHave = (bank, set, withClue) => set.forEach((x) => {
  const right = reply(x, 'have-question', x.yes);
  choose(bank, `${withClue ? `${x.clue} ` : ''}${say(x, 'have-question')}${withClue ? '' : ` ${x.yes ? '✓' : '✗'}`}`, right, [reply(x, 'have-question', !x.yes), reply(x, 'question', x.yes)], 'Do …? → do / don’t · Does …? → does / doesn’t', `${say(x, 'have-question')} ${right}`, 'question');
});
shortHave('have-short', HAVE_Q, false);
decide('have-decide', 'have-morning', [['Sam has to get up at seven.', true, 'Get up: 7:00.'], ['Sam has to catch the bus at seven.', false, 'He has to catch the bus at eight.'], ['Sam has to feed the dog before the bus.', true, 'The dog is at 7:15 and the bus is at 8:00.'], ['Sam has to feed the cat.', false, 'He has to feed the dog.']]);
decide('have-decide', 'have-chef', [['Everyone has to wear an apron.', true, 'Read the first sentence.'], ['The children have to turn on the oven.', false, 'The teacher has to turn it on.'], ['We have to wash our hands first.', true, 'Read the second sentence.'], ['The teacher has to clean all the tables.', false, 'We have to clean the tables.']]);
decide('have-decide', 'have-jobs', [['Ana has to make her bed.', true, 'She has to make it every day.'], ['Ana has to walk the dog.', false, 'Her brother has to walk the dog.'], ['Mom and Dad have to cook dinner.', true, 'Read the third sentence.'], ['They have to clean the house on Sunday.', false, 'They clean it on Saturday.']]);
decide('have-decide', 'have-football', [['The players have to wear red shirts.', false, 'They have to wear blue shirts.'], ['Leo has to wear gloves.', true, 'He is the goalkeeper.'], ['The coach has to bring the ball.', true, 'Read the last sentence.'], ['The players have to come at five.', false, 'They have to come at four.']]);
dialogue('have-dialogue', [
  ['Mia', 'Let’s play!', 'Leo', 'Sorry, I ___ finish my homework.', ['have to', 'has to', 'having to'], 'I → have to', 'affirmative'],
  ['Ana', 'Where is Sam?', 'Mia', 'At home. He ___ clean his room.', ['has to', 'have to', 'is to'], 'he → has to', 'affirmative'],
  ['Leo', '___ to wear a helmet?', 'Coach', 'Yes, you do. It’s a rule.', ['Do I have', 'Does I have', 'Do I has'], 'I → Do', 'question'],
  ['Sam', '___ to go now?', 'Ana', 'Yes, she does. Her bus is here.', ['Does Mia have', 'Do Mia have', 'Does Mia has'], 'Mia = she → Does … have', 'question'],
  ['Dad', 'Why are you up so early?', 'Mia', 'I ___ catch the bus at seven.', ['have to', 'has to', 'have'], 'I → have to', 'affirmative'],
  ['Ms. Rosa', 'What’s the rule in the lab?', 'Leo', 'We ___ wear glasses.', ['have to', 'has to', 'haves to'], 'we → have to', 'affirmative'],
  ['Sam', 'Do we have to write our names?', 'Ms. Rosa', '___ Write them at the top.', ['Yes, you do.', 'Yes, you have.', 'Yes, you can.'], 'Do …? → do', 'affirmative'],
  ['Ana', 'Does your dad have to work today?', 'Leo', '___ His shop is open.', ['Yes, he does.', 'Yes, he has.', 'Yes, he can.'], 'Does …? → does', 'affirmative'],
  ['Mia', 'Is Pepper OK?', 'Sam', 'It’s sick. It ___ take medicine.', ['has to', 'have to', 'haves to'], 'it → has to', 'affirmative'],
  ['Leo', 'Can Mia and Ana come?', 'Mom', 'Not now. They ___ study.', ['have to', 'has to', 'having to'], 'they → have to', 'affirmative']
]);
reading('have-reading', 'have-busy', [
  ['What does Ana have to clean?', ['Her room.', 'The market.', 'The kitchen.'], 'Read the second sentence.'],
  ['What does she have to do with her bike?', ['Wash it.', 'Sell it.', 'Ride it to school.'], 'Find bike.'],
  ['Where do her parents have to go?', ['To the market.', 'To school.', 'To the gym.'], 'Read the third sentence.'],
  ['When do they all have to be ready?', ['At five.', 'At nine.', 'At two.'], 'Read the last sentence.']]);
reading('have-reading', 'have-zoo', [
  ['When does Mr. Bell have to get up?', ['At five.', 'At seven.', 'At nine.'], 'Read the second sentence.'],
  ['What does he have to do first?', ['Feed the elephants.', 'Clean the water.', 'Open the gate.'], 'Find First.'],
  ['What does he have to clean?', ['The water.', 'The fence.', 'His car.'], 'Find clean.'],
  ['Where do visitors have to stay?', ['Behind the fence.', 'In the water.', 'On the bus.'], 'Read the last sentence.']]);

// ===================== Don’t have to / Doesn’t have to =====================
const pickDont = (x) => (isSingle(x) ? "doesn't have to" : "don't have to");
const otherDont = (x) => (isSingle(x) ? "don't have to" : "doesn't have to");
pair(DONT.slice(0, 13), DOESNT.slice(0, 13)).forEach((x, i) => {
  const t = `${x.clue} ${x.who.text} ___ ${x.verb.base}${tail(x)}`;
  // Half ask about the person, half about the meaning (needed or not needed?).
  const wrong = Math.floor(i / 2) % 2 ? pickHave(x) : otherDont(x);
  choose('dont-gap', t, pickDont(x), [wrong], Math.floor(i / 2) % 2 ? 'Is it necessary? No, it isn’t.' : (isSingle(x) ? 'he / she / it → doesn’t have to' : 'I / you / we / they → don’t have to'), t.replace('___', pickDont(x)), 'negative');
});
pair(DONT.slice(12), DOESNT.slice(12)).forEach((x, i) => {
  const t = say(x, 'have-negative');
  const right = pickDont(x);
  const bad = [t.replace(right, otherDont(x)), t.replace('have to', 'has to'), t.replace(`have to ${x.verb.base}`, `have to ${x.verb.s}`)];
  choose('dont-sentence', `${x.clue} Which sentence is right?`, t, [bad[i % 3], bad[(i + 1) % 3]], isSingle(x) ? 'doesn’t have to + base verb' : 'don’t have to + base verb', t, 'negative');
});
pair(DONT.slice(0, 12), DOESNT.slice(12)).forEach((x) => jumble('dont-order', say(x, 'have-negative'), `Start with ${x.who.text}. Then ${isSingle(x) ? 'doesn’t' : 'don’t'}.`, 'negative'));
pair(DOESNT.slice(0, 7), DONT.slice(0, 7)).forEach((x) => change('dont-change', say(x, 'have-positive'), 'It is not necessary. Make it negative (−).', say(x, 'have-negative'), isSingle(x) ? 'has to → doesn’t have to' : 'have to → don’t have to', 'negative', 'negative'));
DONT.filter((x) => ['I', 'we'].includes(x.who.id) && !/helmets|pencils/.test(x.verb.rest)).slice(0, 8).forEach((x, i) => {
  const y = swap(x, NEXT[i % 6]);
  change('dont-change', say(x, 'have-negative'), `Now start with “${y.who.text}”.`, say(y, 'have-negative'), 'don’t have to → he / she doesn’t have to', 'negative', 'person');
});
pair(DOESNT.filter((_, i) => i % 2), DONT.filter((_, i) => i % 2)).forEach((x, i) => {
  const t = say(x, 'have-negative');
  const helper = isSingle(x) ? "doesn't" : "don't";
  const kind = i % 6;
  if (kind < 3) fix('dont-fix', t, wordAt(t, helper), isSingle(x) ? "don't" : "doesn't", isSingle(x) ? "isn't" : "aren't", isSingle(x) ? 'he / she / it → doesn’t' : 'I / you / we / they → don’t', 'negative');
  else if (kind < 5) fix('dont-fix', t, wordAt(t, 'have'), 'has', 'having', 'After don’t / doesn’t, use have to.', 'negative');
  else fix('dont-fix', t, wordAt(t, 'have') + 2, x.verb.s, ingForm(x.verb.base), 'have to + base verb', 'negative');
});
shortHave('dont-short', DONT_Q, true);
decide('dont-decide', 'dont-party', [['You don’t have to bring a present.', true, 'Read the second sentence.'], ['You have to wear a costume.', false, 'You don’t have to, but you can.'], ['You don’t have to tell Mia your name.', false, 'You have to tell her by Thursday.'], ['You can wear a costume if you want.', true, 'You don’t have to, but you can.']]);
decide('dont-decide', 'dont-holiday', [['Leo doesn’t have to get up early.', true, 'He is on holiday.'], ['Leo doesn’t have to feed the cat.', false, 'He has to feed the cat.'], ['His parents have to work this week.', false, 'They don’t have to work.'], ['Leo doesn’t have to wear a uniform.', true, 'Read the second sentence.']]);
decide('dont-decide', 'dont-camp', [['You don’t have to bring food.', true, 'Look at the ✗.'], ['You don’t have to bring a hat.', false, 'You have to bring a hat.'], ['You have to bring a tent.', false, 'You don’t have to bring a tent.'], ['You have to bring a water bottle.', true, 'Look at the ✓.']]);
decide('dont-decide', 'dont-art', [['You don’t have to paint a person.', true, 'You can choose.'], ['You have to finish today.', false, 'You don’t have to finish today.'], ['You don’t have to use a brush.', false, 'You have to use a brush.'], ['Sam doesn’t have to buy paint.', true, 'The school has paint.']]);
dialogue('dont-dialogue', [
  ['Leo', 'Do I have to wear a tie?', 'Mom', '___ A T-shirt is fine.', ['No, you don’t.', 'Yes, you do.', 'No, you can’t.'], 'A T-shirt is OK.', 'negative'],
  ['Mia', 'Does Sam have to come at eight?', 'Ana', '___ He can come at ten.', ['No, he doesn’t.', 'No, he don’t.', 'Yes, he does.'], 'Sam = he → doesn’t', 'negative'],
  ['Sam', 'I don’t have any money for the museum.', 'Ms. Rosa', 'It’s free! You ___ pay.', ['don’t have to', 'doesn’t have to', 'have to'], 'Free = no money.', 'negative'],
  ['Ana', 'Is your sister at school?', 'Leo', 'No, she’s two. She ___ go to school.', ['doesn’t have to', 'don’t have to', 'has to'], 'she → doesn’t', 'negative'],
  ['Dad', 'Can I help you with the bags?', 'Mia', 'Thanks, but you ___. They’re light.', ['don’t have to', 'doesn’t have to', 'have to'], 'It is not necessary.', 'negative'],
  ['Leo', 'The soup is too much for me.', 'Grandma', 'That’s OK. You ___ finish it.', ['don’t have to', 'has to', 'doesn’t have to'], 'It is OK to stop.', 'negative'],
  ['Mia', 'Why is Dad still in bed?', 'Mom', 'It’s a holiday. He ___ work.', ['doesn’t have to', 'don’t have to', 'has to'], 'A holiday = no work.', 'negative'],
  ['Sam', 'Do we have to read the whole book?', 'Ms. Rosa', '___ Just read page ten.', ['No, you don’t.', 'Yes, you do.', 'No, you haven’t.'], 'One page is enough.', 'negative'],
  ['Ana', 'My friends ___ wear a uniform.', 'Leo', 'Really? What do they wear?', ['don’t have to', 'doesn’t have to', 'has to'], 'My friends = they', 'negative'],
  ['Mia', 'Does Pepper have to take a bath?', 'Sam', '___ Cats clean themselves.', ['No, it doesn’t.', 'No, it don’t.', 'Yes, it does.'], 'Pepper = it', 'negative']
]);
reading('dont-reading', 'dont-sunday', [
  ['Does Sam have to get up early?', ['No, he doesn’t.', 'Yes, he does.'], 'Read the second sentence.'],
  ['What doesn’t Sam have to wear?', ['His uniform.', 'His shoes.', 'His hat.'], 'Find wear.'],
  ['Do his parents have to work?', ['No, they don’t.', 'Yes, they do.'], 'Find his parents.'],
  ['What do they have to do?', ['Water the plants.', 'Go to the shop.', 'Clean the car.'], 'Read about the one thing.']]);
reading('dont-reading', 'dont-library', [
  ['Do you have to pay?', ['No, you don’t.', 'Yes, you do.'], 'Read the second sentence.'],
  ['Where don’t you have to be quiet?', ['In the game room.', 'On the stairs.', 'In every room.'], 'Find quiet.'],
  ['Do children have to bring a card?', ['No, they don’t.', 'Yes, they do.'], 'Read the third sentence.'],
  ['What does Mia have to do?', ['Return her book.', 'Buy a card.', 'Pay for a game.'], 'Read the last sentence.']]);

// ===================== Mixed review =====================
const ban = { you: 'You', we: 'We' };
[
  ['The sign says “No food.”', 'we', 'eat here.', true], ['Lunch is free.', 'we', 'pay for it.', false],
  ['The light is red.', 'you', 'cross the road now.', true], ['There are pencils on every desk.', 'you', 'bring a pencil.', false],
  ['The sign says “No phones.”', 'you', 'use your phone here.', true], ['It is Sunday.', 'we', 'go to school today.', false],
  ['The ice is very thin.', 'we', 'walk on it.', true], ['A costume is optional.', 'you', 'wear one.', false],
  ['The museum sign says “Don’t touch.”', 'you', 'touch the paintings.', true], ['Dad is washing the dishes.', 'we', 'wash them.', false],
  ['The bus is moving.', 'you', 'stand up now.', true], ['We have lots of time.', 'we', 'hurry.', false],
  ['It is a test.', 'we', 'look at our books.', true], ['The game is easy.', 'you', 'read all the rules.', false],
  ['The pool is closed.', 'we', 'swim today.', true], ['You can write or draw your answer.', 'you', 'write it.', false]
].forEach(([clue, who, end, no]) => {
  const t = `${clue} ${ban[who]} ___ ${end}`;
  const right = no ? 'can’t' : 'don’t have to';
  choose('mixed-compare', t, right, [no ? 'don’t have to' : 'can’t'], no ? 'Is it OK to do it? No → can’t.' : 'Is it OK to do it? Yes, but it is not necessary.', t.replace('___', right), 'negative');
});

// ===================== the first 300 questions, sorted =====================
const POLITE = new Set([3, 4, 6, 11, 12, 15]);
const textOf = (q) => [q.prompt, q.text, q.explain, ...(q.answers || []), ...(q.words || [])].join(' ').replace(/’/g, "'");
const topicOf = (q) => (/(don't|doesn't|don't|doesn’t) (have|has) to/.test(textOf(q)) ? 'dont' : /(have|has|haves|having) to|Do(es)? .*have to/.test(textOf(q)) ? 'have' : 'can');
const KIND = { jumbled: 'order', change: 'change', fix: 'fix' };
const sorted = FIRST.map((q) => {
  if (q.bank) return q;
  const n = Number(q.id.slice(-3));
  if (q.type === 'mcq') {
    if (n > 36) return move(q, 'mixed-kind');
    if (n > 24) return move(q, 'can-uses');
    return move(q, `${topicOf(q)}-sentence`);
  }
  if (q.type === 'fill') {
    const right = q.answers[0];
    if (['and', 'but', 'or'].includes(right)) return move(q, 'mixed-join');
    const topic = /^(don|doesn)/.test(right) ? 'dont' : /have|has|Do/.test(right) ? 'have' : 'can';
    if (topic !== 'have') return move(q, `${topic}-fill`);
    return move(q, 'have-fill', { pool: q.pool.filter((w) => !/^(don|doesn|Can)/.test(w)) });
  }
  if (KIND[q.type]) return move(q, `${topicOf(q)}-${KIND[q.type]}`);
  if (q.type === 'decide') return move(q, 'mixed-decide');
  if (q.type === 'reading') return move(q, 'mixed-reading');
  if (POLITE.has(n)) return move(q, 'polite');
  return move(q, n === 9 ? 'dont-dialogue' : n === 8 || n > 9 && [10, 16].includes(n) ? 'have-dialogue' : 'can-dialogue');
});

const STORY_PASSAGES = more(MORE_CONTENT);
// Version 3: new sentences under the ids of the old ones, so an old saved answer never meets a new sentence.
for (const [bank, rows] of Object.entries(FILLS)) fills(bank, rows, 3);
for (const [bank, rows] of Object.entries(CLOZES)) clozes(bank, rows, CLOZE_HINTS[bank]);
export const QUESTIONS = [...sorted, ...list].map((q) => harder(pronounQuestion(q)));
export const ALL_CARDS = { ...FIRST_CARDS, ...curly(CARDS), ...FILL_CARDS };
export const ALL_PASSAGES = { ...FIRST_PASSAGES, ...curly(PASSAGES), ...STORY_PASSAGES };
export const GROUPS = [
  { id: 'can', title: 'Can / Can’t', description: 'What you are able to do, and what is OK or not OK.' },
  { id: 'have', title: 'Have to / Has to', description: 'Rules and jobs: it is necessary. I have to … · He has to …' },
  { id: 'dont', title: 'Don’t have to / Doesn’t have to', description: 'It is not necessary. You can choose.' },
  { id: 'mixed', title: 'Mixed review', description: 'All the rules together. Do this after the three topics.' },
  { id: 'words', title: 'Words and school life', description: 'Actions, places, people, clothes and kind words.' }
];
const common = (g, words) => [
  [g, `${g}-gap`, 'Choose the word', 'Choose the word.', words],
  [g, `${g}-sentence`, 'Which one is right?', 'Which sentence is right?', 'Only one sentence is right. Find it.'],
  [g, `${g}-fill`, 'Fill in', 'Fill in the gap.', 'Use the verb. Choose it or write it.', 'fill'],
  [g, `${g}-text`, 'Fill the story', 'Read. Fill in the gaps.', 'Stories, notes and emails with many gaps and one word box.', 'cloze', { unit: 'text' }],
  [g, `${g}-talk`, 'Finish the talk', 'Complete the conversation.', 'Questions, short answers and more. One word box for the whole talk.', 'cloze', { unit: 'talk' }],
  [g, `${g}-chart`, 'Read the card and write', 'Read the card. Complete the sentences.', 'Find the facts in the card. Then fill in the sentences.', 'cloze', { unit: 'card' }],
  [g, `${g}-halves`, 'Match the halves', 'Finish the sentences.', 'Which ending fits? Match the two halves.', 'cloze', { unit: 'set', typed: false }],
  [g, `${g}-who`, 'Who or what is it?', 'Read the clues. Who or what is it?', 'Riddles about people, animals, places and things.', 'cloze', { unit: 'set', typed: false }],
  [g, `${g}-order`, 'Make a sentence', 'Make a sentence.', 'Put the words in order.', 'jumbled'],
  [g, `${g}-change`, 'Change it', 'Change the sentence.', g === 'can' ? 'Make it negative. Make a question.' : g === 'have' ? 'Change the person. Make a question.' : 'Make it negative. Change the person.', 'change'],
  [g, `${g}-fix`, 'Fix the mistake', 'Find the mistake. Fix it.', 'One word is wrong. Find it and fix it.', 'fix'],
  [g, `${g}-short`, 'Short answers', 'Choose the short answer.', g === 'can' ? 'Yes, I can. · No, he can’t.' : 'Yes, he does. · No, they don’t.'],
  [g, `${g}-situation`, 'What is true?', 'Read. Think. Choose.', 'Short situations. Think first, then choose.', 'mcq'],
  [g, `${g}-same`, 'Same meaning', 'Which sentence means the same?', g === 'can' ? 'Sam knows how to skate. = Sam can skate.' : g === 'have' ? 'It is necessary. = We have to do it.' : 'It isn’t necessary. = You don’t have to do it.', 'mcq'],
  [g, `${g}-decide`, 'True or false?', 'Read. True or false?', 'Read the card. Is the sentence true or false?', 'decide'],
  [g, `${g}-dialogue`, 'Dialogues', 'Complete the dialogue.', 'What do they say?', 'dialogue'],
  [g, `${g}-reading`, 'Mini reading', 'Read. Answer.', 'Read a short text and answer four questions.', 'reading'],
  [g, `${g}-story`, 'Story time', 'Read the story. Answer.', 'Two long stories. Eight questions for each.', 'reading']
];
export const BANKS = makeBanks([
  ...common('can', 'can or can’t?'),
  ['can', 'can-uses', 'Ability, permission or request?', 'What does can mean here?', 'I can swim. · Can I go? · Can you help me?'],
  ...common('have', 'have to or has to?'),
  ...common('dont', 'don’t have to or doesn’t have to?'),
  ['mixed', 'mixed-compare', 'Can’t or don’t have to?', 'Choose the words.', 'Not allowed, or not necessary?'],
  ['mixed', 'mixed-fill', 'Which rule fits?', 'Fill in the gap.', 'can, can’t, have to or don’t have to? Read the reason first.', 'fill', { typed: false }],
  ['mixed', 'mixed-text', 'Fill the story', 'Read. Fill in the gaps.', 'Notes, emails and stories with all the rules together.', 'cloze', { unit: 'text' }],
  ['mixed', 'mixed-sort', 'One place, six rules', 'Use every card once.', 'At the cinema, on a plane, in an exam … What is OK there?', 'cloze', { unit: 'set', typed: false }],
  ['mixed', 'mixed-kind', 'What kind of rule?', 'Choose.', 'Required, optional or not allowed?'],
  ['mixed', 'mixed-sign', 'Signs and notes', 'Read the sign. What does it mean?', 'Can, can’t, have to or don’t have to? Read real signs.', 'mcq'],
  ['mixed', 'mixed-join', 'And, but, or', 'Fill in the gap.', 'Join two ideas.', 'fill'],
  ['mixed', 'mixed-decide', 'Look and decide', 'Look. Read. True or false?', 'Read a rule card. Is the sentence true or false?', 'decide'],
  ['mixed', 'mixed-reading', 'Mini reading', 'Read. Answer.', 'Six short texts about schools and trips.', 'reading'],
  ['mixed', 'mixed-story', 'Story time', 'Read the story. Answer.', 'Two long stories. Eight questions for each.', 'reading'],
  ['words', 'school-actions', 'Actions at school', 'Look and choose.', 'lend, clean up, take a quiz, check out …'],
  ['words', 'school-places', 'Places and people', 'Look and choose.', 'library, auditorium, janitor, cafeteria worker …'],
  ['words', 'clothes', 'Clothes and uniforms', 'Look and choose.', 'jeans, socks, sneakers, shirt, uniform …'],
  ['words', 'words-riddles', 'Riddles', 'Read the clue. What is it?', 'Which word is it? Read the clue.', 'mcq'],
  ['words', 'polite', 'Kind words', 'Complete the dialogue.', 'Offer help, say thank you and cheer up a friend.', 'dialogue'],
  ['words', 'school-talk', 'Longer talks', 'Read the talk. Choose the missing line.', 'Four lines. One is missing.', 'dialogue'],
  ['words', 'school-life', 'School life and field trips', 'Choose.', 'Trip rules, different schools, encouragement and goals.']
], QUESTIONS);

// ===================== examples, topic by topic =====================
export const EXAMPLE_GROUPS = [
  { ...GROUPS[0], form: 'positive', modes: ['positive', 'negative', 'question'] },
  { ...GROUPS[1], form: 'have-positive', modes: ['have-positive', 'have-question'] },
  { ...GROUPS[2], form: 'have-negative', modes: ['have-negative'] }
];
const bySubject = (rows) => rows.filter((x) => ['I', 'you', 'we', 'they', 'mia', 'sam', 'leo', 'ana'].includes(x.who.id));
const textExamples = (group, rows, count) => bySubject(rows).slice(0, count).map((x, i) => ({ id: `${group}-t${i + 1}`, group, subject: x.who.id, action: x.verb, note: x.clue }));
const pictureExamples = (group, rows) => rows.map(([who, verb], i) => {
  const { image } = SCENES.find((s) => s.verb.id === verb);
  return { id: `${group}-${i + 1}`, group, subject: who, verb, image };
});
export const EXAMPLES = curly([
  ...FIRST_EXAMPLES.map((x) => ({ ...x, group: 'can' })), ...textExamples('can', CAN, 16),
  ...pictureExamples('have', [['leo', 'uniform'], ['they', 'wait-line'], ['ana', 'raise-hand'], ['ana', 'quiz'], ['sam', 'throw-away'], ['ana', 'clean-up'], ['we', 'sit-down'], ['mia', 'check-out'], ['they', 'field-trip'], ['ana', 'wash-hands'], ['we', 'hall'], ['you', 'share'], ['I', 'plan']]),
  ...textExamples('have', pair(HAVE, HAS), 24),
  ...pictureExamples('dont', [['sam', 'uniform'], ['mia', 'auditorium'], ['we', 'boat-school'], ['ana', 'principal-office'], ['they', 'cafeteria'], ['sam', 'stand-up'], ['leo', 'run'], ['they', 'swim'], ['ana', 'encourage'], ['I', 'read'], ['mia', 'lend'], ['you', 'help-books']]),
  ...textExamples('dont', pair(DONT, DOESNT), 24),
  ...Object.entries(SAY).flatMap(([group, rows]) => rows.map((text, i) => ({ id: `${group}-s${i + 1}`, group, text })))
]);

// ===================== lessons, topic by topic =====================
const bold = (item, form, words) => {
  let t = say(item, form);
  for (const w of words) t = t.replace(new RegExp(`(^| )(${w})(?= )`), '$1**$2**');
  return t;
};
const told = (item, form, words) => ({ text: `${item.clue} ${bold(item, form, words)}` });
const asked = (item, form) => ({ q: say(item, form).replace(/^(Can|Does|Do)/, '**$1**'), a: reply(item, form, item.yes) });
const MORE = {
  ability: CAN.slice(5, 13).map((x) => told(x, 'positive', ['can'])),
  'can-not': CANT.slice(4, 12).map((x) => told(x, 'negative', ["can't"])),
  'ability-question': [1, 6, 7, 8, 11, 12, 15, 16].map((i) => asked(CAN_Q[i], 'question')),
  permission: [2, 3, 10, 13, 14, 18].map((i) => asked(CAN_Q[i], 'question')),
  requests: [['Can you open the door, please?', 'Of course.'], ['Can you say that again, please?', 'Sure.'], ['Can you wait for me?', 'OK!'], ['Can you turn on the light, please?', 'No problem.'], ['Can you hold my bag for a minute?', 'Yes, of course.'], ['Can you help me with this sum?', 'Sorry, I can’t. I’m busy.']].map(([q, a]) => ({ q, a })),
  'have-to': pair(HAVE.slice(0, 5), HAS.slice(0, 5)).map((x) => told(x, 'have-positive', ['have to', 'has to'])),
  'do-we-have-to': [0, 1, 3, 4, 6, 7, 9, 10].map((i) => asked(HAVE_Q[i], 'have-question'))
};
const LESSON_GROUP = {
  ability: 'can', 'can-not': 'can', 'ability-question': 'can', permission: 'can', requests: 'can',
  'have-to': 'have', 'do-we-have-to': 'have', optional: 'dont', 'cant-or-dont': 'mixed', 'trip-rules': 'mixed', connectors: 'mixed'
};
const first = (id) => FIRST_LEARN.find((l) => l.id === id);
const optional = {
  ...first('optional'),
  title: 'Don’t have to and doesn’t have to',
  rule: '**Don’t have to** = it is not necessary. You can choose. With **he / she / it**, say **doesn’t have to**.',
  examples: [
    ...first('optional').examples.slice(0, 2),
    ...pair(DONT.slice(0, 5), DOESNT.slice(0, 5)).map((x) => told(x, 'have-negative', ["don't have to", "doesn't have to"])),
    asked(DONT_Q[0], 'have-question'), asked(DONT_Q[1], 'have-question')
  ],
  practice: [
    first('optional').practice[0],
    { mode: 'try', prompt: 'It is Sunday. I ___ get up early.', image: 'read', options: ['don’t have to', 'doesn’t have to'], answer: 'a', explain: 'I / you / we / they → don’t have to.' }
  ],
  teacherNote: 'Teach the meaning first: it is fine to do it, and fine not to do it. Leave the contrast with can’t for the lesson “Can’t or don’t have to?”.'
};
optional.practice[0] = { ...optional.practice[0], options: ['doesn’t have to', 'don’t have to'], explain: 'Sam = he. Use doesn’t have to.' };
const compare = {
  id: 'cant-or-dont', title: 'Can’t or don’t have to?',
  rule: '**Can’t** = no, it is not allowed. **Don’t have to** = it is not necessary, but you can.', image: 'casual-clothes',
  examples: [
    { text: 'The rule says walk. You **can’t** run in the hall.', image: 'hall' },
    { text: 'A uniform is optional. You **don’t have to** wear one.', image: 'casual-clothes' },
    { text: 'The sign says “No food.” We **can’t** eat here.' }, { text: 'Lunch is free. We **don’t have to** pay.' },
    { text: 'The light is red. You **can’t** cross the road.' }, { text: 'We have lots of time. You **don’t have to** hurry.' },
    { text: 'It is a test. We **can’t** look at our books.' }, { text: 'It is Sunday. We **don’t have to** go to school.' }
  ],
  practice: [
    { mode: 'together', prompt: 'The rule says “No running here.” We ___ run here.', image: 'hall', options: ['don’t have to', 'can’t'], answer: 'b', explain: 'Can’t means it is not allowed.' },
    { mode: 'try', prompt: 'You can sing or read a poem in the show. You ___ sing.', image: 'auditorium', options: ['don’t have to', 'can’t'], answer: 'a', explain: 'You can choose, so it is not necessary.' }
  ],
  teacherNote: 'Teach this only after both topics are safe. After each example ask “Can I do it if I want?” Yes → don’t have to. No → can’t.'
};
const notesOf = (id) => {
  if (!NOTES[id]) throw new Error(`No notebook notes: ${id}`);
  const { say: group, ...notes } = NOTES[id];
  return { notes: curly({ ...notes, ...(group || LESSON_SAY[id] ? { more: group ? SAY[group] : LESSON_SAY[id] } : {}) }) };
};
const order = GROUPS.map((g) => g.id);
export const LEARN = [...FIRST_LEARN.map((l) => (l.id === 'optional' ? optional : l)), compare]
  .map((l) => ({ ...l, group: LESSON_GROUP[l.id] || 'words', examples: [...l.examples, ...curly(MORE[l.id] || [])].map((ex) => (ex.text ? { ...ex, text: withPronoun(ex.text) } : ex)).map(curly), ...notesOf(l.id) }))
  .sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || (a.group === 'mixed' ? (b.id === 'cant-or-dont') - (a.id === 'cant-or-dont') : 0));
