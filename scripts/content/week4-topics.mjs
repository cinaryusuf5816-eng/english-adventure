// Week 4 practice, examples and lessons by topic: should / shouldn’t · How often …? · health words.
// The first 302 questions (week4-questions.mjs) keep their ids and move to the topic they practise.
import { buildSentence, askOften } from '../../site/js/core/should.js';
import { QUESTIONS as FIRST, CARDS as FIRST_CARDS, PASSAGES as FIRST_PASSAGES } from './week4-questions.mjs';
import { LEARN as FIRST_LEARN, EXAMPLES as FIRST_EXAMPLES } from './week4-week.mjs';
import { VERBS } from './week4-data.mjs';
import { items, createSet, makeBanks, move, inside, isSingle, ingForm, curly, harder, withPronoun, pronounQuestion } from './topic-kit.mjs';
import * as MORE_CONTENT from './week4-more.mjs';
import { CLOZES, CLOZE_HINTS, FILL_CARDS } from './week4-fill.mjs';

const say = (item, form) => inside(buildSentence(item.who, item.verb, form).text, item.who);
const { list, choose, jumble, fill, change, fix, decide, dialogue, reading, more, clozes } = createSet('w4');
const { SAY, NOTES, LESSON_SAY } = MORE_CONTENT;
const rest = (item) => item.verb.rest.replace('{poss}', item.who.poss);
const tail = (item) => `${rest(item) ? ` ${rest(item)}` : ''}.`;
const wordAt = (text, word) => text.replace(/[.?]$/, '').split(' ').indexOf(word);
const pair = (a, b) => a.flatMap((x, i) => [x, b[i]]).filter(Boolean);

// ===================== sentences =====================
const mark = (rows, key) => items(rows).map((x) => ({ ...x, verb: { ...x.verb, [key]: true } }));
const GOOD = mark([
  ['I', 'drink', 'some water', 'I am thirsty.'], ['leo', 'go', 'to the dentist', 'Leo’s tooth hurts.'],
  ['mia', 'stay', 'in bed', 'Mia has a fever.'], ['we', 'wash', 'our hands', 'We are going to eat lunch.'],
  ['ana', 'take', 'some medicine', 'Ana has a bad cough.'], ['sam', 'put', 'on a bandage', 'There is a cut on Sam’s finger.'],
  ['you', 'use', 'a tissue', 'You are sneezing.'], ['they', 'wear', 'warm clothes', 'It is very cold outside.'],
  ['brother', 'go', 'to bed early', 'My brother is always tired.'], ['sister', 'eat', 'more fruit', 'My sister only eats candy.'],
  ['dad', 'see', 'a doctor', 'Dad’s back hurts a lot.'], ['you', 'cover', 'your mouth', 'You are coughing.'],
  ['children', 'wear', 'hats', 'The sun is very hot.'], ['I', 'brush', 'my teeth', 'It is bedtime.'],
  ['leo', 'rest', 'for an hour', 'Leo feels sick.'], ['mia', 'tell', 'the teacher', 'Mia feels sick in class.'],
  ['we', 'open', 'the window', 'The air in this room is bad.'], ['friends', 'play', 'outside', 'My friends sit on the sofa all day.'],
  ['ana', 'drink', 'warm tea', 'Ana’s throat hurts.'], ['sam', 'take', 'a shower', 'Sam is very dirty after football.'],
  ['mom', 'rest', 'on the sofa', 'Mom has a headache.'], ['you', 'eat', 'breakfast', 'You are always hungry at school.'],
  ['grandpa', 'walk', 'every day', 'The doctor says walking is good for Grandpa.'], ['nurse', 'clean', 'the cut', 'There is mud in the cut on my knee.']
], 'good');
const BAD = mark([
  ['leo', 'eat', 'more candy', 'Leo’s tooth hurts.'], ['ana', 'go', 'to school today', 'Ana has a fever.'],
  ['we', 'eat', 'with dirty hands', 'Our hands are full of mud.'], ['you', 'sneeze', 'on people', 'Sneezing sends germs everywhere.'],
  ['sam', 'run', 'today', 'Sam’s leg hurts.'], ['mia', 'shout', '', 'Mia has a sore throat.'],
  ['they', 'share', 'a bottle', 'One of them has a cold.'], ['I', 'watch', 'TV all night', 'I have school in the morning.'],
  ['brother', 'drink', 'cola at night', 'My brother can’t sleep.'], ['sister', 'touch', 'the pan', 'The pan is very hot!'],
  ['children', 'play', 'in the road', 'There are lots of cars.'], ['dad', 'lift', 'heavy boxes', 'Dad’s back hurts.'],
  ['you', 'bite', 'your nails', 'There are germs under your nails.'], ['we', 'leave', 'the tap open', 'Clean water is important.'],
  ['friends', 'eat', 'chips every day', 'Too many chips are bad for you.'], ['ana', 'listen', 'to loud music', 'Ana has an earache.'],
  ['sam', 'sit', 'in the hot sun', 'Sam feels hot and his head hurts.'], ['mia', 'swim', 'today', 'Mia has a bad cold.'],
  ['you', 'take', 'my medicine', 'This medicine is for me, not for you.'], ['I', 'skip', 'breakfast', 'I need energy for school.'],
  ['leo', 'wear', 'wet socks', 'Leo’s feet are cold.'], ['they', 'drink', 'river water', 'The river is dirty.'],
  ['grandpa', 'go', 'out without a coat', 'It is snowing.'], ['baby', 'play', 'with small toys', 'The baby puts everything in her mouth.']
], 'bad');
const SHOULD_Q = items([
  ['I', 'see', 'a doctor', 'My ear hurts a lot.', true], ['leo', 'eat', 'candy now', 'Leo has a toothache.', false],
  ['we', 'wash', 'the apples', 'The apples are dirty.', true], ['ana', 'go', 'to school', 'Ana has a fever.', false],
  ['I', 'use', 'a tissue', 'My nose is running.', true], ['they', 'share', 'a cup', 'They have colds.', false],
  ['sam', 'rest', '', 'Sam is very tired.', true], ['mia', 'play', 'football', 'Mia’s knee hurts.', false],
  ['we', 'swim', 'in this river', 'The water is dirty.', false], ['dad', 'drink', 'more water', 'It is hot, and Dad is thirsty.', true],
  ['I', 'wear', 'a coat', 'It is snowing.', true], ['brother', 'stay', 'up late', 'My brother has school tomorrow.', false],
  ['children', 'cover', 'their mouths', 'The children are coughing.', true], ['ana', 'take', 'her temperature', 'Ana feels very hot.', true],
  ['leo', 'run', 'today', 'Leo’s foot hurts.', false], ['we', 'throw', 'the tissue away', 'It is a used tissue.', true],
  ['sister', 'touch', 'the oven', 'The oven is hot.', false], ['I', 'say', 'sorry', 'I broke my friend’s pencil.', true],
  ['sam', 'open', 'the window', 'The room is very hot.', true], ['they', 'eat', 'with dirty hands', 'They were in the garden.', false]
], 'yes').map((x) => ({ ...x, verb: { ...x.verb, [x.yes ? 'good' : 'bad']: true } }));

const often = (rows) => items(rows, 'adverb').map((x) => ({ ...x, verb: { ...x.verb, often: x.adverb } }));
const OFTEN = often([
  ['mia', 'brush', '{poss} teeth', 'Every night, seven nights a week!', 'always'], ['sam', 'walk', 'to school', 'Four days by foot, one day by bus.', 'usually'],
  ['ana', 'use', 'hand gel', 'Some days yes, some days no.', 'sometimes'], ['leo', 'bite', '{poss} nails', 'Not one time!', 'never'],
  ['I', 'wash', '{poss} hands', 'Before every meal!', 'always'], ['we', 'have', 'dinner at seven', 'Most days, but not on Sunday.', 'usually'],
  ['they', 'ride', 'bikes to school', 'Two or three days a month.', 'sometimes'], ['we', 'eat', 'with dirty hands', 'Zero times!', 'never'],
  ['dad', 'make', 'breakfast', 'Monday to Sunday, every day!', 'always'], ['mia', 'read', 'in bed', 'Six nights a week.', 'usually'],
  ['sam', 'play', 'chess', 'Some weekends, not all.', 'sometimes'], ['pepper', 'drink', 'cola', 'Pepper is a cat! Zero times.', 'never'],
  ['leo', 'wear', 'a helmet', 'Every time he rides his bike.', 'always'], ['sister', 'comb', '{poss} hair', 'Most mornings.', 'usually'],
  ['mom', 'cook', 'fish', 'One or two times a month.', 'sometimes'], ['they', 'share', 'toothbrushes', 'Not one time!', 'never'],
  ['ana', 'make', '{poss} bed', 'Every morning!', 'always'], ['friends', 'play', 'in the park', 'Most afternoons.', 'usually'],
  ['I', 'help', 'in the kitchen', 'Some evenings, not all.', 'sometimes'], ['brother', 'go', 'to bed late', 'Not one night!', 'never'],
  ['we', 'say', 'thank you', 'Every time!', 'always'], ['leo', 'take', 'a shower', 'Five or six evenings a week.', 'usually'],
  ['grandpa', 'watch', 'TV', 'Some nights yes, some nights no.', 'sometimes'], ['sam', 'throw', 'paper on the floor', 'Zero times!', 'never']
]);
const ADVERBS = ['always', 'usually', 'sometimes', 'never'];
const ask = (item) => inside(askOften(item.who, item.verb).text, item.who);
const tell = (item) => askOften(item.who, item.verb).answer;
const verbOf = (item) => (isSingle(item) ? item.verb.s : item.verb.base);

// ===================== Should / Shouldn’t =====================
for (const [set, form, right, wrong] of [[GOOD, 'positive', 'should', 'shouldn’t'], [BAD, 'negative', 'shouldn’t', 'should']]) {
  const target = form === 'positive' ? 'affirmative' : 'negative';
  const why = right === 'should' ? 'A good idea → should.' : 'A bad idea → shouldn’t.';
  const word = right.replace('’', "'");
  set.slice(0, 14).forEach((x) => { const t = `${x.clue} ${x.who.text} ___ ${x.verb.base}${tail(x)}`; choose('should-gap', t, right, [wrong], why, t.replace('___', right), target); });
  set.slice(12).forEach((x, i) => {
    const t = say(x, form);
    const bad = [t.replace(`${word} ${x.verb.base}`, `${word} ${x.verb.s}`), t.replace(`${word} ${x.verb.base}`, `${word} to ${x.verb.base}`), right === 'should' ? t.replace(' should ', ' shoulds ') : t.replace(" shouldn't ", " don't should ")];
    choose('should-sentence', `${x.clue} Which sentence is right?`, t, [bad[i % 3], bad[(i + 1) % 3]], `${right} + ${x.verb.base}. No -s!`, t, target);
  });
  set.slice(6, 18).forEach((x) => fill('should-fill', `${x.clue} ${x.who.text} ___${tail(x)}`, `${right} ${x.verb.base}`, [`${right} ${x.verb.base}`, `${right} ${x.verb.s}`, `${right} to ${x.verb.base}`], `${why} Then the base verb.`, target, x.verb.base));
  (right === 'should' ? set.slice(12, 20) : set.slice(0, 8)).forEach((x) => jumble('should-order', say(x, form), `Start with ${x.who.text}. Then ${right}.`, target));
  set.filter((_, i) => i % 3 === 0).forEach((x, i) => {
    const t = say(x, form);
    if (right === 'should' && i % 2) fix('should-fix', t, wordAt(t, 'should'), 'shoulds', 'should to', 'Should never changes: he should, she should.', target);
    else fix('should-fix', t, wordAt(t, word) + 1, x.verb.s, ingForm(x.verb.base), `${right} + base verb.`, target);
  });
  set.slice(12, 22).forEach((x) => change('should-change', `${x.who.text} ${verbOf(x)}${tail(x)}`, right === 'should' ? 'A good idea! Give advice with should.' : 'A bad idea! Give advice with shouldn’t.', say(x, form), `${right} + ${x.verb.base} (no -s)`, target, right === 'should' ? 'advice' : 'negative'));
}
SHOULD_Q.slice(0, 10).forEach((x, i) => {
  const t = say(x, 'question');
  const who = t.slice(7);
  const bad = [`${isSingle(x) ? 'Does' : 'Do'} ${who.replace(` ${x.verb.base}`, ` should ${x.verb.base}`)}`, t.replace(` ${x.verb.base}`, ` ${x.verb.s}`), t.replace(` ${x.verb.base}`, ` to ${x.verb.base}`)];
  choose('should-sentence', `${x.clue} Which question is right?`, t, [bad[i % 3], bad[(i + 1) % 3]], 'Should + who + base verb?', t, 'question');
});
SHOULD_Q.slice(8).forEach((x) => jumble('should-order', say(x, 'question'), 'Start with Should.', 'question'));
SHOULD_Q.slice(0, 8).forEach((x) => { const t = say(x, 'question'); fix('should-fix', t, wordAt(t, x.verb.base), x.verb.s, ingForm(x.verb.base), 'Should + who + base verb?', 'question'); });
[...GOOD.slice(1, 6), ...GOOD.slice(8, 11)].filter((x) => x.who.id !== 'we').forEach((x) => change('should-change', say(x, 'positive'), 'Ask for advice (?).', say(x, 'question'), 'Should jumps to the front.', 'question', 'question'));
SHOULD_Q.forEach((x) => {
  const who = x.who.id === 'I' ? 'you' : x.who.short;
  const yes = `Yes, ${who} should.`;
  const no = `No, ${who} shouldn’t.`;
  const [right, other] = x.yes ? [yes, no] : [no, yes];
  const helper = isSingle(x) ? 'does' : 'do';
  choose('should-short', `${x.clue} ${say(x, 'question')}`, right, [other, x.yes ? `Yes, ${who} ${helper}.` : `No, ${who} ${helper}n’t.`], 'Is it a good idea? Should …? → should / shouldn’t', `${say(x, 'question')} ${right}`, 'question');
});
const CARDS = {
  'should-cold': { title: 'Sam has a cold', lines: [{ mark: 'yes', text: 'stay warm' }, { mark: 'yes', text: 'drink warm soup' }, { mark: 'no', text: 'go swimming' }, { mark: 'no', text: 'share his cup' }] },
  'should-sleep': { title: 'How to sleep well', text: 'You should go to bed at nine. You should read a quiet book. You shouldn’t drink cola in the evening. You shouldn’t take your tablet to bed.' },
  'should-sun': { title: 'A hot day', text: 'It is very hot today. Children should wear a hat and drink water. They should play under the trees. They shouldn’t sit in the sun at noon. Dogs should stay at home.' },
  'should-teeth': { title: 'The dentist’s advice', lines: [{ mark: 'yes', text: 'brush your teeth twice a day' }, { mark: 'yes', text: 'eat apples and carrots' }, { mark: 'no', text: 'eat candy before bed' }, { mark: 'no', text: 'open bottles with your teeth' }] },
  'often-ana': { title: 'Ana’s week', lines: [{ mark: 'yes', text: 'make her bed: 7 days' }, { mark: 'yes', text: 'walk to school: 4 of 5 days' }, { mark: 'yes', text: 'play chess: 2 days' }, { mark: 'no', text: 'drink cola: 0 days' }] },
  'often-family': { title: 'Leo’s family', text: 'Dad always makes breakfast. Mom usually drives to work, but she sometimes takes the bus. Leo never gets up late on school days. His sister sometimes helps in the garden.' },
  'often-class': { title: 'Our class', text: 'We always wash our hands before lunch. We usually eat in the garden. We sometimes have pizza. We never throw paper on the floor. Ms. Rosa always says “Good job!”' },
  'often-pepper': { title: 'Pepper the cat', text: 'Pepper sleeps on the sofa every day. It usually wakes up at six. It sometimes sits on Mia’s homework! Pepper never takes a bath, and it never eats carrots.' }
};
decide('should-decide', 'should-cold', [['Sam should stay warm.', true, 'Look at the first ✓.'], ['Sam should go swimming.', false, 'He shouldn’t go swimming.'], ['Sam shouldn’t share his cup.', true, 'Look at the last ✗.'], ['Sam shouldn’t drink warm soup.', false, 'He should drink warm soup.']]);
decide('should-decide', 'should-sleep', [['You should go to bed at nine.', true, 'Read the first sentence.'], ['You should drink cola in the evening.', false, 'You shouldn’t drink cola.'], ['You shouldn’t take your tablet to bed.', true, 'Read the last sentence.'], ['You shouldn’t read a book.', false, 'You should read a quiet book.']]);
decide('should-decide', 'should-sun', [['Children should wear a hat.', true, 'Read the second sentence.'], ['Children should sit in the sun at noon.', false, 'They shouldn’t sit in the sun.'], ['Dogs should stay at home.', true, 'Read the last sentence.'], ['Children shouldn’t drink water.', false, 'They should drink water.']]);
decide('should-decide', 'should-teeth', [['You should brush your teeth twice a day.', true, 'Look at the first ✓.'], ['You should eat candy before bed.', false, 'You shouldn’t eat candy before bed.'], ['You shouldn’t eat carrots.', false, 'You should eat apples and carrots.'], ['You shouldn’t open bottles with your teeth.', true, 'Look at the last ✗.']]);
dialogue('should-dialogue', [
  ['Leo', 'My tooth hurts.', 'Mom', 'You ___ go to the dentist.', ['should', 'shouldn’t', 'shoulds'], 'A good idea!', 'affirmative'],
  ['Mia', 'I’m so tired today.', 'Dad', 'You ___ go to bed late.', ['shouldn’t', 'should', 'don’t should'], 'Late = a bad idea.', 'negative'],
  ['Ana', '___ I wear my boots?', 'Mom', 'Yes, you should. It’s raining.', ['Should', 'Do', 'Am'], 'The answer has should.', 'question'],
  ['Sam', 'Should I drink this water?', 'Leo', '___ It’s dirty!', ['No, you shouldn’t.', 'Yes, you should.', 'No, you don’t.'], 'Dirty water is bad for you.', 'negative'],
  ['Leo', 'Mia has a fever. What ___ she do?', 'Nurse', 'She should rest.', ['should', 'does', 'is'], 'The answer has should.', 'question'],
  ['Ana', 'There is a test tomorrow.', 'Sam', 'Then we ___ study today.', ['should', 'shouldn’t', 'should to'], 'A good idea before a test.', 'affirmative'],
  ['Mia', 'Look, a baby bird! Can I touch it?', 'Grandpa', 'No, you ___ touch it. It’s scared.', ['shouldn’t', 'should', 'shouldn’t to'], 'It is scared.', 'negative'],
  ['Sam', 'Should Leo play today?', 'Coach', '___ His foot is fine now.', ['Yes, he should.', 'No, he shouldn’t.', 'Yes, he does.'], 'His foot is fine.', 'affirmative'],
  ['Ana', 'I broke Mia’s pencil.', 'Dad', 'You should ___ sorry.', ['say', 'says', 'saying'], 'should + base verb', 'affirmative'],
  ['Leo', 'It’s very cold.', 'Mom', 'We should ___ a coat.', ['wear', 'wears', 'to wear'], 'should + base verb', 'affirmative']
]);
const PASSAGES = {
  'should-tired': { title: 'Tired Leo', text: 'Leo is always tired. He plays games at night and he skips breakfast. “You should go to bed at nine,” says the nurse. “You should eat eggs and fruit. And you shouldn’t play games in bed!”' },
  'should-picnic': { title: 'The class picnic', text: 'Our class is going on a picnic. Ms. Rosa says, “You should bring a hat and some water. You shouldn’t bring glass bottles. We should clean the park after lunch. And you shouldn’t feed the ducks bread!”' },
  'often-morning': { title: 'Mia’s mornings', text: 'Mia always gets up at seven. She usually has eggs for breakfast, but she sometimes has cereal. She always brushes her teeth. She usually walks to school with Sam. They are never late!' },
  'often-grandpa': { title: 'Healthy Grandpa', text: 'Grandpa is eighty and very healthy. He walks in the park every day. He usually eats fish and salad. He sometimes swims with his friends. He never eats fast food, and he always sleeps well.' }
};
reading('should-reading', 'should-tired', [
  ['What is the matter with Leo?', ['He is always tired.', 'He has a toothache.', 'He is hungry at night.'], 'Read the first sentence.'],
  ['When should Leo go to bed?', ['At nine.', 'At eleven.', 'At seven.'], 'Read what the nurse says.'],
  ['What should he eat?', ['Eggs and fruit.', 'Candy.', 'Only soup.'], 'Find eat.'],
  ['Should Leo play games in bed?', ['No, he shouldn’t.', 'Yes, he should.'], 'Read the last sentence.']]);
reading('should-reading', 'should-picnic', [
  ['What should the children bring?', ['A hat and some water.', 'Glass bottles.', 'Bread.'], 'Read the second sentence.'],
  ['What shouldn’t they bring?', ['Glass bottles.', 'Hats.', 'Water.'], 'Find shouldn’t bring.'],
  ['What should they do after lunch?', ['Clean the park.', 'Go home.', 'Feed the ducks.'], 'Find after lunch.'],
  ['Should they give bread to the ducks?', ['No, they shouldn’t.', 'Yes, they should.'], 'Read the last sentence.']]);

// ===================== How often …? =====================
OFTEN.forEach((x, i) => {
  const t = `${x.clue} ${x.who.text} ___ ${verbOf(x)}${tail(x)}`;
  const at = ADVERBS.indexOf(x.adverb);
  choose('often-gap', t, x.adverb, [ADVERBS[(at + 1 + (i % 2)) % 4], ADVERBS[(at + 3) % 4]], 'always 100% · usually 80% · sometimes 50% · never 0%', t.replace('___', x.adverb), 'affirmative');
});
OFTEN.slice(0, 16).forEach((x, i) => {
  const t = tell(x);
  const v = verbOf(x);
  const bad = [t.replace(`${x.adverb} ${v}`, `${v} ${x.adverb}`), t.replace(` ${v}`, ` ${isSingle(x) ? x.verb.base : x.verb.s}`)];
  choose('often-sentence', 'Which sentence is right?', t, bad, `${x.adverb} goes before the verb. ${isSingle(x) ? 'he / she / it → verb + s' : 'I / you / we / they → no -s'}`, t, 'affirmative');
});
OFTEN.slice(8).forEach((x, i) => {
  const t = ask(x);
  const helper = isSingle(x) ? 'does' : 'do';
  const bad = [t.replace(` ${helper} `, helper === 'does' ? ' do ' : ' does '), t.replace(` ${helper} `, ' '), t.replace(` ${x.verb.base}`, ` ${x.verb.s}`)];
  choose('often-sentence', 'Which question is right?', t, [bad[i % 3], bad[(i + 1) % 3]], isSingle(x) ? 'How often + does + who + base verb?' : 'How often + do + who + base verb?', t, 'question');
});
OFTEN.forEach((x) => {
  const t = `${x.who.text} ${x.adverb} ___${tail(x)}`;
  fill('often-verb', t, verbOf(x), [x.verb.base, x.verb.s, ingForm(x.verb.base)], isSingle(x) ? 'he / she / it → verb + s' : 'I / you / we / they → no -s', 'affirmative', x.verb.base);
});
OFTEN.forEach((x) => { const right = isSingle(x) ? 'does' : 'do'; fill('often-do', ask(x).replace(/^How often \w+/, 'How often ___'), right, ['do', 'does'], isSingle(x) ? 'he / she / it → does' : 'I / you / we / they → do', 'question'); });
OFTEN.slice(0, 14).forEach((x) => jumble('often-order', tell(x), `${x.adverb} goes before the verb.`, 'affirmative'));
OFTEN.slice(10).forEach((x) => jumble('often-order', ask(x), 'Start with How often.', 'question'));
OFTEN.slice(4, 20).forEach((x) => change('often-change', `${x.who.text} ${verbOf(x)}${tail(x)}`, `Add “${x.adverb}”.`, tell(x), `Put ${x.adverb} before the verb.`, 'affirmative', 'adverb'));
OFTEN.slice(0, 12).filter((x) => x.who.id !== 'I').forEach((x) => change('often-change', `${x.who.text} ${verbOf(x)}${tail(x)}`, 'Ask with How often.', ask(x), isSingle(x) ? 'How often + does + who + base verb?' : 'How often + do + who + base verb?', 'question', 'question'));
OFTEN.slice(0, 14).forEach((x) => { const t = tell(x); fix('often-fix', t, wordAt(t, x.adverb) + 1, isSingle(x) ? x.verb.base : x.verb.s, ingForm(x.verb.base), isSingle(x) ? 'he / she / it → verb + s' : 'I / you / we / they → no -s', 'affirmative'); });
OFTEN.slice(10).forEach((x, i) => {
  const t = ask(x);
  if (i % 2) fix('often-fix', t, 2, isSingle(x) ? 'do' : 'does', isSingle(x) ? 'is' : 'are', isSingle(x) ? 'he / she / it → does' : 'I / you / we / they → do', 'question');
  else fix('often-fix', t, t.slice(0, -1).split(' ').lastIndexOf(x.verb.base), x.verb.s, ingForm(x.verb.base), 'do / does + who + base verb', 'question');
});
OFTEN.forEach((x, i) => {
  const at = ADVERBS.indexOf(x.adverb);
  const other = { ...x, verb: { ...x.verb, often: ADVERBS[(at + 2) % 4] } };
  const third = { ...x, verb: { ...x.verb, often: ADVERBS[(at + (i % 2 ? 1 : 3)) % 4] } };
  choose('often-answer', `${ask(x)} (${{ always: '7 days a week', usually: '5 or 6 days a week', sometimes: '2 or 3 days a week', never: '0 days a week' }[x.adverb]})`, tell(x), [tell(other), tell(third)], '7 days = always · 5–6 = usually · 2–3 = sometimes · 0 = never', `${ask(x)} ${tell(x)}`, 'question');
});
[
  ['Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday = ___', 'every day', ['once a week', 'twice a week'], '7 days'],
  ['Only on Friday = ___', 'once a week', ['every day', 'twice a week'], 'One day a week.'],
  ['On Monday and on Thursday = ___', 'twice a week', ['once a week', 'every day'], 'Two days a week.'],
  ['In the morning and at night = ___', 'twice a day', ['once a day', 'twice a week'], 'Two times in one day.'],
  ['Ana swims on Tuesday and Saturday. She swims ___.', 'twice a week', ['twice a day', 'every day'], 'Two days a week.'],
  ['Leo cuts his nails on Sunday. He cuts them ___.', 'once a week', ['every day', 'twice a day'], 'One day a week.'],
  ['We have English on Monday, Wednesday and Friday. We have English ___.', 'three times a week', ['twice a week', 'once a week'], 'Count the days.'],
  ['Mia feeds Pepper at eight and at six. She feeds the cat ___.', 'twice a day', ['once a day', 'twice a week'], 'Two times in one day.'],
  ['Grandma visits on the first day of the month. She visits ___.', 'once a month', ['once a week', 'every day'], 'One day in a month.'],
  ['My birthday is on 5 May. I have a birthday ___.', 'once a year', ['once a month', 'once a week'], 'One day in a year.'],
  ['Sam brushes his teeth in the morning and before bed. He brushes them ___.', 'twice a day', ['once a week', 'once a day'], 'Two times in one day.'],
  ['The sun comes up ___.', 'every day', ['once a week', 'twice a year'], 'Today, tomorrow, always!']
].forEach(([t, right, wrong, hint]) => choose('often-times', t, right, wrong, hint, t.replace('___', right), 'mixed'));
decide('often-decide', 'often-ana', [['Ana always makes her bed.', true, 'Seven days = always.'], ['Ana usually walks to school.', true, 'Four of five days = usually.'], ['Ana never plays chess.', false, 'Two days = sometimes.'], ['Ana sometimes drinks cola.', false, 'Zero days = never.']]);
decide('often-decide', 'often-family', [['Dad always makes breakfast.', true, 'Read the first sentence.'], ['Mom always drives to work.', false, 'She sometimes takes the bus.'], ['Leo never gets up late on school days.', true, 'Read the third sentence.'], ['His sister never helps in the garden.', false, 'She sometimes helps.']]);
decide('often-decide', 'often-class', [['They always wash their hands before lunch.', true, 'Read the first sentence.'], ['They never eat in the garden.', false, 'They usually eat in the garden.'], ['They sometimes have pizza.', true, 'Read the third sentence.'], ['They sometimes throw paper on the floor.', false, 'They never do it.']]);
decide('often-decide', 'often-pepper', [['Pepper always sleeps on the sofa.', true, 'Every day = always.'], ['Pepper always wakes up at six.', false, 'It usually wakes up at six.'], ['Pepper sometimes sits on Mia’s homework.', true, 'Read the third sentence.'], ['Pepper sometimes eats carrots.', false, 'It never eats carrots.']]);
dialogue('often-dialogue', [
  ['Leo', 'How often ___ you play football?', 'Sam', 'Twice a week.', ['do', 'does', 'are'], 'you → do', 'question'],
  ['Ana', 'How often ___ your mom cook fish?', 'Mia', 'Once a week.', ['does', 'do', 'is'], 'your mom = she → does', 'question'],
  ['Mia', 'How often do you go to the dentist?', 'Leo', '___', ['Twice a year.', 'Yes, I do.', 'At the dentist.'], 'How often → how many times?', 'affirmative'],
  ['Sam', '___ do you visit your grandma?', 'Ana', 'Every Sunday.', ['How often', 'How many', 'How old'], 'The answer is Every Sunday.', 'question'],
  ['Ms. Rosa', 'Do you brush your teeth at night?', 'Leo', 'Yes, I ___ brush them. Every night!', ['always', 'never', 'sometimes'], 'Every night = 100%.', 'affirmative'],
  ['Dad', 'Do you drink cola?', 'Mia', 'No, I ___ drink cola. I don’t like it.', ['never', 'always', 'usually'], 'She doesn’t like it.', 'negative'],
  ['Leo', 'Does Sam walk to school?', 'Ana', 'He ___ walks, but he takes the bus on Fridays.', ['usually', 'never', 'always'], 'Four days of five.', 'affirmative'],
  ['Sam', 'Does Pepper sleep in your bed?', 'Mia', '___ Some nights it sleeps on the sofa.', ['Sometimes.', 'Never.', 'Always.'], 'Some nights yes, some nights no.', 'affirmative'],
  ['Nurse', 'How often do you eat fruit?', 'Sam', 'I ___ an apple every day.', ['eat', 'eats', 'eating'], 'I → eat', 'affirmative'],
  ['Ana', 'How often does Leo ___ late?', 'Mia', 'Never. He’s always on time.', ['come', 'comes', 'coming'], 'does + base verb', 'question']
]);
reading('often-reading', 'often-morning', [
  ['When does Mia always get up?', ['At seven.', 'At six.', 'At eight.'], 'Read the first sentence.'],
  ['What does she usually have for breakfast?', ['Eggs.', 'Cereal.', 'Toast.'], 'Find usually.'],
  ['How often does she have cereal?', ['Sometimes.', 'Always.', 'Never.'], 'Find cereal.'],
  ['Are Mia and Sam late for school?', ['No, never.', 'Yes, always.'], 'Read the last sentence.']]);
reading('often-reading', 'often-grandpa', [
  ['How often does Grandpa walk in the park?', ['Every day.', 'Once a week.', 'Never.'], 'Read the second sentence.'],
  ['What does he usually eat?', ['Fish and salad.', 'Pizza.', 'Fast food.'], 'Find usually.'],
  ['How often does he swim?', ['Sometimes.', 'Always.', 'Never.'], 'Find swims.'],
  ['How often does he eat fast food?', ['Never.', 'Every day.', 'Sometimes.'], 'Read the last sentence.']]);

// ===================== the first 302 questions, sorted =====================
const CARD_TOPIC = { advice: 'should', leo: 'should', log: 'often', ana: 'often' };
const PASSAGE_TOPIC = { 'rd-p1': 'should', 'rd-p3': 'should', 'rd-p4': 'often' };
const textOf = (q) => [q.prompt, q.text, q.from, q.explain, ...(q.answers || []), ...(q.words || []), ...(q.lines || []).map((l) => l.text), ...(q.type === 'mcq' ? q.options : [])].join(' ');
const topicOf = (q) => {
  const t = textOf(q);
  if (q.card) return CARD_TOPIC[q.card] || 'health';
  if (q.passage) return PASSAGE_TOPIC[q.passage] || 'health';
  if (/how often|always|usually|sometimes|never|once a week/i.test(t)) return 'often';
  return /should/i.test(t) ? 'should' : 'health';
};
const sorted = FIRST.map((q) => {
  const topic = topicOf(q);
  if (q.bank === 'hygiene' && Number(q.id.slice(-3)) > 14) return move(q, /Which/.test(q.prompt) ? 'often-sentence' : 'often-times');
  if (q.bank) return q;
  if (q.pool?.includes('?')) return move(q, 'health-more');
  if (topic === 'health') return move(q, { decide: 'health-decide', reading: 'health-reading', dialogue: 'health-dialogue' }[q.type] || 'health-more');
  if (q.type === 'mcq') return move(q, /___/.test(q.prompt) ? `${topic}-gap` : topic === 'should' && /best advice/.test(q.prompt) ? 'should-advice' : `${topic}-sentence`);
  if (q.type === 'fill') {
    if (topic === 'should') return move(q, 'should-fill', q.pool.includes('do') ? { pool: ['Should', 'Do', 'Does'] } : undefined);
    return ['do', 'does'].includes(q.answers[0]) ? move(q, 'often-do', { pool: ['do', 'does'] }) : move(q, 'often-word');
  }
  return move(q, `${topic}-${{ jumbled: 'order', change: 'change', fix: 'fix', decide: 'decide', dialogue: 'dialogue', reading: 'reading' }[q.type]}`);
});

const STORY_PASSAGES = more(MORE_CONTENT);
for (const [bank, rows] of Object.entries(CLOZES)) clozes(bank, rows, CLOZE_HINTS[bank]);
// A third answer for the two-answer questions of the first set.
const THIRD = curly({
  'w4-hp-011': 'stomachache', 'w4-hp-012': 'toothache', 'w4-hp-013': 'earache', 'w4-hp-014': 'headache', 'w4-hp-015': 'ear', 'w4-hp-016': 'shirt', 'w4-hp-017': 'village', 'w4-hp-018': 'tissue',
  'w4-hp-019': 'drinking', 'w4-hp-020': 'cutting', 'w4-hp-022': 'having', 'w4-hp-023': 'matter', 'w4-hp-024': 'a toothbrush', 'w4-hp-025': 'runny nose', 'w4-hp-026': 'comb',
  'w4-wv-001': 'should', 'w4-wv-002': 'very big', 'w4-wv-003': 'drink', 'w4-wv-004': 'in her bag', 'w4-wv-005': 'bite', 'w4-wv-006': 'bottle', 'w4-wv-007': 'roof', 'w4-wv-008': 'wearing',
  'w4-wv-009': 'bottle', 'w4-wv-010': 'moon', 'w4-wv-011': 'dirty', 'w4-wv-012': 'gratefulness', 'w4-wv-013': 'honesty', 'w4-wv-014': 'responsibility', 'w4-wv-015': 'honesty', 'w4-wv-016': 'scared',
  'w4-rd-001': 'She has an earache.', 'w4-rd-002': 'The school nurse.', 'w4-rd-003': 'Eat candy.', 'w4-rd-004': 'On Sunday.', 'w4-rd-005': 'To a park.', 'w4-rd-008': 'Out of the river.',
  'w4-rd-009': 'Only at night.', 'w4-rd-010': 'Only on people.', 'w4-rd-011': 'Only on Sundays.', 'w4-rd-012': 'Open the window.', 'w4-rd-013': 'Once a week.', 'w4-rd-014': 'On Sunday.', 'w4-rd-015': 'Never.'
});
export const QUESTIONS = [...sorted, ...list].map((q) => harder(pronounQuestion(q), THIRD));
export const ALL_CARDS = { ...FIRST_CARDS, ...curly(CARDS), ...curly(FILL_CARDS) };
export const ALL_PASSAGES = { ...FIRST_PASSAGES, ...curly(PASSAGES), ...STORY_PASSAGES };
export const GROUPS = [
  { id: 'should', title: 'Should / Shouldn’t', description: 'Advice: a good idea or a bad idea?' },
  { id: 'often', title: 'How often …?', description: 'always · usually · sometimes · never · once a week' },
  { id: 'health', title: 'Health words and more', description: 'Health problems, clean habits, the doctor and clean water.' }
];
export const BANKS = makeBanks([
  ['should', 'should-gap', 'Choose the word', 'Choose the word.', 'should or shouldn’t?'],
  ['should', 'should-advice', 'The best advice', 'Choose the best advice.', 'Read the problem. What should they do?'],
  ['should', 'should-sentence', 'Which one is right?', 'Which sentence is right?', 'Only one sentence is right. Find it.'],
  ['should', 'should-fill', 'Fill in', 'Fill in the gap.', 'Use should or shouldn’t.', 'fill'],
  ['should', 'should-text', 'Fill the story', 'Read. Fill in the gaps.', 'Stories, notes and emails with many gaps and one word box.', 'cloze', { unit: 'text' }],
  ['should', 'should-talk', 'Finish the talk', 'Complete the conversation.', 'Questions, short answers and more. One word box for the whole talk.', 'cloze', { unit: 'talk' }],
  ['should', 'should-chart', 'Read the card and write', 'Read the card. Complete the sentences.', 'Find the facts in the card. Then fill in the sentences.', 'cloze', { unit: 'card' }],
  ['should', 'should-halves', 'Match the halves', 'Finish the sentences.', 'Which ending fits? Match the two halves.', 'cloze', { unit: 'set', typed: false }],
  ['should', 'should-order', 'Make a sentence', 'Make a sentence.', 'Put the words in order.', 'jumbled'],
  ['should', 'should-change', 'Change it', 'Change the sentence.', 'Give advice. Ask with Should.', 'change'],
  ['should', 'should-fix', 'Fix the mistake', 'Find the mistake. Fix it.', 'One word is wrong. Find it and fix it.', 'fix'],
  ['should', 'should-short', 'Short answers', 'Choose the short answer.', 'Yes, you should. · No, he shouldn’t.'],
  ['should', 'should-situation', 'What should they do?', 'Read. Choose the best idea.', 'Real problems. Think first, then choose.', 'mcq'],
  ['should', 'should-finish', 'Finish the idea', 'Choose the best ending.', 'because, so, when, before … What comes next?', 'mcq'],
  ['should', 'should-same', 'Same meaning', 'Which sentence means the same?', 'It’s a good idea to rest. = You should rest.', 'mcq'],
  ['should', 'should-decide', 'True or false?', 'Read. True or false?', 'Read the card. Is the sentence true or false?', 'decide'],
  ['should', 'should-dialogue', 'Dialogues', 'Complete the dialogue.', 'Ask for advice and give it.', 'dialogue'],
  ['should', 'should-reading', 'Mini reading', 'Read. Answer.', 'Read a short text and answer four questions.', 'reading'],
  ['should', 'should-story', 'Story time', 'Read the story. Answer.', 'Two long stories. Eight questions for each.', 'reading'],
  ['often', 'often-gap', 'Choose the word', 'Choose the word.', 'always, usually, sometimes or never?'],
  ['often', 'often-sentence', 'Which one is right?', 'Which one is right?', 'Where does always go? do or does?'],
  ['often', 'often-word', 'Fill in: always … never', 'Fill in the gap.', 'Read the clue. How often?', 'fill'],
  ['often', 'often-verb', 'Fill in: brush or brushes?', 'Fill in the gap.', 'He always brushes … · They always brush …', 'fill'],
  ['often', 'often-do', 'Fill in: do or does?', 'Fill in the gap.', 'How often do you …? · How often does she …?', 'fill'],
  ['often', 'often-text', 'Fill the story', 'Read. Fill in the gaps.', 'Stories, notes and emails with many gaps and one word box.', 'cloze', { unit: 'text' }],
  ['often', 'often-talk', 'Finish the talk', 'Complete the conversation.', 'Questions, short answers and more. One word box for the whole talk.', 'cloze', { unit: 'talk' }],
  ['often', 'often-chart', 'Read the card and write', 'Read the card. Complete the sentences.', 'Find the facts in the card. Then fill in the sentences.', 'cloze', { unit: 'card' }],
  ['often', 'often-halves', 'Match the halves', 'Finish the sentences.', 'Which ending fits? Match the two halves.', 'cloze', { unit: 'set', typed: false }],
  ['often', 'often-order', 'Make a sentence', 'Make a sentence.', 'Put the words in order.', 'jumbled'],
  ['often', 'often-change', 'Change it', 'Change the sentence.', 'Add the word. Ask with How often.', 'change'],
  ['often', 'often-fix', 'Fix the mistake', 'Find the mistake. Fix it.', 'One word is wrong. Find it and fix it.', 'fix'],
  ['often', 'often-answer', 'Question and answer', 'Choose the answer.', 'How often does Mia read? (7 days a week)'],
  ['often', 'often-times', 'Once, twice, every day', 'Choose the words.', 'once a week · twice a day · every day'],
  ['often', 'often-think', 'Work it out', 'Read. Think. Choose.', 'Count the days and the times. Then choose.', 'mcq'],
  ['often', 'often-same', 'Same meaning', 'Which sentence means the same?', 'Monday, Wednesday and Friday = three times a week', 'mcq'],
  ['often', 'often-decide', 'True or false?', 'Read. True or false?', 'Read the card. Is the sentence true or false?', 'decide'],
  ['often', 'often-dialogue', 'Dialogues', 'Complete the dialogue.', 'Ask How often …? and answer.', 'dialogue'],
  ['often', 'often-reading', 'Mini reading', 'Read. Answer.', 'Read a short text and answer four questions.', 'reading'],
  ['often', 'often-story', 'Story time', 'Read the story. Answer.', 'Two long stories. Eight questions for each.', 'reading'],
  ['health', 'health', 'Health problems', 'Look and choose.', 'a cold, a fever, a sore throat, a headache …'],
  ['health', 'hygiene', 'Clean habits', 'Look and choose.', 'brush my teeth, wash my hands, comb my hair …'],
  ['health', 'doctor', 'Get better!', 'Look and choose.', 'go to the doctor, take medicine · What’s the matter?'],
  ['health', 'world', 'Germs, clean water and values', 'Look and choose.', 'germs, a well, a tap · honesty, kindness …'],
  ['health', 'health-more', 'a / an and . ? !', 'Read and answer.', 'an earache, a cold · Get well soon!'],
  ['health', 'health-text', 'Fill the story', 'Read. Fill in the gaps.', 'Health words in whole stories. One word box for each text.', 'cloze', { unit: 'text', typed: false }],
  ['health', 'health-who', 'Read and guess', 'Read the clues. Find the word.', 'What’s the matter? What is it? What are they like?', 'cloze', { unit: 'set', typed: false }],
  ['health', 'health-riddles', 'Riddles', 'Read the clue. What is it?', 'Which word is it? Read the clue.', 'mcq'],
  ['health', 'health-decide', 'True or false?', 'Read. True or false?', 'Germs, the school nurse, a new tap.', 'decide'],
  ['health', 'health-dialogue', 'At the doctor’s', 'Complete the dialogue.', 'Say what is wrong. Be kind.', 'dialogue'],
  ['health', 'health-talk', 'Longer talks', 'Read the talk. Choose the missing line.', 'Four lines. One is missing.', 'dialogue'],
  ['health', 'health-reading', 'Mini reading', 'Read. Answer.', 'Clean water in the village.', 'reading'],
  ['health', 'health-story', 'Story time', 'Read the story. Answer.', 'Two long stories. Eight questions for each.', 'reading']
], QUESTIONS);

// ===================== examples, topic by topic =====================
export const EXAMPLE_GROUPS = [
  { id: 'should', title: 'Should', description: 'A good idea.', form: 'positive', modes: ['should', 'question'] },
  { id: 'shouldnt', title: 'Shouldn’t', description: 'A bad idea.', form: 'negative', modes: ['shouldnt', 'question'] },
  { id: 'often', title: 'How often …?', description: 'always, usually, sometimes, never', form: 'often', modes: ['often'] },
  { id: 'health', title: 'Talking about health', description: 'What people really say when somebody is sick.', form: 'positive', modes: [] }
];
const verb = (id) => VERBS.find((v) => v.id === id);
const known = (x) => ['I', 'you', 'we', 'they', 'mia', 'sam', 'leo', 'ana'].includes(x.who.id);
const texts = (group, rows, count) => rows.filter(known).slice(0, count).map((x, i) => ({ id: `${group}-t${i + 1}`, group, subject: x.who.id, action: x.verb, note: x.clue }));
export const EXAMPLES = curly([
  ...FIRST_EXAMPLES.map(({ note, ...x }) => ({ ...x, group: verb(x.verb).good ? 'should' : 'shouldnt' })),
  ...texts('should', GOOD, 14), ...texts('shouldnt', BAD, 14),
  ...FIRST_EXAMPLES.filter((x) => verb(x.verb).often).map(({ note, ...x }, i) => ({ ...x, id: `often-${i + 1}`, group: 'often' })),
  ...texts('often', OFTEN, 16),
  ...Object.entries(SAY).flatMap(([group, rows]) => rows.map((text, i) => ({ id: `${group}-s${i + 1}`, group, text })))
]);

// ===================== lessons, topic by topic =====================
const told = (x, form, word) => ({ text: `${x.clue} ${say(x, form).replace(` ${word} `, ` **${word}** `)}` });
const toldOften = (x) => ({ text: `${x.clue} ${tell(x).replace(` ${x.adverb} `, ` **${x.adverb}** `)}` });
const MORE = {
  should: GOOD.slice(7, 15).map((x) => told(x, 'positive', 'should')),
  shouldnt: BAD.slice(4, 12).map((x) => told(x, 'negative', "shouldn't")),
  'should-question': [0, 1, 2, 5, 6, 11].map((i) => { const x = SHOULD_Q[i]; const who = x.who.id === 'I' ? 'you' : x.who.short; return { q: `${x.clue} ${say(x, 'question').replace(new RegExp(`^Should ${x.who.text} `, 'i'), (m) => (x.clue.toLowerCase().includes(x.who.text.toLowerCase()) && x.who.short ? `Should ${x.who.short} ` : m)).replace(/^Should/, '**Should**')}`, a: x.yes ? `Yes, ${who} should.` : `No, ${who} shouldn’t.` }; }),
  'often-words': OFTEN.slice(0, 8).map(toldOften),
  'often-place': OFTEN.slice(12, 20).map((x) => ({ text: tell(x).replace(` ${x.adverb} `, ` **${x.adverb}** `) })),
  'how-often': OFTEN.slice(8, 16).map((x) => ({ q: ask(x).replace(/^How often (does|do)/, '**How often $1**'), a: tell(x) }))
};
const LESSON_GROUP = { should: 'should', shouldnt: 'should', 'no-s': 'should', 'should-question': 'should', advice: 'should', 'often-words': 'often', 'often-place': 'often', 'how-often': 'often', every: 'often' };
const notesOf = (id) => {
  if (!NOTES[id]) throw new Error(`No notebook notes: ${id}`);
  const { say: group, ...notes } = NOTES[id];
  return { notes: curly({ ...notes, ...(group || LESSON_SAY[id] ? { more: group ? SAY[group] : LESSON_SAY[id] } : {}) }) };
};
const order = GROUPS.map((g) => g.id);
export const LEARN = FIRST_LEARN
  .map((l) => ({ ...l, group: LESSON_GROUP[l.id] || 'health', examples: [...l.examples, ...curly(MORE[l.id] || [])].map((ex) => (ex.text ? { ...ex, text: withPronoun(ex.text) } : ex)), ...notesOf(l.id) }))
  .sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
