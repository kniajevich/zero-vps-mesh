import { buildBeacon } from "../core/beacon.mjs";
import { createPeerTracker } from "../core/sync-state.mjs";
import { fetchMailboxAnnouncements, publishMailboxAnnouncement } from "./mailbox.mjs";

export function createMeshNode({ identity, allowlist, caps = ["posix"], hints = [] }) {
  const tracker = createPeerTracker();
  let localSeq = 0;
  let localState = {};

  function makeHello(ttl = 120) {
    return buildBeacon({
      privateKeyPem: identity.privateKeyPem,
      publicKeyPem: identity.publicKeyPem,
      caps,
      hints,
      ttl
    });
  }

  function applyLocalPatch(patch, digest) {
    localSeq += 1;
    localState = { ...localState, ...patch };
    return {
      head: { type: "SYNC_HEAD", node_id: identity.node_id, seq: localSeq, digest },
      delta: { type: "DELTA", node_id: identity.node_id, seq: localSeq, digest, patch }
    };
  }

  async function syncMailbox({ url, headers = {}, sinceTs = 0 }) {
    const items = await fetchMailboxAnnouncements({ url, headers, sinceTs });
    let accepted = 0;
    for (const item of items) {
      if (!allowlist.has(item.node_id)) continue;
      if (item.type === "SYNC_HEAD" && tracker.ingestHead(item).accepted) accepted += 1;
    }
    return accepted;
  }

  async function announceMailbox({ url, headers = {}, envelope }) {
    return publishMailboxAnnouncement({ url, headers, envelope });
  }

  return {
    id: identity.node_id,
    tracker,
    makeHello,
    applyLocalPatch,
    syncMailbox,
    announceMailbox,
    getState: () => ({ seq: localSeq, state: localState })
  };
}
