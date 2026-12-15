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
