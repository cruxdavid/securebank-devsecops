# AGENTS.md — SecureBank DevSecOps

## Project Purpose

SecureBank is an academic DevSecOps laboratory for a Master's
degree in Cybersecurity.

It demonstrates automated security governance, functional
testing, independent review, merge enforcement, verified
remediation, and minimal continuous delivery.

It is not a production banking application.

## Mandatory Session Startup

Before beginning any implementation or review session, read:

1. AGENTS.md
2. PLAN.md
3. PROGRESS.md

Confirm the approved plan version, authorized stage, current
milestone, outstanding blockers, and actual repository state.

Read the relevant specialized documentation before modifying
the corresponding subsystem.

Do not treat conversation history as the authoritative
project record.

### Initial Governance Bootstrap

If the required governance documents do not yet exist, an
explicitly authorized bootstrap session may create them using
the human-approved plan and authorization record.

Record approval and implementation status accurately.

This exception expires once the required documents exist.
It does not authorize additional implementation work.

## Authorization and Scope

- Follow the explicitly approved version of PLAN.md.
- Never approve a plan on behalf of a human.
- Plan approval does not automatically authorize every stage.
- Confirm explicit authorization for the current stage.
- Do not begin Stage B under Stage A authorization.
- Obtain human approval before material deviations.
- Stop affected work when requirements conflict or an
  essential authorization is missing.
- Do not expand scope without authorization.
- Keep independent reviews read-only unless corrections
  are explicitly authorized.

Stage A covers governance, the toolchain, secure application,
functional testing, actual security integration, branch
protection, baseline verification, and delivery.

Stage B covers academic evidence preparation, independent
security review, and demonstration rehearsal.

Missing Stage B evidence must not prevent an otherwise
verified Stage A from being completed.

## Architecture

Use the approved technology stack:

- Node.js 24 LTS
- TypeScript with strict mode
- Express
- Built-in node:sqlite
- Vitest and Supertest
- GitHub Actions

Maintain separation between controllers, services,
repositories, configuration, and database initialization.

Controllers validate HTTP input and construct responses.
Services implement application logic.
Repositories own database operations.

Use parameterized database operations.
Maintain deterministic behavior and synthetic datasets.
Keep application construction separate from server startup.

Keep dependencies minimal and justify new dependencies.

Do not introduce a frontend, public application deployment,
Docker infrastructure, external database server, paid
services, or unrelated frameworks.

## Coding Standards

- Write all source code and documentation in English.
- Use descriptive names and explicit types.
- Avoid unnecessary abstractions and implicit behavior.
- Validate external input and configuration.
- Handle errors without exposing internal details.
- Follow existing repository conventions.
- Keep changes focused on the authorized milestone.

## Runtime and Dependencies

- Use the repository-pinned Node.js version.
- Validate the latest suitable Node.js 24 maintenance
  release before establishing the initial runtime pin.
- Use an isolated runtime management approach.
- Do not unnecessarily modify the user's global runtime.
- Use npm and commit package-lock.json.
- Use npm ci for reproducible installations.
- Review dependency and lockfile changes.
- Include development dependencies in security policy.
- Respect third-party licenses and configuration rights.

Reproducible installation does not guarantee identical
future security advisory results.

## Security Requirements

- Follow docs/SECURITY-POLICY.md.
- Use synthetic data exclusively.
- Never use real customer information or credentials.
- Never commit sensitive environment files.
- Keep application execution local to the laboratory.
- Never introduce unsafe demonstration material into main.
- Preserve the verified secure baseline.
- Keep demonstration-only material isolated from main.
- Never weaken or bypass controls to obtain passing checks.
- Never conceal findings or execution failures.
- Require approval for material security policy changes.
- Apply least-privilege GitHub Actions permissions.
- Pin external Actions to verified immutable commit references.
- Treat repository history and public CI output as persistent.
- Stop and escalate suspected real credential exposure.

## Mandatory Security Integration

Stage A requires genuine execution against SecureBank of:

- Semgrep Community Edition
- npm audit
- Gitleaks CLI

Mandatory security jobs must evaluate actual execution
results under the approved security policy.

Document tool versions, configuration provenance, execution
scope, expected outcomes, and observed results.

Never substitute pre-generated reports, mocked scanner
responses, simulated findings, or hardcoded outcomes for
genuine security control execution.

Do not classify incomplete or inconclusive execution as
successful verification.

## CI/CD Governance

Maintain independent mandatory verification jobs.

The aggregate security gate must evaluate every mandatory
job and succeed only when all explicitly succeed.

Failure, cancellation, skipped execution, missing results,
execution errors, and inconclusive outcomes must not be
treated as successful verification.

Maintain harmless governance tests for the decision policy.
Governance tests do not replace actual scanner execution.

Respect CODEOWNERS and independent review requirements.

Protect workflows, ownership definitions, security
configurations, policy documents, agent instructions,
approved plans, dependency manifests, lockfiles, and
security enforcement logic.

Do not change repository protections without authorization.

## Continuous Delivery

Produce delivery artifacts only for verified main revisions.

Artifacts must:

- Originate from a verified build.
- Be associated with the full commit SHA.
- Include application version and build metadata.
- Have verified integrity.
- Exclude credentials and sensitive information.
- Be reproducible from the documented project setup.

Do not publish delivery artifacts for failed, incomplete,
or inconclusive verification runs.

Do not introduce public application deployment.

## Testing and Verification

Maintain unit and integration tests for implemented behavior.

Use isolated databases and deterministic synthetic fixtures.

After relevant implementation changes, run the applicable
repository-defined checks:

- npm run typecheck
- npm test
- npm run build

Verify applicable governance, CI, and delivery requirements
separately.

Never claim a test, security check, build, delivery artifact,
or acceptance criterion passed without supporting evidence.

Report failed, skipped, blocked, and unexecuted checks
accurately.

Successful functional tests do not establish security
compliance.

## Documentation Responsibilities

Update PROGRESS.md after each completed implementation
milestone.

Maintain the following authoritative documents:

- PLAN.md: authorized decisions and acceptance criteria.
- PROGRESS.md: actual implementation and verification.
- docs/ARCHITECTURE.md: implemented system architecture.
- docs/SECURITY-POLICY.md: security policy and enforcement.
- docs/DEMO-GUIDE.md: demonstration and validated outcomes.
- README.md: project introduction, setup, and usage.

Keep documentation synchronized with actual behavior.

Do not silently rewrite approved requirements.

## Progress Tracking

Distinguish authorization from implementation status.

Use the following implementation states:

- PLANNED
- IN_PROGRESS
- IMPLEMENTED
- VERIFIED
- BLOCKED

Record completed work, remaining tasks, blockers,
verification evidence, and approved deviations.

Record dates, commit references, expected outcomes,
observed outcomes, and evidence references where applicable.

Do not mark implemented work as verified without evidence.

## Academic Evidence

Distinguish three independent evidence categories:

1. Genuine SecureBank security control execution.
2. Reviewed detection and remediation evidence.
3. Harmless governance enforcement simulations.

Use the following evidence classifications:

- SECUREBANK_ACTUAL
- EDUCATIONAL_EXTERNAL
- GOVERNANCE_SIMULATION

Prefer genuine same-project academic evidence.

External educational examples require explicit approval
and accurate attribution.

Never represent external examples or simulations as
genuine SecureBank security findings.

Never use simulated evidence to satisfy a requirement for
actual scanner execution, detection, or remediation.

Document missing evidence early.

Keep Stage A completion separate from evidence-dependent
academic acceptance.

## Collaboration and Handoff

- Respect existing work and concurrent contributors.
- Do not overwrite unrelated changes.
- Coordinate ownership of shared documentation.
- Do not commit, push, merge, or modify repository settings
  without authorization.
- Do not rename branches unless explicitly requested.

At the end of each session, report:

1. Authorized stage and milestone.
2. Work completed.
3. Files changed.
4. Verification performed and observed results.
5. Outstanding issues and blockers.
6. Remaining academic evidence dependencies.
7. Next authorized task.

If no implementation was performed, state that explicitly.

Stop when the authorized stage is complete.
Do not begin the next stage without explicit authorization.
