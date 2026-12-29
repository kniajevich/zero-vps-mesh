# Release v0.1.0 Checklist

## Scope
- Core Ed25519 beacon signing, TTL/skew verification, and allowlist filtering.
- LAN UDP discovery client, mailbox client, and in-memory mailbox HTTP handler.
- Peer state tracker (`SYNC_HEAD` / `DELTA`) with anti-rollback and sequence gap checks.
- C HAL header (`adapters/hal-contract.h`) and POSIX bootstrap/daemon scripts.
- Automated CI workflow (`.github/workflows/verify.yml`).

## Pre-Tag Checks
1. Confirm latest `verify` workflow run on `main` is green.
2. Verify no private keys or local `.zero-vps-mesh/` state were committed.
3. Create Git tag `v0.1.0` on the release commit and publish release notes.
