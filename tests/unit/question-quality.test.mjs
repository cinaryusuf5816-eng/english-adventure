// Rules from the review of every question (December 2026), so that the same weak spots do not come back.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { signature, fixQuestion } from '../../scripts/content/fixes.mjs';

const weeks = [1, 2, 3, 4, 5].map((n) => JSON.parse(readFileSync(new URL(`../../site/data/weeks/week-0${n}/questions.json`, import.meta.url))));
const all = weeks.flatMap((w) => w.questions);
const plain = (t) => String(t).replace(/’/g, "'").toLowerCase().replace(/[.?!,“”"]/g, '').trim();
const optionsOf = (q) => q.options ?? q.fixes ?? (q.type === 'fill' ? q.pool : null);
const rightOf = (q) => (q.options ? q.options['abcd'.indexOf(q.answer)] : q.type === 'fix' ? q.fixes['abcd'.indexOf(q.fix)] : q.answers?.[0]);

test('no coin toss: at least three choices, except Yes / No and True / False', () => {
  const two = all.filter((q) => optionsOf(q)?.length < 3 && !optionsOf(q).every((o) => /^(yes|no|true|false)\b/.test(plain(o)))).map((q) => q.id);
  assert.deepEqual(two, []);
});

test('a hint never says the answer (longer answers)', () => {
  // “… → have to · … → has to” shows both forms: that is a rule, not the answer.
  const said = all.filter((q) => !q.hint.includes(' · ') && ['mcq', 'fill', 'reading', 'dialogue'].includes(q.type) && plain(rightOf(q)).split(' ').length > 1 && plain(q.hint).includes(plain(rightOf(q)))).map((q) => `${q.id}: ${q.hint}`);
  assert.deepEqual(said, []);
});

test('no question twice in one week', () => {
  for (const w of weeks) {
    const seen = new Map();
    for (const q of w.questions) {
      const key = [q.type, plain(signature(q)), q.image ?? '', q.card ?? '', q.passage ?? '', (optionsOf(q) ?? q.answers ?? []).map(plain).sort().join('|')].join(' # ');
      assert.ok(!seen.has(key), `${w.weekId}: ${seen.get(key)} = ${q.id}`);
      seen.set(key, q.id);
    }
  }
});

test('the words of a sentence make every accepted answer', () => {
  const bag = (t) => plain(t).split(' ').sort().join(' ');
  for (const q of all.filter((x) => x.type === 'jumbled')) for (const a of q.answers) assert.equal(bag(a), bag(q.tokens.join(' ')), q.id);
});

test('a correction keeps answer, explanation and word cards together', () => {
  const fill = fixQuestion({ id: 'w1-x-001', type: 'fill', text: 'He ___ tea.', answers: ['drinks'], pool: ['drinks', 'drink'], hint: 'h', explain: 'He drinks tea.' }, { text: 'She ___ tea.', pool: ['makes', 'make', 'making'] });
  assert.deepEqual([fill.answers[0], fill.explain, fill.v], ['makes', 'She makes tea.', 2]);
  const fix = fixQuestion({ id: 'w1-x-002', type: 'fix', words: ['He', 'go', 'home.'], wrong: 1, fixes: ['goes', 'going'], fix: 'a', hint: 'h', explain: 'He goes home.' }, { sentence: 'She walks home.', wrongWord: 'walk', rightWord: 'walks', pool: ['walks', 'walking', 'to walk'] });
  assert.deepEqual([fix.words.join(' '), fix.fixes['abcd'.indexOf(fix.fix)], fix.explain], ['She walk home.', 'walks', 'She walks home.']);
});
