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
export const noEnd = (text) => text.replace(/[.?!]$/, '');
const curlyText = (text) => text.replace(/'/g, '’');
export function curly(value) {
  if (typeof value === 'string') return curlyText(value);
  if (Array.isArray(value)) return value.map(curly);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, curly(v)]));
  return value;
}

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
    }
  };
}

/** Banks in topic order; letters start again in every topic. rows: [group, id, title, instruction, description, type] */
export function makeBanks(rows, questions) {
  const letters = {};
  return rows.map(([group, id, title, instruction, description, type]) => {
    letters[group] = (letters[group] ?? -1) + 1;
    const expected = questions.filter((q) => (q.bank || q.type) === id).length;
    if (!expected) throw new Error(`Empty bank: ${id}`);
    return { id, letter: 'ABCDEFGHIJKLMN'[letters[group]], title, instruction, description, group, ...(type ? { type } : {}), expected };
  });
}

/** Put an older question into a topic bank. Its id (and saved answers) stay the same. */
export const move = (q, bank, changes) => ({ ...q, bank, core: true, ...(changes ? { ...changes, v: q.v + 1 } : {}) });
