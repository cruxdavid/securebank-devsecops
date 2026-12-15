# SecureBank progress

2026-12-14 · Plan v0.2 approved by the project owner. Stage A local work authorized;
the owner independently confirmed local application startup and authorized one local
checkpoint for A0–A3 and preliminary A4–A6 work. No further commits, remote changes
or Stage B work authorized. No approved deviations. Initial verification was performed
in the working tree based on `3656cde`, not against a hosted revision.

**Stage A blocked at A4.** A0–A3 verified locally. A5/A6 have independent preparatory
work only. No verified baseline or delivery artifact. Next: obtain reviewed genuine
security jobs and the independent reviewer identity. Do not approve a merge on local tests.

## Milestones

### A0 — VERIFIED

Bootstrap: AGENTS.md, PLAN.md, PROGRESS.md, README.md, docs/ARCHITECTURE.md,
docs/SECURITY-POLICY.md and docs/DEMO-GUIDE.md. Checked seven nonempty files, counted
26 unique A criteria and reconciled authorization with the owner's instructions.
A-01, A-02, A-26 verified. Bootstrap exception expired.

### A1 — VERIFIED

Added `.nvmrc`, package manifest/lock, TypeScript and Vitest configs; updated README and
ignore rules. Verified official darwin-arm64 archive SHA-256, extracted under `.context/tmp`
and selected via command-local PATH: Node 24.24.0, npm 11.21.3, SQLite 3.54.1. Default
shell remains Node 18.17.0. `npm ci --ignore-scripts` installed 137 packages; `npm ls
--depth=0` and initial `npm run typecheck` passed. Direct dependencies MIT except
TypeScript (Apache-2.0); lock entries include ISC, BSD-3-Clause and MPL-2.0, all with
integrity values. Installation output is not independent A4 verification. A-03/04 verified.

### A2 — VERIFIED

Added `src/`, `.env.example`, API usage and architecture docs. Type check and compilation
passed. Compiled repository smoke check returned customer/account 1, 12 total transactions
and 3 for account 1. A-05/06 verified by A3 HTTP tests.

### A3 — VERIFIED

Added `tests/unit/` and `tests/integration/`; tightened filter handling and updated README.
`npm run typecheck`, `npm run test:unit` (10), `npm run test:integration` (23),
`npm run build` and repeated `npm test` (33) passed. Compiled `node dist/server.js`
on 127.0.0.1:48961 returned health `ok` and transaction IDs 10–12 for account 4;
process stopped normally. A-07/08/09 verified. No remote verification implied.

### A4 — BLOCKED

Added `.github/workflows/ci.yml`, `scripts/gate.ts`, `tests/governance/` and
`security/README.md`; updated README and architecture. A-15 verified locally: six governance
tests passed, including all missing/non-success categories. An empty gate input exited 1
and identified all four absent jobs. Type checking and local YAML parsing passed.
A-16: verified release commit signatures, pinned inputs and read-only workflow permissions
locally; effective settings unverified. A-10–13 blocked: no approved independent security
jobs or genuine runs. A-14 implemented locally; current gate must fail until all direct
job results exist. Hosted execution not performed.

### A5 — BLOCKED (independent preparation only)

Added inactive `.github/CODEOWNERS.template` and documented activation in the policy.
Offline path comparison covered 14/14 expected files including CODEOWNERS itself. GitHub
collaborator lookup returned HTTP 403. A-17–19 not verified: independent login and write
access, active ownership on main, approved workflow runs and admin authorization still
required. No branch or settings changes.

### A6 — BLOCKED (independent preparation only)

Added `scripts/metadata.ts` and `scripts/smoke.sh`; updated workflow, architecture,
README, ignore rules and Action provenance. Local YAML parsing, action reference format,
shell syntax, eight documents' local links and `git diff --check` passed. Running
metadata generation outside a main delivery failed as required and wrote nothing.

Final clean `npm ci --ignore-scripts`, type check, 39 tests (10 unit, 23 integration,
6 governance) and build passed. A fresh temporary copy of compiled output and manifests
installed 65 runtime packages and passed the health check on 127.0.0.1:48962.
This was **not** a delivered archive. A-20–23 blocked on hosted verification, transfer,
publication and actual archive checks. A-24 independent review and A-25 final baseline
reconciliation are outstanding. No deployment, Stage B activity or remote changes.

## External dependencies

- Reviewer availability confirmed by owner; identity, write access, Actions permissions,
  retention and effective branch settings need confirmation. No remote changes authorized.
- Approved security configurations, provenance, licensing and execution evidence outstanding.
- After integration and owner review, obtain separate authorizations to commit and push
  for hosted verification, configure required checks and protection, and merge reviewed
  changes for the protected main build. No blanket remote authorization is assumed.
- A-26: no reviewed same-project negative cases, associated functional results or remediation
  records in this workspace. No approved external fallback. B-01–05 blocked; remaining B work
  not started. This does not block the secure baseline.
