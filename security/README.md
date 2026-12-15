# Control inventory — configured, execution unverified

Source: [workflow](../.github/workflows/ci.yml), reviewed and corrected locally
2026-12-14. All three jobs are independent direct inputs alongside `quality`.
No scan outcome, effective runtime configuration or hosted enforcement is attested here.

| Job | Configured provenance | Intended scope and policy |
| --- | --- | --- |
| `sast` | [Semgrep CE 1.189.0](https://pypi.org/project/semgrep/1.189.0/), engine LGPL-2.1; registry policy `p/default` has separate terms | `src/` only, not tests, scripts or workflows. Findings block. The policy identity is not an immutable rule snapshot. |
| `sca` | [npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/) from Node 24.24.0; expected npm 11.21.3 (Artistic-2.0), not independently pinned in this job | Locked dependency graph including development, optional and peer dependencies; High/Critical block. Registry data is time-dependent. |
| `secrets` | [Gitleaks 8.30.1](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1), MIT, upstream Linux x64 archive; workflow SHA-256 matched release metadata | Redacted output; non-shallow checkout and history reachable from evaluated HEAD, not every ref or uncommitted files. Policy failure blocks. |

## Academic use review — 2026-12-14

The intended use is internal evaluation of this project's own code, not a service
for others. The repository references the tools; it does not redistribute tool
binaries or rules. This scope appears consistent with the [CE licensing guidance](https://semgrep.dev/blog/2024/important-updates-to-semgrep-oss/),
[Semgrep Rules License 1.0](https://semgrep.dev/legal/rules-license/),
[npm CLI license](https://github.com/npm/cli/blob/v11.21.3/LICENSE) and
[Gitleaks license](https://github.com/gitleaks/gitleaks/blob/v8.30.1/LICENSE).
The project's MIT license does not relicense third-party content. Reassess changed
rule terms or uses beyond this lab; the review does not cover future registry content.

## Reproducibility and diagnostics

- The Semgrep CE engine version is pinned. The registry ruleset is time-dependent:
  the same reference may resolve to different rules on different dates. Do not claim
  immutable rule reproducibility or redistribute third-party rules. Record policy
  identity, evaluation date and licensing confirmation separately from engine provenance.
- Source report validation uses explicit nonzero exits, independent of Python assertion
  settings. Unreadable or incomplete reports cannot establish success. Dependency
  diagnostics allow only validated Low, Moderate, High and Critical counts. Track
  lower-priority follow-up under the [mandatory policy](../docs/SECURITY-POLICY.md).
- The aggregate summary records normalized job states. Nonzero tool exits retain a
  generic failure message and may require private investigation to classify. Raw reports
  and diagnostic logs stay in runner temporary storage, not Git or uploaded artifacts.
- For each real run record the evaluated SHA, run/attempt, date, actual versions, effective
  scope and policy source, expected decision, observed status and sanitized evidence link.
  A status-only gate summary or installation output cannot establish coverage.

## CI provenance

For the pinned Actions, the official `actions` repositories' release tags resolved
to signed, verified commits via the GitHub API on 2026-12-14. Checked input names at
the pinned revisions. Full SHAs are in the workflow.

| Action | Tag |
| --- | --- |
| checkout | v7.0.1 |
| setup-node | v7.2.0 |
| upload-artifact | v7.0.2 |
| download-artifact | v8.0.2 |
