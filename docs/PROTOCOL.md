# zero-vps-mesh Wire Contract (v0.1)

## Node Identity
- `node_id`: base64url Ed25519 public key fingerprint.
- `caps`: compact capability bitmask or tags (`posix`, `edge`, `wasm`, `mcu-bridge`).
- `ts`: Unix epoch seconds.
- `ttl`: max acceptance window in seconds.
- `sig`: detached Ed25519 signature over canonical JSON.

## Message Types
1. `HELLO` — announces presence and transport hints (LAN UDP, overlay, mailbox).
2. `SYNC_HEAD` — advertises current state digest/version vector.
3. `DELTA` — carries incremental state updates or rejects stale/unsigned frames.

## Security Rules
- Drop frames with expired `ts + ttl` or future clock skew beyond threshold.
- Verify `sig` before mutating peer tables.
- Keep mailbox payloads encrypted to recipient/mesh keys.
