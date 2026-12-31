// Writes site/data/weeks/week-01/{week,questions}.json: the first questions (week1/*.json) + corrections + new activities.
import { readFileSync, writeFileSync } from 'node:fs';
import * as FILL from './week1-fill.mjs';
import { addFill } from './more-fill.mjs';
import { applyFixes } from './fixes.mjs';
import { applyRound2, american } from './round2.mjs';

const read = (name) => JSON.parse(readFileSync(new URL(`./week1/${name}.json`, import.meta.url), 'utf8'));
const first = read('questions');
const { week, passages: texts, cards: fixedCards, questions: fixed } = applyFixes(1, { week: read('week'), questions: first.questions, cards: first.cards, passages: first.passages });
const { groups, banks, questions, cards, passages } = applyRound2(1, addFill('w1', { banks: first.banks, questions: fixed, cards: fixedCards }, FILL), texts);
const dir = new URL('../../site/data/weeks/week-01/', import.meta.url);
writeFileSync(new URL('week.json', dir), JSON.stringify(american(week), null, 2) + '\n');
writeFileSync(new URL('questions.json', dir), JSON.stringify({ weekId: first.weekId, contentVersion: first.contentVersion, groups, banks, cards, passages: american(passages), questions }, null, 2) + '\n');
console.log(`week-01: ${questions.length} questions, ${banks.length} activities`);
