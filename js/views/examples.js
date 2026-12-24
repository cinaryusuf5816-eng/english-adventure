// Examples: picture cards → the Change Machine shows + / − / ? step by step.
import { h, picture, button, icon, rich } from '../ui.js';
import { buildHash, go } from '../router.js';
import { screen, weekBar, progressText, groupSections } from './common.js';
import { machineView, legend } from './machine.js';
import { grammarOf } from '../core/tense.js';
import { markDone } from '../progress.js';

export function renderExamples(ctx) {
  const { week } = ctx.week;
  const all = week.examples || [];
  const list = all.filter((ex) => !ex.text); // cards: these can change in the Change Machine
  const sw = week.games.sentenceSwitch;
  const { buildSentence, modes: MODES, examplesLead } = grammarOf(week);
  const subjectOf = (id) => sw.subjects.find((s) => s.id === id);
  // An example can bring its own action, so it does not have to be in the Sentence Switch list.
  const verbOf = (ex) => ex.action || sw.verbs.find((v) => v.id === ex.verb);
  const groupOf = (ex) => (week.exampleGroups || []).find((g) => g.id === ex.group);

  if (!ctx.route.example) {
    return screen('Examples', weekBar(ctx, 'examples'),
      h('header', { class: 'section-head' },
        h('h1', {}, 'Examples'),
        h('p', { class: 'lead' }, examplesLead || 'Choose a picture. Watch the sentence change: + → − → ?'),
        legend(week)),
      groupSections(week.exampleGroups, all, (items) => [h('div', { class: 'example-grid' }, items.filter((ex) => !ex.text).map((ex) => {
        const s = buildSentence(subjectOf(ex.subject), verbOf(ex), groupOf(ex)?.form || 'positive');
        return h('a', { class: `example-card${ex.image ? '' : ' no-pic'}`, href: buildHash(['week', week.id, 'examples', ex.id]) },
          ex.image ? picture(ctx.week.image(ex.image), { sizes: '(max-width: 760px) 46vw, 22vw' }) : null,
          h('span', { class: 'example-text' }, s.text),
          ex.note ? h('span', { class: 'example-note' }, ex.note) : null);
      })), sayList(items.filter((ex) => ex.text))]));
  }

  const idx = list.findIndex((x) => x.id === ctx.route.example);
  if (idx < 0) return screen('Examples', weekBar(ctx, 'examples'), h('section', { class: 'panel message' }, h('h1', {}, 'We could not find that example.'), h('a', { class: 'btn btn-primary', href: buildHash(['week', week.id, 'examples']) }, 'All examples')));
  const ex = list[idx];
  const subject = subjectOf(ex.subject);
  const verb = verbOf(ex);
  const group = groupOf(ex);
  const single = subject.person === 'single';
  const modes = MODES.filter((m) => (!group || group.modes.includes(m.id)) && (!m.singleOnly || single) && (!m.needs || verb[m.needs]));
  const mode = modes.find((m) => m.id === ctx.route.mode) || modes[0];

  const tabs = h('div', { class: 'mode-tabs', role: 'group', 'aria-label': 'Change' }, modes.map((m) =>
    h('a', { class: `mode-tab${m.id === mode.id ? ' is-active' : ''}`, href: buildHash(['week', week.id, 'examples', ex.id, m.id]), 'aria-current': m.id === mode.id ? 'true' : undefined },
      h('strong', {}, m.label), h('span', {}, m.name))));

  // examplesDirect (week file): the change in one step, + → −, without the small steps.
  const machine = machineView(ctx, { subject, verb, to: mode.id, direct: week.examplesDirect === true, onDone: () => markDone(week.id, 'examples', ex.id) });

  return screen('Examples', weekBar(ctx, 'examples'),
    h('header', { class: 'section-head learn-head' },
      h('p', { class: 'eyebrow' }, `${group ? `${group.title} · ` : ''}Example ${idx + 1} of ${list.length}`),
      h('h1', {}, 'Watch it change'),
      h('div', { class: 'head-tools' }, h('a', { class: 'btn btn-ghost', href: buildHash(['week', week.id, 'examples']) }, icon('grid'), h('span', { class: 'btn-label' }, 'All examples')))),
    h('section', { class: `lesson-stage machine-stage${ex.image ? '' : ' no-pic'}` },
      ex.image ? picture(ctx.week.image(ex.image), { className: 'stage-pic', eager: true, sizes: '(max-width: 760px) 92vw, 40vw' }) : null,
      h('div', { class: 'stage-side' }, tabs, ex.note ? h('p', { class: 'ex-note' }, ex.note) : null, machine)),
    h('div', { class: 'step-nav' },
      button('Previous', { icon: 'prev', onClick: () => go(['week', week.id, 'examples', list[idx - 1].id]), attrs: { disabled: idx === 0 } }),
      progressText(idx + 1, list.length, 'Example'),
      button('Next example', { icon: 'next', kind: 'primary', onClick: () => go(['week', week.id, 'examples', list[idx + 1].id]), attrs: { disabled: idx === list.length - 1 } })));
}

/** Free sentences with many different patterns, to read aloud and copy. */
function sayList(items) {
  if (!items.length) return null;
  return h('section', { class: 'say-list' }, h('h3', { class: 'nb-h' }, 'More ways to say it'), h('ul', {}, items.map((ex) => h('li', {}, rich(ex.text)))));
}
