#!/usr/bin/env sh
set -eu

MESH_DIR="${MESH_DIR:-$HOME/.zero-vps-mesh}"
ENV_FILE="$MESH_DIR/current/node.env"
PID_FILE="$MESH_DIR/state/beacon.pid"
LOG_FILE="$MESH_DIR/state/beacon.log"

[ -f "$ENV_FILE" ] || { echo "[err] missing $ENV_FILE" >&2; exit 1; }

mkdir -p "$MESH_DIR/state"

status() {
  if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
    echo "running pid=$(cat "$PID_FILE")"
  else
    echo "stopped"
  fi
}

stop() {
  if [ -f "$PID_FILE" ]; then
    kill "$(cat "$PID_FILE")" 2>/dev/null || true
    rm -f "$PID_FILE"
  fi
  echo "stopped"
}

case "${1:-status}" in
  status) status ;;
  stop) stop ;;
  run-once)
    # Replace with real runner once local keypair and peer allowlist are provisioned
    echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) check env=$ENV_FILE" >> "$LOG_FILE"
    ;;
  *) echo "usage: $0 {status|stop|run-once}" >&2; exit 2 ;;
esac
