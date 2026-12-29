# zero-vps-mesh — Handoff

- Repo: `kniajevich/zero-vps-mesh` (branch `main`)
- Bundle 1: `README.md`, `docs/PROTOCOL.md`, `bootstrap/install.sh`, `core/beacon.mjs`, `LICENSE`
- Bundle 2: `discovery/lan-udp.mjs`, `discovery/mailbox.mjs`, `core/sync-state.mjs`, `tests/beacon.test.mjs`
- Bundle 3: `adapters/hal-contract.h`, `adapters/edge-mailbox-worker.mjs`, `bootstrap/daemon-unit.sh`, `HANDOFF.md`
- Bundle 4: `core/identity.mjs`, `discovery/mesh-node.mjs`, `tests/smoke-sync.mjs`, `bootstrap/verify-bundle.sh`
- Bundle 5: `cli/node-cli.mjs`, `docs/QUICKSTART.md`, `HANDOFF.md`
- Next up: wire `cli/node-cli.mjs` into `bootstrap/daemon-unit.sh` and add `.gitignore`.
