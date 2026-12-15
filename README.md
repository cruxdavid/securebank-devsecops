# SecureBank DevSecOps

Local academic lab for testing and delivery governance. Synthetic data only, no
authentication or real banking. Never expose this application as a public service.

**Baseline not yet verified.** The workflow defines quality and three independent
[security jobs](security/README.md). Local tests do not establish scanner results,
hosted gate behavior, branch protection or delivery. See [review status](PROGRESS.md).

## Local setup

Use Node 24.24.0 with bundled npm 11.21.3. With NVM, run `nvm install` and
`nvm use` in this directory. For this workspace's temporary Apple Silicon install instead:

```sh
export PATH="$PWD/.context/tmp/node-v24.24.0-darwin-arm64/bin:$PATH"
```

Run `npm ci --ignore-scripts` from the repository root. The lockfile freezes the
dependency graph, not future advisory results.

```sh
npm run typecheck
npm test
npm run build
npm start
```

For focused verification use `npm run test:unit`, `npm run test:integration` or
`npm run test:governance`. Governance tests check decisions, not security findings.

The listener uses `127.0.0.1:3000`. Export environment variables before starting;
`.env.example` documents defaults, not an automatically loaded file. `PORT` must be
1–65535. `NODE_ENV` accepts development, test or production. Leave `DATABASE_PATH`
unset for a fresh in-memory dataset, or choose a dedicated local `.sqlite` file.

| GET path | Response (JSON) |
| --- | --- |
| `/health` | `{"status":"ok"}` |
| `/api/customers/1` | Customer with id, name and example email |
| `/api/accounts/1` | Account with customerId, accountType, balanceCents and currency |
| `/api/transactions` | All 12 transactions in ascending ID order |
| `/api/transactions?accountId=1` | Matching rows in the same order, or `[]` for no matches |

IDs are single positive safe decimal integers without leading zeros. Missing individual
resources return 404. Malformed IDs, empty, repeated or unsupported filters return 400.
Errors have `code` and `message` fields; unexpected errors return a generic 500.

See [approved plan](PLAN.md), [verified progress and blockers](PROGRESS.md),
[architecture](docs/ARCHITECTURE.md), [policy](docs/SECURITY-POLICY.md),
[demo status](docs/DEMO-GUIDE.md) and [agent instructions](AGENTS.md).
