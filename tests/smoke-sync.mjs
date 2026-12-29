import test from "node:test";
import assert from "node:assert/strict";
import { createNodeIdentity, buildAllowlist } from "../core/identity.mjs";
import { verifyBeacon } from "../core/beacon.mjs";
import { createMeshNode } from "../discovery/mesh-node.mjs";

test("two nodes exchange signed HELLO, SYNC_HEAD and DELTA", () => {
  const aId = createNodeIdentity();
  const bId = createNodeIdentity();
  const aAllow = buildAllowlist([bId]);
  const bAllow = buildAllowlist([aId]);

  const nodeA = createMeshNode({ identity: aId, allowlist: aAllow, caps: ["posix", "edge"] });
  const nodeB = createMeshNode({ identity: bId, allowlist: bAllow, caps: ["posix"] });

  const helloA = nodeA.makeHello(120);
  assert.equal(verifyBeacon(helloA, aAllow.get(aId.node_id) || aId.publicKeyPem, helloA.ts + 5), true);

  const { head, delta } = nodeA.applyLocalPatch({ mode: "zero-vps" }, "dig-1");
  assert.equal(nodeB.tracker.ingestHead(head).accepted, true);
  const applied = nodeB.tracker.applyDelta(delta, {});
  assert.equal(applied.ok, true);
  assert.equal(applied.state.mode, "zero-vps");
});
