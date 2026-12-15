# SecureBank implementation plan v0.2 — APPROVED

Project owner approval and Stage A authorization: 2026-12-14 (America/Tegucigalpa).
Supersedes draft v0.1. Local changes, isolated installations, builds, tests and defensive
verification only. Commits, pushes, merges and remote configuration each need separate
authorization. Stage B is not authorized. Material amendments require human approval.
See [progress](PROGRESS.md) for actual results, not this specification.

## Decisions

Use an isolated pinned Node 24 LTS runtime, locked npm dependencies, strict TypeScript ESM,
Express 5, built-in SQLite, Vitest, Supertest and GitHub Actions. The SQLite API maturity
tradeoff is accepted for this local, synthetic, read-only lab. No real banking, authentication,
frontend, ORM, containers, public deployment, paid services or cloud infrastructure.
Separate HTTP validation, business logic and parameterized persistence. See the
[architecture](docs/ARCHITECTURE.md) and [mandatory policy](docs/SECURITY-POLICY.md).

## Stage A — dependency order and acceptance tests

Complete each phase before declaring the next verified. Independent local preparation may
proceed while an external dependency is blocked. All 26 criteria require evidence.

| Phase | Work and required acceptance criteria |
| --- | --- |
| A0 Governance | A-01 bootstrap seven documents; A-02 record authorization; A-26 inventory evidence gaps and reviewer prerequisites. |
| A1 Toolchain | A-03 isolate and pin current suitable Node 24 without changing defaults; A-04 validate licenses, lockfile and clean install. |
| A2 API | A-05 implement four GET contracts; A-06 optional strictly validated account filter, deterministic records and ordering. |
| A3 Functional | A-07 strict type check; A-08 unit, repository and HTTP tests; A-09 compile, start and verify health. |
| A4 CI | A-10 actual Semgrep CE; A-11 actual npm audit including dev; A-12 actual Gitleaks CLI; A-13 independent results; A-14 fail-closed aggregate; A-15 test all non-success states; A-16 immutable verified Actions and minimum permissions. |
| A5 Enforcement | A-17 CODEOWNERS for sensitive files; A-18 enforce independent and owner approval; A-19 observe harmless failures preventing merge. |
| A6 Delivery | A-20 verified protected main SHA; A-21 versioned archive; A-22 eligible main revisions only; A-23 check integrity and clean startup; A-24 independent synthetic-data/no-credentials review; A-25 documentation reconciliation. |

Stage A ends with a completion report and a stop. Missing academic evidence does not block A.

## Stage B — requires separate authorization after A

1. B1: inventory reviewed same-project SAST, dependency and secret cases (B-01–03),
   same-revision passing functional results (B-04), and remediation (B-05). External
   materials require instructor approval (B-06) and attribution (B-07); they do not
   establish same-project results. Preserve history limitations (B-09).
2. B2: independent security and documentation review (B-10), disclose gaps (B-14).
3. B3: harmless live enforcement demonstration (B-08), reproducible guide (B-11),
   two 15–20 minute rehearsals (B-12) and offline contingency (B-13).

Report presentation readiness separately from full academic acceptance. No amendments yet.
