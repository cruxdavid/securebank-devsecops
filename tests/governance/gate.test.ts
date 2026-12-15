import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { blockers } from '../../scripts/gate.js';

const jobs = ['quality', 'sast', 'sca', 'secrets'];
const complete = Object.fromEntries(jobs.map(name => [name, { result: 'success' }]));

it('requires explicit success for all mandatory jobs', () => {
  expect(blockers(complete)).toEqual([]);
  expect(blockers(undefined)).toEqual(jobs);
  expect(blockers(null)).toEqual(jobs);
  expect(blockers({})).toEqual(jobs);
  expect(blockers({ quality: complete.quality })).toEqual(['sast', 'sca', 'secrets']);
});

it.each(jobs)('rejects missing and non-success outcomes for %s', name => {
  const missing = { ...complete };
  delete missing[name];
  expect(blockers(missing)).toEqual([name]);
  for (const result of ['failure', 'cancelled', 'skipped', 'error', 'inconclusive', 'unknown', null, undefined]) {
    expect(blockers({ ...complete, [name]: { result } })).toEqual([name]);
  }
});

it('reports all blockers instead of stopping on the first failure', () => {
  expect(blockers({ ...complete, quality: { result: 'failure' }, sca: { result: 'cancelled' } }))
    .toEqual(['quality', 'sca']);
});

function evaluate(input: string, cancelled?: string) {
  const directory = mkdtempSync('gate-test-');
  const summary = join(directory, 'summary.md');
  try {
    const result = spawnSync(process.execPath, ['scripts/gate.ts'], {
      env: { JOB_RESULTS: input, WORKFLOW_CANCELLED: cancelled, GITHUB_STEP_SUMMARY: summary },
      encoding: 'utf8',
    });
    return { exit: result.status, log: result.stdout + result.stderr, summary: readFileSync(summary, 'utf8') };
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

it('blocks cancelled or ambiguous workflows independently of the job decisions', () => {
  const statuses = JSON.stringify(complete);
  expect(evaluate(statuses, 'false').exit).toBe(0);
  for (const cancelled of ['true', 'unknown', undefined]) {
    expect(evaluate(statuses, cancelled).exit).toBe(1);
  }
});

it('keeps raw inputs out of the gate log and summary', () => {
  for (const input of ['untrusted-text', JSON.stringify({
    quality: { result: 'success', outputs: { note: 'untrusted-text' } },
    sca: { result: 'untrusted-text' },
  })]) {
    const result = evaluate(input, 'false');
    expect(result.exit).toBe(1);
    expect(result.summary).toContain('Verification: blocked');
    expect(result.summary).toContain('| sast | missing |');
    expect(result.log + result.summary).not.toContain('untrusted-text');
  }
});
