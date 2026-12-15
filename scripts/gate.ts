const mandatory = ['quality', 'sast', 'sca', 'secrets'] as const;

export function blockers(results: unknown): string[] {
  return mandatory.filter(name => {
    if (!results || typeof results !== 'object' || !Object.hasOwn(results, name)) return true;
    const job: unknown = Reflect.get(results, name);
    return !job || typeof job !== 'object' || !('result' in job) || job.result !== 'success';
  });
}

if (import.meta.main) {
  const pending = blockers(JSON.parse(process.env.JOB_RESULTS ?? '{}'));
  if (pending.length) {
    console.error(`Missing or unsuccessful mandatory jobs: ${pending.join(', ')}`);
    process.exitCode = 1;
  }
}
