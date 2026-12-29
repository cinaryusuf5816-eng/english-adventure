// Adds the richer fill-in activities (weekN-fill.mjs) to a week without topics: Weeks 1–3.
import { createSet, curly } from './topic-kit.mjs';

const ROWS = {
  clues: ['Read the clue', 'Fill in the gap.', 'Think about the situation. Then find the missing words.', 'fill'],
  text: ['Fill the story', 'Read. Fill in the gaps.', 'Stories, notes and emails with many gaps and one word box.', 'cloze', { unit: 'text' }],
  talk: ['Finish the talk', 'Complete the conversation.', 'Questions, short answers and more. One word box for the whole talk.', 'cloze', { unit: 'talk' }],
  chart: ['Read the card and write', 'Read the card. Complete the sentences.', 'Find the facts in the card. Then fill in the sentences.', 'cloze', { unit: 'card' }],
  halves: ['Match the halves', 'Finish the sentences.', 'Which ending fits? Match the two halves.', 'cloze', { unit: 'set', typed: false }],
  who: ['Who or what is it?', 'Read the clues. Who or what is it?', 'Riddles about people, animals, places and things.', 'cloze', { unit: 'set', typed: false }]
};

/** The practice page shows the activities in three parts: sentences, whole texts, words. */
const GROUPS = [
  { id: 'sentences', title: 'Sentences', description: 'Choose, build, change and fix one sentence at a time.' },
  { id: 'texts', title: 'Stories and talks', description: 'Whole stories, conversations, cards and riddles.' },
  { id: 'words', title: 'Words', description: 'Words from the book and useful verbs.' }
];
const TEXTS = ['text', 'talk', 'chart', 'halves', 'who', 'decide', 'dialogue', 'reading'];
const SENTENCES = ['mcq', 'jumbled', 'fill', 'clues', 'change', 'fix'];
const groupOf = (id) => (SENTENCES.includes(id) ? 'sentences' : TEXTS.includes(id) ? 'texts' : 'words');

export function addFill(prefix, { banks, questions, cards }, { FILLS, BASES, CLOZES, CLOZE_HINTS, FILL_CARDS, WRITE = {} }) {
  const set = createSet(prefix);
  set.fills('clues', FILLS.clues.map((row, i) => [...row, BASES?.[i]]));
  for (const [bank, rows] of Object.entries(CLOZES)) set.clozes(bank, rows, CLOZE_HINTS[bank]);
  const fresh = Object.entries(ROWS).map(([id, [title, instruction, description, type, extra]]) => ({
    id, title, instruction, description, type, ...extra, ...(WRITE[id] === false ? { typed: false } : {}), expected: 0
  }));
  const at = banks.findIndex((b) => b.id === 'fill') + 1;
  const all = [...questions, ...set.list];
  const mixed = [...banks.slice(0, at), ...fresh, ...banks.slice(at)];
  const out = GROUPS.flatMap((g) => mixed.filter((b) => groupOf(b.id) === g.id).map((b, i) => {
    const { id, letter, expected, ...rest } = b;
    return { id, letter: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i], ...rest, group: g.id, expected: all.filter((q) => (q.bank || q.type) === id).length };
  }));
  return { groups: GROUPS, banks: out, questions: all, cards: { ...cards, ...curly(FILL_CARDS) } };
}
