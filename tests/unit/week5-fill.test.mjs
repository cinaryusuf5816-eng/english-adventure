import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createSet } from '../../scripts/content/topic-kit.mjs';
import { FILLS } from '../../scripts/content/week5-fill.mjs';

const data = JSON.parse(readFileSync(new URL('../../site/data/weeks/week-05/questions.json', import.meta.url)));
const clozes = data.questions.filter((q) => q.type === 'cloze');
const plain = (q) => {
  let i = 0;
  return (q.lines ? q.lines.map((l) => l.text).join(' ') : q.text).replace(/___/g, () => q.answers[i++]);
};
const group = (q) => data.banks.find((b) => b.id === q.bank).group;

test('clozes: gaps, cues and the word box come from [answer|cue]', () => {
  const s = createSet('x');
  s.clozes('b', [{ title: 'T', talk: [['Mia', '[Can you swim|you / swim]?'], ['Sam', "Yes, [I can|✓]."]], extra: ["can't"] }], 'h');
  const [q] = s.list;
  assert.deepEqual(q.answers, ['Can you swim', 'I can']);
  assert.deepEqual(q.cues, ['you / swim', '✓']);
  assert.deepEqual(q.pool, ['Can you swim', 'I can', 'can’t']);
  assert.equal(q.lines[0].text, '___?');
  assert.equal(q.core, false);
});

test('topics stay apart in the new texts', () => {
  const never = { can: /\b(have|has) to\b/i, have: /\b(can|can’t)\b|(don’t|doesn’t) have to/i, dont: /\bcan’t\b/i };
  for (const q of clozes) {
    const no = never[group(q)];
    if (!no) continue;
    const card = q.card ? JSON.stringify(data.cards[q.card]) : '';
    assert.ok(!no.test(`${plain(q)} ${q.pool.join(' ')} ${card}`), `${q.id}: ${q.title}`);
  }
});

test('grammar of every filled text: has to with one person, base verb after it', () => {
  for (const q of clozes) {
    const t = plain(q);
    assert.ok(!/\b(I|You|We|They|you|we|they) (has|doesn’t) /.test(t), `${q.id}: ${t}`);
    assert.ok(!/(?<!does )\b(he|she|it) (have|don’t) /i.test(t), `${q.id}: ${t}`);
    assert.ok(!/\bcans\b|can’t to |has to \w+s\b(?<!(pass|discuss|guess|as|us))/.test(t), `${q.id}: ${t}`);
    assert.ok(!/undefined|\s{3}| [.,!?]/.test(t), `${q.id}: ${t}`);
  }
});

test('single gaps: three different cards, no sentence twice in the whole week', () => {
  const texts = data.questions.filter((q) => q.type === 'fill').map((q) => q.text);
  assert.equal(new Set(texts).size, texts.length);
  const others = new Set(data.questions.filter((q) => q.type === 'mcq').map((q) => q.prompt));
  for (const [bank, rows] of Object.entries(FILLS)) {
    const mine = data.questions.filter((q) => q.bank === bank);
    assert.ok(mine.length >= rows.length, bank);
    for (const q of mine) {
      assert.equal(new Set(q.pool).size, 3, q.id);
      assert.ok(!others.has(q.text), q.text);
    }
  }
});
