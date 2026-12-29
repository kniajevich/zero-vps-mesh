#!/usr/bin/env sh
set -eu

MESH_DIR="${MESH_DIR:-$HOME/.zero-vps-mesh}"
BACKUP_DIR="${MESH_DIR}.bak"
REPO_NAME="zero-vps-mesh"

detect_os() {
  uname -s 2>/dev/null | tr '[:upper:]' '[:lower:]'
}

detect_arch() {
  uname -m 2>/dev/null | tr '[:upper:]' '[:lower:]'
}

rollback() {
  if [ -d "$BACKUP_DIR" ]; then
    rm -rf "$MESH_DIR"
    mv "$BACKUP_DIR" "$MESH_DIR"
    echo "[rollback] restored previous state from $BACKUP_DIR" >&2
  fi
}

trap rollback INT TERM ERR

OS="$(detect_os)"
ARCH="$(detect_arch)"

echo "[info] repo=$REPO_NAME os=$OS arch=$ARCH target=$MESH_DIR"

mkdir -p "$MESH_DIR/bin" "$MESH_DIR/state"
if [ -d "$MESH_DIR/current" ]; then
  rm -rf "$BACKUP_DIR"
  cp -R "$MESH_DIR/current" "$BACKUP_DIR"
fi

# Placeholder for verified artifact extraction + sha256 check
cat <<EOF > "$MESH_DIR/node.env"
MESH_REPO="$REPO_NAME"
MESH_OS="$OS"
MESH_ARCH="$ARCH"
MESH_DISCOVERY_MODES="lan-udp,mailbox"
EOF

mkdir -p "$MESH_DIR/current"
cp "$MESH_DIR/node.env" "$MESH_DIR/current/node.env"

trap - INT TERM ERR
rm -rf "$BACKUP_DIR"
echo "[ok] bootstrap skeleton installed"
