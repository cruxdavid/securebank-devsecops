import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const { GITHUB_SHA, GITHUB_RUN_ID, GITHUB_EVENT_NAME, GITHUB_REF } = process.env;
if (GITHUB_EVENT_NAME !== 'push' || GITHUB_REF !== 'refs/heads/main' ||
    !GITHUB_SHA || !/^[a-f0-9]{40}$/.test(GITHUB_SHA) || !GITHUB_RUN_ID) {
  throw new Error('Missing main delivery context');
}

const { name, version, engines, packageManager } = JSON.parse(readFileSync('package.json', 'utf8'));
const npm = execFileSync('npm', ['--version'], { encoding: 'utf8' }).trim();
if (name !== 'securebank-api' || !/^\d+\.\d+\.\d+$/.test(version) ||
    engines.node !== process.versions.node || packageManager !== `npm@${npm}`) {
  throw new Error('Unexpected application identity or toolchain');
}

const metadata = {
  name, version, commit: GITHUB_SHA, node: process.versions.node, npm,
  runId: GITHUB_RUN_ID, builtAt: new Date().toISOString(),
};
writeFileSync('BUILD-METADATA.json', `${JSON.stringify(metadata, null, 2)}\n`, { flag: 'wx' });
