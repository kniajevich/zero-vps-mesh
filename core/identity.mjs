import { generateKeyPairSync, createPublicKey } from "node:crypto";
import { fingerprintPublicKey } from "./beacon.mjs";

export function createNodeIdentity() {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const publicKeyPem = publicKey.export({ type: "spki", format: "pem" });
  const privateKeyPem = privateKey.export({ type: "pkcs8", format: "pem" });
  return {
    node_id: fingerprintPublicKey(publicKeyPem),
    publicKeyPem,
    privateKeyPem
  };
}

export function buildAllowlist(entries = []) {
  const map = new Map();
  for (const entry of entries) {
    if (!entry?.publicKeyPem) continue;
    const keyObj = createPublicKey(entry.publicKeyPem);
    const pem = keyObj.export({ type: "spki", format: "pem" });
    const id = entry.node_id || fingerprintPublicKey(pem);
    map.set(id, pem);
  }
  return map;
}
