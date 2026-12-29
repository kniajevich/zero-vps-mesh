# zero-vps-mesh

Minimalist zero-VPS microcode skeleton for discovering and syncing peer nodes across heterogeneous environments without a dedicated cloud VM.

## Core Idea
- **Core + Shim:** A tiny protocol/state core paired with environment-specific adapters (POSIX/shell, edge workers, Wasm, MCU HAL).
- **Layered Discovery:** LAN beacons (UDP/mDNS) + rendezvous mailboxes (Git/KV/Worker/relay) + offline/bridge transports.
- **Zero-Trust Beacons:** Ed25519 node identities, TTL, and allowlist filtering.

## Repository Layout
- `bootstrap/install.sh` — environment detection, integrity checks, and rollback-safe installer for shell targets.
- `core/beacon.mjs` — reference beacon payload builder and signature/TTL validator.
- `docs/PROTOCOL.md` — minimal wire contract (`HELLO`, `SYNC_HEAD`, `DELTA`).

## Limits
- A single shell script cannot flash bare MCUs over UART/DFU or bypass strict CGNAT without a rendezvous/relay path.
- Before the first `github-scaffold-agent` push, ensure `main` exists (e.g., an initial `README.md`).

## License
GNU GPLv3 (see `LICENSE`).
