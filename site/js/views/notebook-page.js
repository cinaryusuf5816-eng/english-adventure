// Learn as one open notebook: rule, notes and examples on one spread, for teaching at the board.
import { h, picture, button, rich, plain, clock, calendar, icon } from '../ui.js';
import { buildHash, go } from '../router.js';
import { screen, weekBar, listenButton } from './common.js';
import { grammarOf } from '../core/tense.js';
import { markDone } from '../progress.js';
import { readJSON, writeJSON, storageKey } from '../storage.js';

const KEY_ROLES = new Set(['helper', 'often', 'end', 'wh']);

/** Text of one Change Machine step, with the important blocks in **bold**. */
function markedStep(step, stepText) {
  return stepText({ ...step, blocks: step.blocks.map((x) => (KEY_ROLES.has(x.role) && x.t.trim() ? { ...x, t: `**${x.t}**` } : x)) })
    .replace(/\*\* \*\*/g, ' ').replace(/'/g, '’');
}

/** Every kind of lesson example → plain notebook lines. */
export function noteLines(ex, week) {
  if (ex.machine) {
    const sw = week.games.sentenceSwitch;
    const { machineSteps, stepText } = grammarOf(week);
    const subject = sw.subjects.find((s) => s.id === ex.machine.subject);
    const verb = sw.verbs.find((v) => v.id === ex.machine.verb);
    const steps = machineSteps(subject, verb, ex.machine.to);
    if (ex.machine.to === 'all') return { rows: steps.map((x) => markedStep(x, stepText)), rowLabels: steps.map((x) => x.label) };
    const last = steps[steps.length - 1];
    if (last.label === 'A') return { q: markedStep(steps[steps.length - 2], stepText), a: markedStep(last, stepText) };
    const first = stepText(steps[0]).replace(/'/g, '’');
    const text = markedStep(last, stepText);
    // play → is playing starts from the base verb: that step is not a sentence.
    return first === plain(text) || ex.machine.to === 'positive-ing' ? { text } : { from: first, text };
  }
  return ex;
}

function exampleItem(raw, week) {
  const ex = noteLines(raw, week);
  const li = h('li', { class: 'nb-ex' });
  if (ex.rows) {
    const labels = ex.rowLabels || ['+', '−', '?'];
    li.append(h('div', { class: 'nb-rows' }, ex.rows.map((r, i) => h('p', {}, h('span', { class: 'nb-tag' }, labels[i]), rich(r)))));
  } else if (ex.q) {
    li.append(h('p', { class: 'nb-q' }, ex.qSpeaker ? h('span', { class: 'nb-who' }, `${ex.qSpeaker}: `) : null, rich(ex.q)),
      h('p', { class: 'nb-a' }, h('span', { 'aria-hidden': 'true' }, '→ '), ex.aSpeaker ? h('span', { class: 'nb-who' }, `${ex.aSpeaker}: `) : null, rich(ex.a)));
  } else {
    if (ex.from) li.append(h('p', { class: 'nb-from' }, rich(ex.from), h('span', { 'aria-hidden': 'true' }, ' →')));
    li.append(h('p', {}, ex.speaker ? h('span', { class: 'nb-who' }, `${ex.speaker}: `) : null, rich(ex.text)));
  }
  if (ex.time) li.append(clock(ex.time));
  if (ex.calendar) li.append(calendar(ex.calendar));
  const small = [ex.label, ex.note].filter(Boolean).join(' · ');
  if (small) li.append(h('p', { class: 'nb-small' }, small));
  return li;
}

const block = (title, ...content) => h('section', { class: 'nb-block' }, h('h2', { class: 'nb-h' }, title), ...content);

function practiceItem(p, onRight) {
  const feedback = h('p', { class: 'nb-feedback', role: 'status' });
  const right = p.answer.charCodeAt(0) - 97;
  const opts = h('div', { class: 'nb-options', role: 'group', 'aria-label': 'Answers' }, p.options.map((text, i) => {
    const b = button(text, { kind: 'option' });
    b.addEventListener('click', () => {
      opts.querySelectorAll('.btn').forEach((x) => x.classList.remove('is-wrong'));
      const ok = i === right;
      b.classList.add(ok ? 'is-right' : 'is-wrong');
      feedback.replaceChildren(icon(ok ? 'check' : 'bulb'), h('span', {}, ok ? p.explain : 'Look at the notes and try again.'));
      feedback.classList.toggle('is-right', ok);
      if (ok) {
        opts.querySelectorAll('.btn').forEach((x) => { x.disabled = true; });
        onRight();
      }
    });
    return b;
  }));
  return h('li', { class: 'nb-try' }, h('p', {}, p.prompt), p.time ? clock(p.time) : null, p.calendar ? calendar(p.calendar) : null, opts, feedback);
}

export function renderNotebookPage(ctx, topics, tIndex) {
  const { week } = ctx.week;
  const topic = topics[tIndex];
  const notes = topic.notes || {};
  const group = (week.learnGroups || []).find((g) => g.id === topic.group);
  const done = () => markDone(week.id, 'learn', topic.id);
  const hrefOf = (step, t = topic) => buildHash(['week', week.id, 'learn', t.id, step]);
  const open = (t) => go(['week', week.id, 'learn', t.id, 'notes']);

  const sentences = topic.examples.filter((ex) => !(ex.q || (ex.machine && noteLines(ex, week).q)));
  const talks = topic.examples.filter((ex) => !sentences.includes(ex));
  const list = (items) => h('ol', { class: 'nb-list' }, items.map((ex) => exampleItem(ex, week)));

  // ---- left page: the rule and the notes
  const left = h('div', { class: 'nb-page nb-left' },
    h('header', { class: 'nb-title' },
      h('p', { class: 'nb-date' }, `${group ? `${group.title} · ` : ''}Lesson ${tIndex + 1} of ${topics.length}`),
      h('h1', {}, topic.title)),
    h('div', { class: 'nb-top' },
      h('p', { class: 'nb-rule' }, rich(topic.rule)),
      topic.image ? picture(ctx.week.image(topic.image), { className: 'nb-pic', eager: true, sizes: '(max-width: 860px) 60vw, 22vw' }) : null),
    notes.when ? block('When?', h('ul', { class: 'nb-when' }, notes.when.map((t) => h('li', {}, rich(t))))) : null,
    notes.table ? block('How?', h('div', { class: 'nb-table-wrap' }, h('table', { class: 'nb-table' },
      h('thead', {}, h('tr', {}, notes.table.head.map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, notes.table.rows.map((r) => h('tr', {}, r.map((t) => h('td', {}, rich(t))))))))) : null,
    topic.groups ? block('Word groups', h('div', { class: 'nb-groups' }, topic.groups.map((g) => h('div', {}, h('h3', {}, g.label), h('p', {}, g.words.join(', ')))))) : null,
    notes.watch?.length ? block('Watch out!', h('ul', { class: 'nb-watch' }, notes.watch.map(([wrong, right]) => h('li', {},
      h('p', { class: 'is-no' }, h('span', { class: 'nb-mark', role: 'img', 'aria-label': 'Wrong' }, '✗'), h('span', {}, rich(wrong))),
      h('p', { class: 'is-yes' }, h('span', { class: 'nb-mark', role: 'img', 'aria-label': 'Right' }, '✓'), h('span', {}, rich(right))))))) : null,
    notes.tip ? h('p', { class: 'nb-tip' }, h('strong', { class: 'nb-tip-t' }, 'Tip'), ' ', rich(notes.tip)) : null);

  // Pictures of the examples without their sentences: the class says them.
  const looks = [...new Map([...topic.examples].filter((ex) => ex.image && ex.image !== topic.image).map((ex) => [ex.image, ex])).values()].slice(0, 6);

  // ---- right page: the examples
  const right = h('div', { class: 'nb-page nb-right' },
    sentences.length ? block('Examples', list(sentences)) : null,
    talks.length ? block('Ask and answer', list(talks)) : null,
    notes.more?.length ? block('More ways to say it', h('ul', { class: 'nb-list nb-more' }, notes.more.map((t) => h('li', { class: 'nb-ex' }, h('p', {}, rich(t)))))) : null,
    looks.length > 1 ? block('Look and say', h('div', { class: 'nb-looks' }, looks.map((ex) => picture(ctx.week.image(ex.image), { className: 'nb-look', sizes: '(max-width: 860px) 30vw, 13vw' })))) : null);

  // ---- under the notes: try it + my own notes (saved in this browser)
  const noteKey = storageKey(week.id, 'my-notes', topic.id);
  const area = h('textarea', { class: 'nb-mine', rows: '5', 'aria-label': 'My notes', placeholder: 'Write your own sentences here.', spellcheck: 'false' });
  area.value = readJSON(noteKey, '') || '';
  area.addEventListener('input', () => writeJSON(noteKey, area.value));
  const bottom = h('div', { class: 'nb-bottom' },
    block('Your turn', h('ol', { class: 'nb-tries' }, topic.practice.map((p) => practiceItem(p, done)))),
    block('My notes', area));

  const page = h('article', { class: 'nb-spread' }, left, right, bottom);

  // ---- hide the key words: the class says them, then taps to check
  const words = [...right.querySelectorAll('.hl')];
  const hide = button('Hide the key words', { icon: 'eyeOff', attrs: { 'aria-pressed': 'false' } });
  const flip = (e) => {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    e.currentTarget.classList.toggle('is-covered');
    label(e.currentTarget);
  };
  const label = (w) => (w.classList.contains('is-covered') ? w.setAttribute('aria-label', 'Hidden word. Press to show.') : w.removeAttribute('aria-label'));
  hide.addEventListener('click', () => {
    const on = hide.getAttribute('aria-pressed') !== 'true';
    hide.setAttribute('aria-pressed', String(on));
    hide.querySelector('.btn-label').textContent = on ? 'Show the key words' : 'Hide the key words';
    for (const w of words) {
      w.classList.toggle('is-covered', on);
      w.classList.toggle('is-cover', on);
      for (const ev of ['click', 'keydown']) w[on ? 'addEventListener' : 'removeEventListener'](ev, flip);
      if (on) { w.setAttribute('role', 'button'); w.setAttribute('tabindex', '0'); } else { w.removeAttribute('role'); w.removeAttribute('tabindex'); }
      label(w);
    }
  });
  hide.disabled = !words.length;

  const prev = topics[tIndex - 1];
  const next = topics[tIndex + 1];
  ctx.listen(document, 'keydown', (e) => {
    if (e.target.closest && e.target.closest('input, textarea, select, dialog')) return;
    if (e.key === 'ArrowRight' && next) open(next);
    if (e.key === 'ArrowLeft' && prev) open(prev);
  });

  return screen(topic.title, weekBar(ctx, 'learn'),
    h('div', { class: 'nb-tools no-print' },
      h('a', { class: 'btn btn-ghost', href: buildHash(['week', week.id, 'learn']) }, icon('grid'), h('span', { class: 'btn-label' }, 'All lessons')),
      h('a', { class: 'btn btn-secondary', href: hrefOf('1') }, icon('next'), h('span', { class: 'btn-label' }, 'Step by step')),
      hide,
      listenButton(ctx, () => [plain(topic.rule), ...topic.examples.map((ex) => { const x = noteLines(ex, week); return x.rows ? x.rows.map(plain).join(' ') : x.q ? `${plain(x.q)} ${plain(x.a)}` : plain(x.text); })].join(' ')),
      button('Print', { icon: 'note', kind: 'ghost', onClick: () => window.print() })),
    page,
    h('div', { class: 'step-nav no-print' },
      button('Previous lesson', { icon: 'prev', onClick: () => open(prev), attrs: { disabled: !prev } }),
      next
        ? button('Next lesson', { icon: 'next', kind: 'primary', onClick: () => { done(); open(next); } })
        : button('Practise now', { icon: 'practise', kind: 'gold', onClick: () => { done(); go(['week', week.id, 'practise']); } })));
}
