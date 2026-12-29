import { createHash, sign, verify } from "node:crypto";

export function fingerprintPublicKey(publicKeyPem) {
  return createHash("sha256").update(publicKeyPem).digest("base64url").slice(0, 24);
}

export function buildBeacon({ privateKeyPem, publicKeyPem, caps = ["posix"], hints = [], ttl = 120 }) {
  const payload = {
    type: "HELLO",
    node_id: fingerprintPublicKey(publicKeyPem),
    caps,
    hints,
    ts: Math.floor(Date.now() / 1000),
    ttl
  };
  const raw = Buffer.from(JSON.stringify(payload));
  const sig = sign(null, raw, privateKeyPem).toString("base64url");
  return { ...payload, sig };
}

export function verifyBeacon(frame, publicKeyPem, nowSec = Math.floor(Date.now() / 1000)) {
  if (!frame || frame.type !== "HELLO") return false;
  if (typeof frame.ts !== "number" || typeof frame.ttl !== "number") return false;
  if (nowSec > frame.ts + frame.ttl || frame.ts > nowSec + 30) return false;
  const { sig, ...payload } = frame;
  if (typeof sig !== "string") return false;
  return verify(null, Buffer.from(JSON.stringify(payload)), publicKeyPem, Buffer.from(sig, "base64url"));
}
