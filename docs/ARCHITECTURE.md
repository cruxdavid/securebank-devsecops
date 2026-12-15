# Architecture

`server.ts` validates configuration, opens SQLite, injects the repository into the
service and binds only to loopback. `createApp` does not open sockets or databases.
Express routes use controllers to validate IDs before service calls. Missing individual
records raise a domain error; empty collections are valid. Middleware maps errors to
safe JSON. The repository prepares separate ordered collection queries with and
without a bound account ID. [HTTP contract](../README.md).

Initialization creates three customers, four USD accounts and twelve fixed-time
transactions atomically. Amounts are integer cents. File-backed restarts reuse the
marked lab database; other populated databases are rejected. The SQLite connection
switches to query-only mode after initialization. Use only trusted local lab files.

CI targets changes into main and pushes to main. Four jobs have no upstream dependencies:
`quality` installs locked packages, checks types, tests and compiles; `sast`, `sca` and
`secrets` have separate [control scopes](../security/README.md). Each uses a bounded
Ubuntu runner with read-only contents access and no persisted checkout credentials.
`security-gate` directly depends on all four and uses `always()` to evaluate results
after failure. It requires four explicit successes and a non-cancelled workflow. Its
summary reports job states, not control coverage. A cancellation preventing execution
must leave the required check unsatisfied. Hosted behavior and effective protection
remain [unverified](../PROGRESS.md).

On a main push, the quality job stages compiled output for one day; it is not a
release. Delivery requires explicit quality and gate success. It checks the same
revision, transfer digest and independent compiled archive hash, then packages the
verified `dist/` with the manifest, lockfile, license and build metadata. It tests
the extracted archive using locked runtime dependencies, checks health and verifies
the archive checksum before uploading the versioned archive and SHA-256 sidecar
for 14 days. No public deployment. Quality emits the exact intermediate name used for
upload alongside its SHA-256. Delivery-only retries use those original outputs, not
the retry attempt number. An absent name, missing artifact or digest mismatch blocks
promotion. If the one-day intermediate has expired, rerun the full workflow. Hosted
retry behavior and delivery remain unverified.
