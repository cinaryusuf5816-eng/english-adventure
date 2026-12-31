// Corrections that came out of the full review of every question (December 2026).
// fixes/week-0N.json: { questionId: { was, …new values } }. `was` is the old sentence: if a question list
// changes and an id now means another question, the build stops instead of correcting the wrong one.
import { readFileSync, existsSync } from 'node:fs';

const curly = (v) => (typeof v === 'string' ? v.replace(/'/g, '’') : v);
const plain = (t) => String(t ?? '').replace(/’/g, "'").replace(/[.?!]$/, '').trim();
const list = (v) => (Array.isArray(v) ? v : v === undefined ? [] : [v]);

/** The text that identifies a question. */
export const signature = (q) => ({
  mcq: () => q.prompt, fill: () => q.text, jumbled: () => q.answers[0], change: () => q.from, fix: () => q.words.join(' '),
  decide: () => q.statement, dialogue: () => q.lines.map((l) => l.text).join(' / '), reading: () => q.prompt, cloze: () => q.title, spot: () => `${q.title} ${q.options.join(" ")}`, lineup: () => `${q.title} ${q.lines.map((l) => l.text).join(" ")}`
})[q.type]();

/** Right answer first → shuffled in a fixed way (by the number in the id). */
function place(id, [right, ...wrongs]) {
  const options = [...wrongs];
  const at = Number(id.match(/(\d+)$/)?.[1] ?? 0) % (options.length + 1);
  options.splice(at, 0, right);
  return { options, answer: 'abcd'[at] };
}
const letterAt = (l) => l.charCodeAt(0) - 97;

export function fixQuestion(q, f) {
  const out = { ...q, v: (q.v ?? 1) + 1 };
  const old = { right: q.options?.[letterAt(q.answer)] ?? q.answers?.[0] };
  const stem = f.prompt ?? f.text ?? f.question;
  const pool = f.options ?? f.pool;
  if (f.hint) out.hint = f.hint;
  if (f.image !== undefined) { if (f.image) out.image = f.image; else delete out.image; }
  if (f.target) out.target = f.target;
  const filled = (text, right) => text.replace('___', right);
  let auto;
  if (q.type === 'mcq' || q.type === 'reading') {
    if (stem) out.prompt = stem;
    if (pool) Object.assign(out, place(q.id, pool));
    const right = out.options[letterAt(out.answer)];
    if (out.prompt.includes('___')) auto = filled(out.prompt, right);
    else if (right !== old.right) auto = right;
  } else if (q.type === 'fill') {
    if (stem) out.text = stem;
    if (pool) { out.pool = pool; if (!q.answers.some((a) => plain(a) === plain(pool[0]))) out.answers = [pool[0]]; }
    if (f.cue !== undefined) { if (f.cue) out.base = f.cue; else delete out.base; }
    out.answers = [...out.answers, ...list(f.addAnswer)];
    auto = filled(out.text, out.answers[0]);
  } else if (q.type === 'jumbled') {
    if (stem) out.prompt = stem;
    if (f.sentence) {
      const end = /[.?!]$/.test(f.sentence) ? f.sentence.at(-1) : q.end;
      const text = f.sentence.replace(/[.?!]$/, '');
      Object.assign(out, { tokens: text.split(' '), end, answers: [text] });
      auto = text + end;
    }
    out.answers = [...out.answers, ...list(f.addAnswer).map((a) => a.replace(/[.?!]$/, ''))];
  } else if (q.type === 'change') {
    if (f.from) out.from = f.from;
    if (f.cue ?? f.prompt) out.cue = f.cue ?? f.prompt;
    if (f.sentence) { out.answers = [f.sentence]; auto = f.sentence; }
    out.answers = [...out.answers, ...list(f.addAnswer)];
  } else if (q.type === 'fix') {
    if (f.sentence) {
      const words = f.sentence.split(' ');
      const at = words.findIndex((w) => plain(w.replace(/[,”]$/, '')) === plain(f.rightWord));
      if (at < 0) throw new Error(`${q.id}: “${f.rightWord}” is not in “${f.sentence}”`);
      out.explain = f.sentence;
      const good = words[at].replace(/[.?!,]$/, '');
      words[at] = f.wrongWord.replace(/[.?!,]$/, '') + words[at].slice(good.length);
      Object.assign(out, { words, wrong: at });
      const p = place(q.id, pool ?? [good, ...q.fixes.filter((x, i) => i !== letterAt(q.fix) && plain(x) !== plain(good) && plain(x) !== plain(f.wrongWord))]);
      Object.assign(out, { fixes: p.options, fix: p.answer });
      auto = f.sentence;
    } else if (pool) {
      const p = place(q.id, pool);
      if (plain(pool[0]) !== plain(q.fixes[letterAt(q.fix)])) throw new Error(`${q.id}: the right word changes from ${q.fixes[letterAt(q.fix)]} to ${pool[0]}`);
      Object.assign(out, { fixes: p.options, fix: p.answer });
    }
  } else if (q.type === 'decide') {
    if (f.statement) out.statement = f.statement;
    if (typeof f.answer === 'boolean') out.answer = f.answer;
  } else if (q.type === 'dialogue') {
    if (f.lines) out.lines = f.lines.map(([who, text]) => ({ who, text }));
    if (pool) Object.assign(out, place(q.id, pool));
    const gap = out.lines.find((l) => l.text.includes('___'));
    const right = out.options[letterAt(out.answer)];
    if (f.lines || right !== old.right) auto = gap ? filled(gap.text, right) : right;
  }
  // An explanation that was only the finished sentence follows the new sentence.
  if (f.explain) out.explain = f.explain;
  else if (auto && (f.sentence || stem || pool || f.lines)) {
    const before = q.type === 'fill' ? filled(q.text, q.answers[0]) : q.prompt?.includes('___') ? filled(q.prompt, old.right) : null;
    if (before === null || plain(before) === plain(q.explain)) out.explain = auto;
  }
  return out;
}

/** data: { questions, cards, passages, week }. Returns the corrected questions, passages and week. */
export function applyFixes(number, data) {
  const file = new URL(`./fixes/week-0${number}.json`, import.meta.url);
  if (!existsSync(file)) return data;
  const { questions: fixes = {}, passages: lines = [], games = {}, learn = {}, cards = {}, speaking = {} } = JSON.parse(readFileSync(file, 'utf8'));
  const unused = new Set(Object.keys(fixes));
  const useCurly = number > 1;
  const nice = (v) => (Array.isArray(v) ? v.map(nice) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, nice(x)])) : useCurly ? curly(v) : v);
  const questions = data.questions.flatMap((q) => {
    const f = fixes[q.id];
    if (!f) return [q];
    unused.delete(q.id);
    if (plain(signature(q)) !== plain(f.was)) throw new Error(`${q.id}: the correction was written for “${f.was}”, but the question is now “${signature(q)}”`);
    return f.delete ? [] : [fixQuestion(q, q.explain.includes('’') || q.hint.includes('’') ? nice(f) : f)];
  });
  if (unused.size) throw new Error(`Corrections without a question: ${[...unused].join(', ')}`);
  const passages = structuredClone(data.passages);
  for (const [id, from, to] of lines) {
    const p = passages[id];
    const at = [from, curly(from), from.replace(/’/g, "'")].find((t) => p.text.includes(t));
    if (!at) throw new Error(`Passage ${id}: “${from}” not found`);
    p.text = p.text.replace(at, at.includes("'") && !at.includes('’') ? to.replace(/’/g, "'") : to);
  }
  const week = structuredClone(data.week);
  const patch = (target, f) => {
    for (const [k, v] of Object.entries(f)) {
      if (k === 'options') { const p = place(`x${f.n ?? 1}`, v); Object.assign(target, p); } else if (k !== 'n' && k !== 'was') target[k] = v;
    }
  };
  for (const [id, f] of Object.entries(games)) { const [name, i] = id.split(':'); patch(week.games[name][i - 1], { n: Number(i), ...f }); }
  for (const [id, f] of Object.entries(learn)) { const [topic, i] = id.split(':'); patch(week.learn.find((t) => t.id === topic).practice[i - 1], { n: Number(i) + topic.length, ...f }); }
  for (const [i, f] of Object.entries(speaking)) Object.assign(week.speaking[i - 1], f);
  const allCards = structuredClone(data.cards);
  for (const [id, f] of Object.entries(cards)) Object.assign(allCards[id], f);
  return { questions, passages, cards: allCards, week };
}
