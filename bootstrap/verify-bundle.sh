#!/usr/bin/env sh
set -eu

sh -n bootstrap/install.sh bootstrap/daemon-unit.sh bootstrap/verify-bundle.sh
for f in core/beacon.mjs core/identity.mjs core/sync-state.mjs discovery/lan-udp.mjs discovery/mailbox.mjs discovery/mesh-node.mjs adapters/edge-mailbox-worker.mjs tests/beacon.test.mjs tests/smoke-sync.mjs; do
  [ -f "$f" ] && node --check "$f"
done
node --test
echo "[ok] zero-vps-mesh checks passed"
