// Shared tools for weeks whose practice is kept apart by topic (can / have to / should / How often …?).
// A sentence is written once as [who, base verb, rest, clue]; the activities below are built from it.
import { SUBJECTS } from './week3-data.mjs';

const more = (id, text, person, poss, short) => ({ id, text, person, poss, short });
export const PEOPLE = Object.fromEntries([
  ...SUBJECTS,
  more('brother', 'My brother', 'single', 'his', 'he'), more('sister', 'My sister', 'single', 'her', 'she'),
  more('dad', 'Dad', 'single', 'his', 'he'), more('mom', 'Mom', 'single', 'her', 'she'), more('grandpa', 'Grandpa', 'single', 'his', 'he'),
  more('rosa', 'Ms. Rosa', 'single', 'her', 'she'), more('nurse', 'The nurse', 'single', 'her', 'she'), more('driver', 'The bus driver', 'single', 'his', 'he'),
  more('baby', 'The baby', 'single', 'her', 'she'), more('pepper', 'Pepper', 'single', 'its', 'it'), more('bird', 'A bird', 'single', 'its', 'it'),
  more('fish', 'A fish', 'single', 'its', 'it'), more('penguin', 'A penguin', 'single', 'its', 'it'),
  more('children', 'The children', 'plural', 'their', 'they'), more('friends', 'My friends', 'plural', 'their', 'they'), more('miasam', 'Mia and Sam', 'plural', 'their', 'they')
].map((s) => [s.id, s]));

export const isSingle = (item) => item.who.person === 'single';

export function sForm(base) {
  if (base === 'have') return 'has';
  if (base === 'be') return 'is';
  if (/(ch|sh|s|x|z|o)$/.test(base)) return `${base}es`;
  if (/[^aeiou]y$/.test(base)) return `${base.slice(0, -1)}ies`;
  return `${base}s`;
}
const DOUBLE = new Set(['run', 'swim', 'sit', 'get', 'stop', 'put', 'cut', 'skip']);
export function ingForm(base) {
  if (DOUBLE.has(base)) return `${base}${base.at(-1)}ing`;
  if (/[^eo]e$/.test(base) && base !== 'be') return `${base.slice(0, -1)}ing`;
  return `${base}ing`;
}

/** [who, base, rest, clue] → { who, verb, clue }. extra (5th) is kept as it is: yes/no or the adverb. */
export function items(rows, field = 'extra') {
  return rows.map(([who, base, rest, clue, extra]) => {
    if (!PEOPLE[who]) throw new Error(`Unknown person: ${who}`);
    return { who: PEOPLE[who], verb: { base, s: sForm(base), rest }, clue, [field]: extra };
  });
}

const PRONOUN = /^(You|We|They|He|She|It)$/;
/** The name as it looks inside a question: my brother, a fish, the children — but Mia, Ms. Rosa and I. */
export function inside(text, who) {
  if (!text.endsWith('?')) return text;
  const name = PRONOUN.test(who.text) ? who.text.toLowerCase() : who.text.replace(/^(My|The|A) /, (m) => m.toLowerCase());
  const at = text.toLowerCase().indexOf(` ${who.text.toLowerCase()} `);
  return `${text.slice(0, at + 1)}${name}${text.slice(at + 1 + name.length)}`;
}
/**
 * “My brother is always tired. My brother should …” → “… He should …”
 * Only when the first sentence names the same person and nobody else.
 */
export function withPronoun(text) {
  for (const who of Object.values(PEOPLE)) {
    if (PRONOUN.test(who.text) || who.text === 'I') continue;
    const at = text.lastIndexOf(` ${who.text} `);
    if (at < 1 || !/[.!]$/.test(text.slice(0, at)) || /[.!?] [A-Z]/.test(text.slice(at + 1).replace(/^(Ms\.) /, ''))) continue;
    const clue = text.slice(0, at);
    if (!clue.toLowerCase().includes(who.text.toLowerCase())) continue;
    if (['Sam', 'Mia', 'Leo', 'Ana', 'Dad', 'Mom', 'Grandpa', 'Pepper'].some((n) => !who.text.includes(n) && new RegExp(`\\b${n}\\b(?!’s|'s)`).test(clue))) continue;
    return `${clue} ${who.short[0].toUpperCase()}${who.short.slice(1)} ${text.slice(at + who.text.length + 2)}`;
  }
  return text;
}
/** The same for a question (its sentence with the gap). */
export function pronounQuestion(q) {
  const field = { mcq: 'prompt', fill: 'text' }[q.type];
  if (!field || !q[field].includes('___') || !/-(gap|do|fill)$/.test(q.bank)) return q;
  const text = withPronoun(q[field]);
  return text === q[field] ? q : { ...q, [field]: text, ...(typeof q.explain === 'string' ? { explain: withPronoun(q.explain) } : {}), v: (q.v ?? 1) + 1 };
}
export const noEnd = (text) => text.replace(/[.?!]$/, '');
const curlyText = (text) => text.replace(/'/g, '’');
export function curly(value) {
  if (typeof value === 'string') return curlyText(value);
  if (Array.isArray(value)) return value.map(curly);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, curly(v)]));
  return value;
}

const OTHER_FORMS = { can: ['can’t'], 'can’t': ['can'], 'have to': ['has to'], 'has to': ['have to'], 'don’t have to': ['doesn’t have to', 'have to'], 'doesn’t have to': ['don’t have to', 'has to'] };
const FORM_HINTS = {
  can: 'Is it possible or OK? Read the clue again. can / can’t + base verb', 'can’t': 'Is it possible or OK? Read the clue again. can / can’t + base verb',
  'have to': 'Who is it? I / you / we / they or he / she / it? Then use the base verb.', 'has to': 'Who is it? I / you / we / they or he / she / it? Then use the base verb.',
  'don’t have to': 'Is it necessary? Then look at the person: don’t or doesn’t?', 'doesn’t have to': 'Is it necessary? Then look at the person: don’t or doesn’t?'
};

/** Collects questions; every bank counts its own ids: w5-can-gap-001. */
export function createSet(prefix) {
  const list = [];
  const counters = {};
  let turn = 0;
  const place = (right, wrongs) => {
    const options = [...new Set(wrongs)].filter((w) => w !== right).slice(0, 2);
    const at = turn++ % (options.length + 1);
    options.splice(at, 0, right);
    return { options, answer: 'abcd'[at] };
  };
  const add = (bank, q) => {
    counters[bank] = (counters[bank] || 0) + 1;
    list.push(curly({ id: `${prefix}-${bank}-${String(counters[bank]).padStart(3, '0')}`, v: 1, bank, core: true, level: 1, ...q }));
  };
  const choose = (bank, prompt, right, wrongs, hint, explain, target) => add(bank, { type: 'mcq', target, prompt, ...place(right, wrongs), hint, explain });
  return {
    list,
    add,
    choose,
    jumble(bank, text, hint, target) {
      const plain = noEnd(text);
      add(bank, { type: 'jumbled', target, tokens: plain.split(' '), end: text.at(-1), answers: [plain], hint, explain: text });
    },
    fill(bank, text, right, pool, hint, target, base) {
      add(bank, { type: 'fill', target, text, answers: [right], pool: [...new Set(pool)], hint, explain: text.replace('___', right), ...(base ? { base } : {}) });
    },
    /**
     * Single gaps with a reason: [sentence, "can’t", "hear"] makes can’t hear | can hear | can’t hears;
     * [sentence, right, [wrong, wrong], hint] is used as it is. The first half is easier (level 1).
     */
    fills(bank, rows, v = 1) {
      rows.forEach(([text, form, base, note, verb], i) => {
        const free = Array.isArray(base);
        const right = free ? form : `${form} ${base}`;
        const other = OTHER_FORMS[form];
        const wrongs = free ? base : [`${other[i % other.length]} ${base}`, `${form} ${sForm(base)}`];
        const hint = note || FORM_HINTS[form];
        add(bank, { type: 'fill', v, level: i < rows.length / 2 ? 1 : 2, target: /^(Can|Do|Does)\b|^do(es)?$/.test(right) || (free && /___[^.!?”]*\?/.test(text)) ? 'question' : /n’t/.test(right) ? 'negative' : 'affirmative', text, answers: [right], pool: [right, ...wrongs], hint, explain: text.replace('___', right), ...(free ? (verb ? { base: verb } : {}) : { base }) });
      });
    },
    /** Many gaps and one word box. A gap is written as [answer|cue]. Not in the Challenge: a text takes more time. */
    clozes(bank, rows, hint) {
      rows.forEach(({ title, text, talk, list: lines, extra = [], card, image, hint: own }, i) => {
        const answers = [];
        const cues = [];
        const cut = (s) => s.replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g, (_, answer, cue = '') => { answers.push(answer); cues.push(cue); return '___'; });
        const body = text ? { layout: 'text', text: cut(text) } : talk ? { layout: 'talk', lines: talk.map(([who, line]) => ({ who, text: cut(line) })) } : { layout: 'list', lines: lines.map((line) => ({ text: cut(line) })) };
        add(bank, { type: 'cloze', core: false, level: 1 + Math.floor((i * 3) / rows.length), target: 'mixed', title, ...(image ? { image } : {}), ...(card ? { card } : {}), ...body, answers, ...(cues.every(Boolean) ? { cues } : {}), pool: [...answers, ...extra], hint: own ?? hint, explain: answers.map((a, n) => `${n + 1}. ${a}`).join(' · ') });
      });
    },
    change(bank, from, cue, answer, hint, target, task) {
      add(bank, { type: 'change', level: 2, target, task, cue, from, answers: [answer], hint, explain: answer });
    },
    /** right sentence → the same sentence with one wrong word. */
    fix(bank, right, at, bad, other, hint, target) {
      const words = right.split(' ');
      const good = noEnd(words[at]);
      const end = words[at].slice(good.length);
      words[at] = bad + end;
      const p = place(good, [other]);
      add(bank, { type: 'fix', level: 2, target, words, wrong: at, fixes: p.options, fix: p.answer, hint, explain: right });
    },
    decide(bank, card, rows) {
      for (const [statement, answer, why] of rows) add(bank, { type: 'decide', target: 'mixed', card, statement, answer, hint: 'Find the line in the card.', explain: `${answer ? 'True' : 'False'}. ${why}` });
    },
    dialogue(bank, rows) {
      for (const [a, line1, b, line2, choices, hint, target = 'mixed'] of rows) {
        const [right, ...wrong] = choices;
        add(bank, { type: 'dialogue', target, lines: [{ who: a, text: line1 }, { who: b, text: line2 }], ...place(right, wrong), hint, explain: `${line1} ${line2}`.replace('___', right) });
      }
    },
    reading(bank, passage, rows) {
      for (const [prompt, choices, hint] of rows) add(bank, { type: 'reading', target: 'mixed', passage, prompt, ...place(choices[0], choices.slice(1)), hint, explain: choices[0] });
    },
    /**
     * The richer part of a week (weekN-more.mjs): long stories, three-option questions and four-line dialogues.
     * Every one of them asks the learner to think, so they are level 2. Returns the long passages.
     */
    more({ STORIES, CHOICES, TALKS }) {
      const passages = {};
      for (const [id, { bank, title, image, text, questions }] of Object.entries(STORIES)) {
        passages[id] = { title, image, text, long: true };
        for (const [prompt, choices, hint] of questions) add(bank, { type: 'reading', level: 2, target: 'mixed', passage: id, prompt, ...place(choices[0], choices.slice(1)), hint, explain: choices[0] });
      }
      for (const [bank, rows] of Object.entries(CHOICES)) {
        for (const [prompt, choices, hint] of rows) add(bank, { type: 'mcq', level: 2, target: 'mixed', prompt, ...place(choices[0], choices.slice(1)), hint, explain: prompt.includes('___') && !prompt.includes('— ___') ? prompt.replace('___', noEnd(choices[0])) : choices[0] });
      }
      for (const [bank, rows] of Object.entries(TALKS)) {
        for (const [lines, choices, hint] of rows) {
          const filled = lines.find(([, t]) => t.includes('___'))[1].replace('___', choices[0]);
          add(bank, { type: 'dialogue', level: 2, target: 'mixed', lines: lines.map(([who, text]) => ({ who, text })), ...place(choices[0], choices.slice(1)), hint, explain: filled });
        }
      }
      return curly(passages);
    }
  };
}

const straight = (t) => t.replace(/’/g, "'");
/**
 * A question with only two answers is a coin toss. This gives it a third one:
 * should | shouldn't  →  should go | shouldn't go | should goes   (meaning and form together)
 * `extra` has a third answer for single questions: { id: 'text' }.
 */
export function harder(q, extra = {}) {
  const key = q.options ? 'options' : q.pool ? 'pool' : null;
  if (!key || !['mcq', 'fill', 'reading'].includes(q.type) || q[key].length !== 2) return q;
  const list = q[key];
  const done = (changes) => ({ ...q, ...changes, v: (q.v ?? 1) + 1 });
  if (extra[q.id]) return done({ [key]: [...list, extra[q.id]] });
  const field = q.type === 'fill' ? 'text' : 'prompt';
  const right = q.type === 'fill' ? q.answers[0] : list[q.answer.charCodeAt(0) - 97];
  const set = list.map((w) => straight(w).toLowerCase()).sort().join('|');
  if (["should|shouldn't", "can|can't", 'has to|have to'].includes(set)) {
    const verb = q[field].match(/___ ([a-z]+)/)?.[1];
    if (!verb) return q;
    const words = list.map((w) => `${w} ${verb}`);
    return done({
      [field]: q[field].replace(`___ ${verb}`, '___'),
      [key]: [...words, `${right} ${sForm(verb)}`],
      ...(q.type === 'fill' ? { answers: [`${right} ${verb}`, ...q.answers.slice(1).map((a) => `${a} ${verb}`)], base: verb } : {})
    });
  }
  if (set === 'do|does') {
    const be = right.toLowerCase() === 'does' ? 'is' : 'are';
    return done({ [key]: [...list, right[0] === 'D' ? be[0].toUpperCase() + be.slice(1) : be] });
  }
  if (set === 'a|an') return done({ [key]: [...list, 'some'] });
  if (set === "can't|don't have to") return done({ [key]: [...list, 'have to'] });
  if (/^(don't|doesn't) have to$/.test(straight(right))) {
    const single = right.startsWith('doesn');
    const all = ['don’t have to', 'doesn’t have to', single ? 'has to' : 'have to'];
    return done({ [key]: [...list, all.find((w) => !list.includes(w))] });
  }
  return q;
}

/** Banks in topic order; letters start again in every topic. rows: [group, id, title, instruction, description, type, more] */
export function makeBanks(rows, questions) {
  const letters = {};
  return rows.map(([group, id, title, instruction, description, type, extra]) => {
    letters[group] = (letters[group] ?? -1) + 1;
    const expected = questions.filter((q) => (q.bank || q.type) === id).length;
    if (!expected) throw new Error(`Empty bank: ${id}`);
    return { id, letter: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[letters[group]], title, instruction, description, group, ...(type ? { type } : {}), ...extra, expected };
  });
}

/** Put an older question into a topic bank. Its id (and saved answers) stay the same. */
export const move = (q, bank, changes) => ({ ...q, bank, core: true, ...(changes ? { ...changes, v: q.v + 1 } : {}) });
