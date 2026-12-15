# Mandatory policy

Use only synthetic data, parameter binding, validated input and sanitized errors.
Keep credentials, raw reports and private information out of Git, logs and delivery.
Stop and escalate suspected real exposure; deleting a current file does not erase history.

Require independent `quality`, `sast` (Semgrep CE), `sca` (npm audit including dev)
and `secrets` (Gitleaks CLI) results on the same revision. Approved SAST blocking
findings, unresolved secret violations and High/Critical advisories block merging.
Critical: immediate attention; High: resolve before merge; Moderate/Low: record and
review within 30/90 days. Advisory data can change without lockfile changes.

`security-gate` must run after non-success as well as success. Accept only four explicit,
conclusive successes. Missing, skipped, cancelled, erroneous or inconclusive checks block
approval and delivery. No suppression or substituted reports. Require read-only default
permissions, verified immutable external Actions and bounded jobs.

Require one independent approval, code-owner review, fresh approvals after changes,
approval of the latest changes by another person, resolved conversations, current branch,
all five checks from expected sources, no force push, deletion or administrator bypass.
Protect workflows, ownership, policies, configurations, agent instructions, plan,
dependency files, runtime and enforcement code. Verify actual settings and behavior.

The owner confirmed accepted invitations and write access for both reviewers in
`.github/CODEOWNERS`. This mapping is configured on the implementation branch;
it does not establish enforcement on `main`.
The policy requires one eligible independent approval, not both reviewers. Add any
tool-specific paths outside `security/` before activation. Independently review the
bootstrap: GitHub reads ownership from the base branch, not the proposed change.
Only after authorized publication and protection setup can harmless changes verify
review requests, stale approval dismissal and merge blocking.

No bypasses. Proposed exceptions require justification, risk, owner, compensating
controls, expiry and explicit owner and independent review before any policy amendment.
Never report exceptions as remediation. [Implementation status](../PROGRESS.md).
