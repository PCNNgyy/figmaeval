import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {assertRubric, snapshotRubric} from '../server/benchmark_protocol.mjs';
import {buildFixed20Prompt, normalizeFixed20Config} from '../server/fixed20_scale.mjs';
import fixedV4 from '../server/fixed_scales/fixed_v4.mjs';

const rubric = JSON.parse(fs.readFileSync(new URL('../benchmarks/rubrics/fixed-v4.json', import.meta.url), 'utf8'));

test('English frozen rubric agrees with executable definition and preserves the scoring contract', () => {
  assertRubric(rubric);
  assert.deepEqual(rubric, snapshotRubric());
  assert.doesNotMatch(JSON.stringify(rubric), /\p{Script=Han}/u);
  assert.equal(rubric.max, 53);
  assert.deepEqual(rubric.questions.map(q => q.key), [
    'A1','A2','A3','A4','B1','B2','B3','B4','B5','G1','G2',
    'D1','D2','D3','D4','E1','E2','F1','F2','F3','F4','F5'
  ]);
  assert.deepEqual(rubric.questions.filter(q => q.layer_only).map(q => q.key), ['G1', 'G2']);
});

test('English prompt requires all context fields and retains missing-layer and checkpoint guidance', () => {
  const config = normalizeFixed20Config({}, fixedV4);
  assert.throws(() => normalizeFixed20Config({prompt_template: config.prompt_template.replace('[SCREENSHOT_INVENTORY]', '')}, fixedV4), /占位符/);
  const prompt = buildFixed20Prompt(config.prompt_template, {
    query: 'Create a booking flow.', imageBlock: 'Screen 1: /tmp/booking.png',
    questions: fixedV4.questions, layerLabel: fixedV4.layer_label, layerHints: fixedV4.layer_hints,
    criteriaSummary: {score_100: 80}
  });
  assert.match(prompt, /mark G1~G2 as unjudgeable/);
  assert.match(prompt, /assign score 1/);
  assert.match(prompt, /scored 80 under a separate set/);
  assert.match(prompt, /G0 fails, the system sets the aggregate score to 0/);
  assert.match(prompt, /Screen 1: \/tmp\/booking.png/);
  assert.doesNotMatch(prompt, /\[(?:TASK_QUERY|SCREENSHOT_INVENTORY|CRITERION_LIST|LAYER_STRUCTURE|EXISTING_CHECKPOINT_SCORES)\]|\p{Script=Han}/u);
});

test('judge context CLI reads the English snapshot and fills every field with native layer evidence', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'english-rubric-'));
  try {
    const file = path.join(directory, 'input.json');
    fs.writeFileSync(file, JSON.stringify({
      query: 'Create a booking flow.', images: ['/tmp/booking.png'], gate_policy: 'required',
      layer_summary: {board_count: 1, boards: [{
        name: 'Booking', size: '1200×800', nodes: 5, max_depth: 3,
        texts: 2, images: 0, instances: 1, types: ['text×2'], names: ['Primary action']
      }]}
    }));
    const result = JSON.parse(execFileSync(process.execPath, [
      new URL('../scripts/harness-context.mjs', import.meta.url).pathname, 'judge', file
    ], {encoding: 'utf8'}));
    assert.match(result.prompt, /1 top-level frames/);
    assert.match(result.prompt, /5 descendants, maximum depth 3/);
    assert.match(result.prompt, /Example layer names: Primary action/);
    assert.match(result.prompt, /Screen 1: \/tmp\/booking.png/);
    assert.match(result.prompt, /F5 ｜ Visual Presentation/);
    assert.doesNotMatch(result.prompt, /\[(?:TASK_QUERY|SCREENSHOT_INVENTORY|CRITERION_LIST|LAYER_STRUCTURE|EXISTING_CHECKPOINT_SCORES)\]|\p{Script=Han}/u);
  } finally {
    fs.rmSync(directory, {recursive: true, force: true});
  }
});
