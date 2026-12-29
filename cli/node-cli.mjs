import fs from "node:fs";
import { createNodeIdentity, buildAllowlist } from "../core/identity.mjs";
import { verifyBeacon } from "../core/beacon.mjs";
import { createMeshNode } from "../discovery/mesh-node.mjs";

const [cmd, arg] = process.argv.slice(2);

if (cmd === "keygen") {
  const id = createNodeIdentity();
  if (arg) {
    fs.writeFileSync(arg, JSON.stringify(id, null, 2) + "\n");
  } else {
    process.stdout.write(JSON.stringify(id, null, 2) + "\n");
  }
  process.exit(0);
}

if (cmd === "hello") {
  if (!arg) { console.error("usage: node cli/node-cli.mjs hello <identity.json> [allowlist.json]"); process.exit(2); }
  const identity = JSON.parse(fs.readFileSync(arg, "utf8"));
  const allowPath = process.argv[4];
  const entries = allowPath ? JSON.parse(fs.readFileSync(allowPath, "utf8")) : [identity];
  const node = createMeshNode({ identity, allowlist: buildAllowlist(entries) });
  process.stdout.write(JSON.stringify(node.makeHello(120), null, 2) + "\n");
  process.exit(0);
}

if (cmd === "verify-hello") {
  const keyPath = process.argv[4];
  if (!arg || !keyPath) {
    console.error("usage: node cli/node-cli.mjs verify-hello <frame.json> <identity-or-pubkey.json>");
    process.exit(2);
  }
  const frame = JSON.parse(fs.readFileSync(arg, "utf8"));
  const keyDoc = JSON.parse(fs.readFileSync(keyPath, "utf8"));
  const pubPem = keyDoc.publicKeyPem || keyDoc.public_key_pem;
  const ok = Boolean(pubPem) && verifyBeacon(frame, pubPem);
  process.stdout.write(JSON.stringify({ valid: ok, node_id: frame.node_id || null }) + "\n");
  process.exit(ok ? 0 : 1);
}

console.error("usage: node cli/node-cli.mjs {keygen [out.json]|hello <identity.json> [allowlist.json]|verify-hello <frame.json> <key.json>}");
process.exit(2);
