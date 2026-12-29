import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { buildBeacon, fingerprintPublicKey, verifyBeacon } from "../core/beacon.mjs";
import { createPeerTracker } from "../core/sync-state.mjs";

test("beacon sign and verify within ttl", () => {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const pubPem = publicKey.export({ type: "spki", format: "pem" });
  const privPem = privateKey.export({ type: "pkcs8", format: "pem" });
  const frame = buildBeacon({ privateKeyPem: privPem, publicKeyPem: pubPem, ttl: 60 });
  assert.equal(frame.node_id, fingerprintPublicKey(pubPem));
  assert.equal(verifyBeacon(frame, pubPem, frame.ts + 10), true);
  assert.equal(verifyBeacon(frame, pubPem, frame.ts + 120), false);
});

test("tracker rejects stale seq and delta gap", () => {
  const tracker = createPeerTracker();
  assert.equal(tracker.ingestHead({ type: "SYNC_HEAD", node_id: "n1", seq: 2, digest: "a" }).accepted, true);
  assert.equal(tracker.ingestHead({ type: "SYNC_HEAD", node_id: "n1", seq: 2, digest: "a" }).reason, "stale_seq");
  assert.equal(tracker.applyDelta({ type: "DELTA", node_id: "n1", seq: 5, patch: { x: 1 } }, {}).reason, "seq_gap");
});
