// The second round (after the review of all 3156 questions): fewer repeated sentences, more hard questions,
// real choices in “Change it”, new kinds of activities and fewer, bigger activities.
//
// round2/week-0N*.json — one or more parts per week:
//   fixes: { questionId: { was, … } }   a new sentence for an old question (same form as fixes/*.json, plus `level`)
//          { was, delete: true }        the question goes away
//   add:   [ { bank, type, … } ]        new questions in the short form below
//   cards: { id: { title, lines | text } }
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createSet, curly, noEnd, sForm } from './topic-kit.mjs';
import { fixQuestion, signature } from './fixes.mjs';

const straight = (t) => String(t ?? '').replace(/’/g, "'");
const plain = (t) => straight(t).replace(/[.?!]$/, '').trim();

/** Small activities of the same kind become one bigger activity: old bank → new bank. */
const MERGE = {
  1: { talk: 'text', chart: 'text', who: 'halves' },
  2: { talk: 'text', chart: 'text', who: 'halves' },
  3: { talk: 'text', chart: 'text', who: 'halves' },
  4: {
    'should-talk': 'should-text', 'should-chart': 'should-text', 'should-halves': 'should-text', 'should-reading': 'should-story',
    'should-advice': 'should-situation', 'should-finish': 'should-situation', 'should-same': 'should-situation', 'should-short': 'should-dialogue',
    'often-word': 'often-verb', 'often-do': 'often-verb', 'often-talk': 'often-text', 'often-chart': 'often-text', 'often-halves': 'often-text', 'often-reading': 'often-story',
    'often-think': 'often-times', 'often-same': 'often-times', 'often-answer': 'often-dialogue',
    'health-who': 'health-text', 'health-reading': 'health-story', 'health-dialogue': 'health-talk', hygiene: 'health'
  },
  5: {
    ...Object.fromEntries(['can', 'have', 'dont'].flatMap((t) => [['talk', 'text'], ['chart', 'text'], ['who', 'halves'], ['reading', 'story'], ['same', 'situation'], ['short', 'dialogue']].map(([a, b]) => [`${t}-${a}`, `${t}-${b}`]))),
    'mixed-sort': 'mixed-text', 'mixed-kind': 'mixed-sign', 'mixed-reading': 'mixed-story', 'mixed-join': 'mixed-fill', polite: 'school-talk', 'can-uses': 'can-situation'
  }
};

const TEXTS = { title: 'Stories, talks and cards', instruction: 'Read. Fill in the gaps.', description: 'Whole stories, conversations and cards with many gaps and one word box.', unit: 'text' };
const PAIRS = { title: 'Match and guess', instruction: 'Read. Find the right card for every line.', description: 'Match the halves of a sentence and guess the riddles.', unit: 'set' };
const STORY = { title: 'Read and think', instruction: 'Read. Choose the answer.', description: 'Short texts and longer stories with questions.' };
const THINK = { title: 'Think about it', instruction: 'Read. Think. Choose.', description: 'What is true? What means the same? What comes next?' };
const TALKS = { title: 'Dialogues and short answers', instruction: 'Complete the dialogue.', description: 'Questions, short answers and little talks.' };
const RENAME = {
  1: { text: TEXTS, halves: PAIRS }, 2: { text: TEXTS, halves: PAIRS, spell: { description: 'running, making, lying: be careful with -ing.' } }, 3: { text: TEXTS, halves: PAIRS },
  4: {
    'should-text': TEXTS, 'often-text': TEXTS, 'should-story': STORY, 'often-story': STORY, 'health-story': STORY,
    'should-situation': { ...THINK, title: 'Give good advice', description: 'What should they do? What means the same? How does the idea end?' },
    'should-dialogue': TALKS, 'often-dialogue': TALKS,
    'often-verb': { title: 'Fill in', instruction: 'Fill in the gap.', description: 'do or does? brush or brushes? always or never?' },
    'often-times': { ...THINK, title: 'Count and think', description: 'Once, twice, every day: count the times and work it out.' },
    'health-text': { title: 'Stories and riddles', instruction: 'Read. Fill in the gaps.', description: 'Health words in stories, notes and riddles.', unit: 'text' },
    health: { title: 'Health and clean habits', description: 'What is wrong? What do we do to stay clean?' }
  },
  5: {
    ...Object.fromEntries(['can', 'have', 'dont'].flatMap((t) => [[`${t}-text`, TEXTS], [`${t}-halves`, PAIRS], [`${t}-story`, STORY], [`${t}-situation`, THINK], [`${t}-dialogue`, TALKS]])),
    'mixed-text': TEXTS, 'mixed-story': STORY, 'mixed-sign': { title: 'Signs and rules', instruction: 'Read the sign or the rule. Choose.', description: 'What does the sign say? What kind of rule is it?' },
    'school-talk': { title: 'Kind words and talks', description: 'Say it politely. Longer talks at school.' }
  }
};

/** New activities. [title, instruction, description, question type, more] and the bank they come after. */
const CHOICE = 'mcq';
const NEW = {
  ask: ['Ask about the underlined words', 'Make a question about the underlined words.', 'You see the answer. What was the question?', 'change'],
  hard: ['Think twice', 'Read carefully. Think twice!', 'Harder questions: two clues, one answer.', CHOICE],
  spot: ['Find the mistake', 'One line is wrong. Which one?', 'Posters, notes and lists. One line is not right.', 'spot'],
  lineup: ['Put the talk in order', 'Put the lines in order.', 'The talk is mixed up. What comes first?', 'lineup'],
  write: ['Write from notes', 'Write whole sentences.', 'Look at the notes. Write the sentences.', 'cloze', { unit: 'card', typed: false }],
  spell: ['Spelling', 'Which spelling is right?', 'plays, studies, watches: be careful with the endings.', CHOICE],
  time: ['Now or every day?', 'Now or every day? Choose.', 'He walks every day. He is walking now.', CHOICE]
};
const AFTER = { ask: 'change', spell: 'fix', time: 'fix', hard: 'fix', write: 'text', spot: 'halves', lineup: 'dialogue' };

const SWAP = {
  "don't": ["doesn't", 'not'], "doesn't": ["don't", 'not'], do: ['does'], does: ['do'], is: ['are', 'does'], are: ['is', 'do'], am: ['is', 'are'], "isn't": ["aren't", "doesn't"], "aren't": ["isn't", "don't"],
  can: ['does'], "can't": ["doesn't"], should: ['do'], "shouldn't": ["doesn't"], have: ['has'], has: ['have']
};
/** Two wrong cards for “Change it”: words of the old sentence that must change, then the other helper word. */
export function extraCards(q) {
  const words = noEnd(q.answers[0]).split(/\s+/);
  const used = new Set(q.answers.flatMap((a) => noEnd(a).split(/\s+/)).map((w) => straight(w).toLowerCase()));
  const like = (w, model) => (/^[A-Z]/.test(model) ? w[0].toUpperCase() + w.slice(1) : w);
  const old = q.from.includes('**') ? [] : noEnd(q.from).replace(/[.!?“”]/g, '').split(/\s+/).slice(1).filter((w) => /^[a-z]/.test(w));
  const swaps = words.flatMap((w) => (SWAP[straight(w).toLowerCase()] ?? []).map((s) => like(s, w)));
  const out = [];
  for (const w of [...old, ...swaps]) {
    const key = straight(w).toLowerCase();
    if (used.has(key) || out.some((x) => straight(x).toLowerCase() === key)) continue;
    out.push(w);
  }
  if (!out.length) {
    // “Dad makes breakfast.” → always: the other form of the verb
    const before = noEnd(q.from).split(/\s+/).map((w) => straight(w).toLowerCase());
    const at = words.findIndex((w) => !before.includes(straight(w).toLowerCase()));
    const verb = words[at + 1];
    if (verb && /^[a-z]+$/.test(verb)) { const other = /[^s]s$/.test(verb) ? verb.replace(/(ch|sh|x)es$|s$/, '$1') : sForm(verb); if (!used.has(other)) out.push(other); }
  }
  // the helper word first: it is the point of the exercise
  const swapped = out.filter((w) => swaps.includes(w));
  return curly([...swapped.slice(0, 1), ...out.filter((w) => !swapped.slice(0, 1).includes(w))].slice(0, 2));
}

/** American spelling everywhere, like the book: to practice. */
export function american(v) {
  if (typeof v === 'string') return v.replace(/\b([Pp])ractis(e[sd]?|ing)\b/g, '$1ractic$2');
  if (Array.isArray(v)) return v.map(american);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'section' || k === 'id' ? x : american(x)]));
  return v;
}

/** “Leo is running in the park.” = “In the park Leo is running.” */
function placeFirst(q) {
  if (q.type !== 'jumbled' || q.end !== '.') return q;
  const more = q.answers.flatMap((a) => {
    const m = a.match(/^(.+?) ((?:in|on|at|under|near|after|before) (?:[\w’'.]+ ){0,3}[\w’'.]+|every \w+)$/);
    return m && m[1].split(' ').length > 2 && !/^(In|On|At|Under|Near|After|Before|Every)\b/.test(a) ? [`${m[2][0].toUpperCase()}${m[2].slice(1)} ${/^(The|An?|They|We|He|She|It|You|My|Our|His|Her|Their|Your|Some|Two|Three|There|This|That|These)\b/.test(m[1]) ? m[1][0].toLowerCase() + m[1].slice(1) : m[1]}`] : [];
  }).filter((a) => !q.answers.some((b) => b.toLowerCase() === a.toLowerCase()));
  return more.length ? { ...q, answers: [...q.answers, ...more] } : q;
}

const targetOf = (text) => (/\?$/.test(text) ? 'question' : /n[’']t\b|\bnever\b/.test(text) ? 'negative' : 'affirmative');

/** A text and its questions are written again together: the ids stay, more questions get new ids, the text may be new. */
function renewPassage(number, questions, passages, id, { questions: rows, bank, ...text }) {
  passages[id] = { ...passages[id], ...curly(text) };
  if (passages[id].image === '') delete passages[id].image;
  if (!rows) return questions;
  const old = questions.filter((q) => q.passage === id);
  const home = old[0]?.bank ?? bank;
  const made = rows.map(({ prompt, options, hint, level = 1, explain }, i) => {
    const [right, ...wrongs] = options;
    const at = (i * 2 + id.length) % options.length;
    const list = [...wrongs];
    list.splice(at, 0, right);
    const base = old[i] ? { id: old[i].id, v: (old[i].v ?? 1) + 1 } : { id: `w${number}-${id}-n${String(i + 1).padStart(2, '0')}`, v: 1 };
    return curly({ ...base, ...(home ? { bank: home, core: true } : {}), type: 'reading', level, target: 'mixed', passage: id, prompt, options: list, answer: 'abcd'[at], hint, explain: explain ?? right });
  });
  const first = old.length ? questions.indexOf(old[0]) : questions.length;
  const rest = questions.filter((q) => q.passage !== id);
  rest.splice(first, 0, ...made);
  return rest;
}

/** Short form → question. */
function build(prefix, rows) {
  const set = createSet(`${prefix}`);
  const count = {};
  const turn = (right, wrongs, key) => { count[key] = (count[key] ?? -1) + 1; const list = [...wrongs]; const at = count[key] % (list.length + 1); list.splice(at, 0, right); return { list, answer: 'abcdef'[at] }; };
  for (const row of rows) {
    const { bank, type, level = 2, hint, image, card, target } = row;
    if (!bank || !type || !hint) throw new Error(`New question needs bank, type, hint: ${JSON.stringify(row).slice(0, 120)}`);
    const common = { type, level, hint, ...(image ? { image } : {}), ...(card ? { card } : {}) };
    const add = (q) => set.add(`${bank}-new`, { ...common, ...q, bank });
    const choice = () => { const p = turn(row.options[0], row.options.slice(1), bank); return { options: p.list, answer: p.answer }; };
    if (type === 'mcq') {
      const right = row.options[0];
      const full = row.prompt.includes('___') ? row.prompt.replace('___', right) : right;
      add({ target: target ?? targetOf(full), prompt: row.prompt, ...choice(), explain: row.explain ?? full });
    } else if (type === 'fill') {
      const full = row.text.replace('___', row.pool[0]);
      add({ target: target ?? targetOf(full), text: row.text, answers: [row.pool[0], ...(row.also ?? [])], pool: row.pool, ...(row.cue ? { base: row.cue } : {}), explain: full });
    } else if (type === 'jumbled') {
      const p = noEnd(row.sentence);
      add({ target: target ?? targetOf(row.sentence), tokens: p.split(' '), end: row.sentence.at(-1), answers: [p, ...(row.also ?? []).map(noEnd)], ...(row.prompt ? { prompt: row.prompt } : {}), explain: row.sentence });
    } else if (type === 'change') {
      const ask = row.from.includes('**');
      add({ target: target ?? targetOf(row.sentence), task: row.task ?? (/\?$/.test(row.sentence) ? 'question' : /n[’']t/.test(row.sentence) ? 'negative' : 'person'), cue: row.cue ?? (ask ? 'Ask about the underlined words.' : undefined), from: row.from, answers: [row.sentence, ...(row.also ?? [])], ...(row.extra ? { extra: row.extra } : {}), explain: row.sentence });
    } else if (type === 'fix') {
      const blank = { type: 'fix', id: `x-${String((count[bank] = (count[bank] ?? 0) + 1)).padStart(3, '0')}`, words: ['x'], wrong: 0, fixes: [row.rightWord], fix: 'a', hint, explain: '' };
      const { words, wrong, fixes, fix, explain } = fixQuestion(blank, { sentence: row.sentence, wrongWord: row.wrongWord, rightWord: row.rightWord, pool: row.pool });
      add({ target: target ?? targetOf(row.sentence), words, wrong, fixes, fix, explain });
    } else if (type === 'dialogue') {
      const lines = row.lines.map(([who, text]) => ({ who, text }));
      add({ target: target ?? 'mixed', lines, ...choice(), explain: lines.find((l) => l.text.includes('___')).text.replace('___', row.options[0]) });
    } else if (type === 'decide') {
      add({ target: 'mixed', statement: row.statement, answer: row.answer, explain: `${row.answer ? 'True' : 'False'}. ${row.explain}` });
    } else if (type === 'spot') {
      add({ target: 'mixed', prompt: row.prompt ?? 'One line has a mistake. Find it.', title: row.title, options: row.lines, answer: 'abcdef'[row.wrong - 1], explain: row.explain });
    } else if (type === 'lineup') {
      add({ core: false, target: 'mixed', title: row.title, lines: row.lines.map(([who, text]) => ({ who, text })), explain: 'The whole talk is in the right order.' });
    } else if (type === 'write') {
      add({ core: false, type: 'cloze', write: true, target: 'mixed', title: row.title, layout: 'list', lines: row.rows.map(() => ({ text: '___' })), cues: row.rows.map((r) => r[0]), answers: row.rows.map((r) => r[1]), also: row.rows.map((r) => r.slice(2)), pool: row.rows.map((r) => r[1]), explain: row.rows.map((r) => r[1]).join(' ') });
    } else if (type === 'cloze') {
      set.clozes(`${bank}-new`, [{ ...row, hint }], hint);
      Object.assign(set.list.at(-1), { bank, level });
    } else throw new Error(`Unknown type ${type}`);
  }
  return set.list;
}

export function applyRound2(number, data, texts = {}) {
  const dir = new URL('./round2/', import.meta.url);
  const parts = (existsSync(dir) ? readdirSync(dir) : []).filter((f) => f.startsWith(`week-0${number}`) && f.endsWith('.json') && new RegExp(process.env.ROUND2_ONLY || '.').test(f)).sort()
    .map((f) => ({ f, ...JSON.parse(readFileSync(new URL(f, dir), 'utf8')) }));
  const fixes = {};
  for (const p of parts) for (const [id, f] of Object.entries(p.fixes ?? {})) {
    // The first part (a-errors) only repairs; a later part may write the whole question again.
    if (fixes[id] && !fixes[id].first) throw new Error(`${p.f}: ${id} is corrected twice`);
    fixes[id] = /a-errors/.test(p.f) ? { ...f, first: true } : f;
  }
  const unused = new Set(Object.keys(fixes));
  const cards = { ...data.cards, ...curly(Object.assign({}, ...parts.map((p) => p.cards ?? {}))) };
  const merge = MERGE[number] ?? {};
  const typedOff = new Set(data.banks.filter((b) => b.typed === false).map((b) => b.id));
  let questions = data.questions.flatMap((q) => {
    const f = fixes[q.id];
    if (!f) return [q];
    unused.delete(q.id);
    if (plain(signature(q)) !== plain(f.was)) throw new Error(`${q.id}: written for “${f.was}”, but the question is “${signature(q)}”`);
    if (f.delete) return [];
    if (f.cloze) {
      const set = createSet('x');
      set.clozes('x', [{ ...f.cloze, hint: f.hint ?? q.hint }], '');
      const { id, v, bank, core, level, ...fresh } = set.list[0];
      return [{ ...Object.fromEntries(Object.entries(q).filter(([k]) => ['id', 'bank', 'core'].includes(k))), v: (q.v ?? 1) + 1, level: f.level ?? q.level, ...fresh }];
    }
    const curlyWeek = (q.explain + q.hint).includes('’') || number > 1;
    const out = fixQuestion(q, curlyWeek ? curly(f) : f);
    // A new sentence never keeps the explanation of the old one.
    if (!f.explain && (f.prompt || f.text || f.options || f.pool || f.lines) && ['mcq', 'reading', 'fill', 'dialogue'].includes(q.type)) {
      const right = q.type === 'fill' ? out.answers[0] : out.options['abcd'.indexOf(out.answer)];
      const place = q.type === 'fill' ? out.text : q.type === 'dialogue' ? out.lines.find((l) => l.text.includes('___'))?.text : out.prompt;
      out.explain = place?.includes('___') ? place.replace('___', right) : right;
    }
    if (q.type === 'jumbled' && f.sentence && !f.prompt) delete out.prompt;
    if (f.level) out.level = f.level;
    if (f.statement || f.from || f.sentence || f.lines || f.prompt || f.text) out.target = f.target ?? (['affirmative', 'negative', 'question'].includes(q.target) ? targetOf(out.type === 'fill' || out.type === 'mcq' ? out.explain : out.answers?.[0] ? (out.end ? out.answers[0] + out.end : out.answers[0]) : out.explain) : q.target);
    return [out];
  });
  const passages = structuredClone(texts);
  for (const p of parts) for (const [id, f] of Object.entries(p.passages ?? {})) questions = renewPassage(number, questions, passages, id, f);
  if (unused.size) throw new Error(`Round 2, week ${number}: no question for ${[...unused].join(', ')}`);
  questions.push(...build(`w${number}`, parts.flatMap((p) => p.add ?? [])));
  questions = questions.map((q) => {
    const bank = q.bank || q.type;
    const out = merge[bank] ? { ...placeFirst(q), bank: merge[bank] } : { ...placeFirst(q) };
    // Weeks 1–3 have questions without a bank: they are named after their type and always count in the Challenge.
    if (merge[bank] && !q.bank) out.core = true;
    if (q.type === 'cloze' && typedOff.has(bank) && !q.write) out.typed = false;
    if (q.type === 'change' && !q.extra) { const extra = extraCards(q); if (extra.length) Object.assign(out, { extra, v: (q.v ?? 1) + 1 }); }
    return out;
  });
  const has = (id) => questions.some((q) => (q.bank || q.type) === id);
  let banks = data.banks.filter((b) => !merge[b.id]).map((b) => {
    const out = { ...b, ...(RENAME[number]?.[b.id] ?? {}) };
    if (out.unit === 'text' && b.typed === false) delete out.typed; // the question itself says if it can be written
    return out;
  });
  // new activities stand next to the activity they belong to
  const topics = number < 4 ? [''] : [...new Set(banks.map((b) => b.group))].map((g) => `${g}-`);
  for (const t of topics) {
    for (const [id, [title, instruction, description, type, extra]] of Object.entries(NEW)) {
      const full = t + id;
      if (!has(full)) continue;
      const near = [t + AFTER[id], `${t}fix`, `${t}text`, `${t}story`].map((x) => banks.findIndex((b) => b.id === x)).find((i) => i >= 0);
      const at = near ?? banks.findLastIndex((b) => `${b.group}-` === t);
      banks.splice(at + 1, 0, { id: full, title, instruction, description, group: banks[at].group, type, ...extra, ...(RENAME[number]?.[full] ?? {}) });
    }
  }
  banks = banks.filter((b) => has(b.id));
  const n = {};
  banks = banks.map(({ id, letter, expected, ...b }) => {
    n[b.group] = (n[b.group] ?? -1) + 1;
    return { id, letter: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[n[b.group]], ...b, expected: questions.filter((q) => (q.bank || q.type) === id).length };
  });
  const unknown = questions.filter((q) => !banks.some((b) => b.id === (q.bank || q.type))).map((q) => q.id);
  if (unknown.length) throw new Error(`No activity for ${unknown.slice(0, 5).join(', ')}`);
  return { ...data, questions: american(questions), cards: american(cards), banks, passages: american(passages) };
}
