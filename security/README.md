# Control inventory — integration pending

No approved scanner definitions or independent runs are available. The workflow
currently has only `quality` as input to `security-gate`. **It cannot pass.**
Do not merge as a complete workflow or count installation output as verification.

| Missing job | Required control | Provenance and licensing to confirm | Required coverage |
| --- | --- | --- | --- |
| `sast` | Semgrep Community Edition | Upstream CE engine (LGPL-2.1); review rule licensing separately | SecureBank source at the evaluated revision |
| `sca` | npm audit | npm CLI bundled with Node, Artistic-2.0; document registry and evaluation date | Locked production and development dependencies |
| `secrets` | Gitleaks CLI | Upstream CLI (MIT); validate configuration rights | Evaluated revision and documented history coverage |

Pending authorized specialist integration: provide reviewed independent jobs, include all
three as direct gate dependencies and confirm errors cannot report success. For each,
record exact release, source, configuration identity and rights, commit, scope, date,
expected policy decision, observed outcome and sanitized run reference. No versions
are approved for scanner use yet. See [mandatory policy](../docs/SECURITY-POLICY.md).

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
