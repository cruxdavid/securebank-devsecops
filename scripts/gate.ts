import { appendFileSync } from 'node:fs';

const mandatory = ['quality', 'sast', 'sca', 'secrets'] as const;

function status(results: unknown, name: string) {
  if (!results || typeof results !== 'object' || !Object.hasOwn(results, name)) return 'missing';
  const job: unknown = Reflect.get(results, name);
  if (!job || typeof job !== 'object' || !Object.hasOwn(job, 'result')) return 'inconclusive';
  const result: unknown = Reflect.get(job, 'result');
  switch (result) {
    case 'success': case 'failure': case 'skipped': case 'cancelled': return result;
    default: return 'inconclusive';
  }
}

export function blockers(results: unknown): string[] {
  return mandatory.filter(name => status(results, name) !== 'success');
}

if (import.meta.main) {
  let results: unknown;
  try {
    results = JSON.parse(process.env.JOB_RESULTS ?? '{}');
  } catch {
    console.error('Invalid job results; refusing approval.');
  }
  const pending = blockers(results);
  if (process.env.WORKFLOW_CANCELLED !== 'false') pending.push('workflow cancellation status');
  const summary = [
    `### Verification: ${pending.length ? 'blocked' : 'passed'}`,
    '', '| Required job | Status |', '| --- | --- |',
    ...mandatory.map(name => `| ${name} | ${status(results, name)} |`),
    '',
  ].join('\n');
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
  if (pending.length) {
    console.error(`Verification blocked: ${pending.join(', ')}`);
    process.exitCode = 1;
  }
}
