// Runs all end-to-end tests in six processes at the same time and joins their results.
// Every block of tests in run-e2e.mjs has its own browser context, so the blocks do not depend on each other.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, rmSync, mkdirSync, readdirSync } from 'node:fs';

const PARTS = 6;
rmSync('tests/.tmp', { recursive: true, force: true });
mkdirSync('tests/.tmp/claims', { recursive: true });
const parts = Array.from({ length: PARTS }, (_, i) => i + 1);
const codes = await Promise.all(parts.map((n) => new Promise((done) => {
  const child = spawn(process.execPath, ['tests/e2e/run-e2e.mjs'], { env: { ...process.env, E2E_PART: `${n}/${PARTS}` } });
  let out = '';
  for (const s of [child.stdout, child.stderr]) s.on('data', (d) => { out += d; });
  child.on('close', (code) => { console.log(`\n--- part ${n} ---\n${out}`); done(code); });
})));
let runs;
try {
  runs = parts.map((n) => JSON.parse(readFileSync(`tests/.tmp/part-${n}/results.json`, 'utf8')));
} catch (e) {
  console.error(`A part stopped before the end: ${e.message}`);
  process.exit(1);
}
// Every block must have been taken by somebody: a lost block would hide tests.
const blocks = (readFileSync('tests/e2e/run-e2e.mjs', 'utf8').match(/^if \(mine\(\)\) \{$/gm) || []).length + 5 + 4; // + 5 screen sizes, + 4 weeks in the whole-text loop
if (readdirSync('tests/.tmp/claims').length !== blocks) {
  console.error(`Only ${readdirSync('tests/.tmp/claims').length} of ${blocks} blocks ran.`);
  process.exit(1);
}
const results = runs.flatMap((r) => r.results);
const count = (s) => results.filter((r) => r.status === s).length;
const [pass, fail, skip] = [count('pass'), count('fail'), count('skip')];
const date = new Date().toISOString();
writeFileSync('tests/e2e/results.json', JSON.stringify({ date, env: runs[0].env, pass, fail, results }, null, 2));
const cell = (v) => String(v).replace(/\|/g, '/').slice(0, 160);
writeFileSync('tests/e2e/E2E_RESULTS.md', ['# E2E results (generated)', '', `Date: ${date}`, '', `Environment: ${runs[0].env}`, '', `**${pass} passed, ${fail} failed, ${skip} skipped**`, '',
  '| Area | Test | Expected | Actual | Result |', '|---|---|---|---|---|',
  ...results.map((r) => `| ${r.area} | ${r.name} | ${cell(r.expected)} | ${cell(r.actual)} | ${r.status.toUpperCase()} |`), ''].join('\n'));
console.log(`\nTOTAL: ${pass} passed, ${fail} failed, ${skip} skipped`);
process.exit(fail || codes.some(Boolean) ? 1 : 0);
