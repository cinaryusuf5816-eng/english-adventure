// The second round of content: wrong cards, new kinds of questions, nothing left without an activity.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extraCards } from '../../scripts/content/round2.mjs';
import { checkText } from '../../site/js/core/answer-check.js';

const weeks = [1, 2, 3, 4, 5].map((n) => JSON.parse(readFileSync(new URL(`../../site/data/weeks/week-0${n}/questions.json`, import.meta.url))));
const all = weeks.flatMap((w) => w.questions);
const low = (t) => String(t).replace(/’/g, "'").replace(/[.?!]$/, '').toLowerCase();

test('“Change it” always has a wrong card, and a wrong card is never part of an answer', () => {
  assert.deepEqual(extraCards({ from: 'He plays football.', answers: ["He doesn't play football."] }).map(low), ["don't", 'plays']);
  for (const q of all.filter((x) => x.type === 'change')) {
    assert.ok(q.extra?.length >= 1, `${q.id}: no wrong card`);
    for (const x of q.extra) for (const a of q.answers) assert.ok(!low(a).split(' ').includes(low(x)), `${q.id}: ${x}`);
  }
});

test('find the mistake: 4–6 different lines, one of them wrong; order the talk: 4–7 different lines', () => {
  for (const q of all.filter((x) => x.type === 'spot')) {
    assert.ok(q.options.length >= 4 && q.options.length <= 6 && new Set(q.options).size === q.options.length, q.id);
    assert.ok(q.options['abcdef'.indexOf(q.answer)], q.id);
  }
  for (const q of all.filter((x) => x.type === 'lineup')) assert.ok(q.lines.length >= 4 && q.lines.length <= 7 && new Set(q.lines.map((l) => l.text)).size === q.lines.length, q.id);
});

test('write from notes: every note has a whole sentence, and another way to say it is checked, too', () => {
  for (const q of all.filter((x) => x.write)) {
    assert.equal(q.cues.length, q.answers.length, q.id);
    q.answers.forEach((a, i) => {
      assert.match(a, /^[A-Z0-9].*[.?!]$/, q.id);
      for (const other of q.also[i]) assert.equal(checkText(other, [a, ...q.also[i]]).correct, true, q.id);
    });
  }
});

test('every question belongs to an activity, and every activity has the right letter', () => {
  for (const w of weeks) {
    const ids = new Set(w.banks.map((b) => b.id));
    for (const q of w.questions) assert.ok(ids.has(q.bank || q.type), `${q.id}: ${q.bank}`);
    for (const g of w.groups) w.banks.filter((b) => b.group === g.id).forEach((b, i) => assert.equal(b.letter, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i], b.id));
  }
});
