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

CI targets changes into main and pushes to main. `quality` installs locked packages,
checks types, runs tests and compiles. `security-gate` uses `always()` to evaluate
direct job results even after failure. It rejects absent jobs: the three security
integrations are [outstanding](../security/README.md). Cancellation that prevents gate
execution must leave the required check unsatisfied. Remote protection is not configured.
See [progress](../PROGRESS.md) for verification.

On a main push, the quality job stages compiled output for one day; it is not a
release. Delivery requires explicit quality and gate success. It checks the same
revision, transfer digest and independent compiled archive hash, then packages the
verified `dist/` with the manifest, lockfile, license and build metadata. It tests
the extracted archive using locked runtime dependencies, checks health and verifies
the archive checksum before uploading the versioned archive and SHA-256 sidecar
for 14 days. No public deployment. This path has not run on GitHub.
