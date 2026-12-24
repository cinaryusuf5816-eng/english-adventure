import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { harder, withPronoun } from '../../scripts/content/topic-kit.mjs';
import { noteLines } from '../../site/js/views/notebook-page.js';

test('harder: a coin toss becomes meaning + form', () => {
  const q = harder({ id: 'x', type: 'mcq', bank: 'should-gap', prompt: 'Mia is tired. She ___ go to bed.', options: ['should', 'shouldn’t'], answer: 'a' });
  assert.deepEqual(q.options, ['should go', 'shouldn’t go', 'should goes']);
  assert.equal(q.prompt, 'Mia is tired. She ___ to bed.');
  assert.equal(q.answer, 'a');
  const f = harder({ id: 'y', type: 'fill', text: 'We ___ wear uniforms.', pool: ['have to', 'has to'], answers: ['have to'] });
  assert.deepEqual(f.answers, ['have to wear']);
  assert.ok(f.pool.includes('have to wears'));
});

test('withPronoun: no “My brother … My brother …”', () => {
  assert.equal(withPronoun('My brother is always tired. My brother **should** sleep.'), 'My brother is always tired. He **should** sleep.');
  assert.equal(withPronoun('It is a rule. Leo ___ wear a tie.'), 'It is a rule. Leo ___ wear a tie.');
  assert.equal(withPronoun('Ana helps Mia. Mia ___ smile.'), 'Ana helps Mia. Mia ___ smile.');
});

test('every lesson example of every week becomes notebook lines', () => {
  const dir = new URL('../../site/data/weeks/', import.meta.url);
  for (const id of readdirSync(dir).filter((x) => /^week-\d\d$/.test(x))) {
    const week = JSON.parse(readFileSync(new URL(`${id}/week.json`, dir)));
    for (const t of week.learn) for (const ex of t.examples) {
      const line = noteLines(ex, week);
      assert.ok(line.text || (line.q && line.a) || line.rows?.length, `${id} ${t.id}`);
      assert.ok(!/undefined|\*\*\*\*/.test(JSON.stringify(line)), `${id} ${t.id}: ${JSON.stringify(line)}`);
    }
  }
});
