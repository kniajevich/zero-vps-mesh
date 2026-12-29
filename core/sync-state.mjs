export function createPeerTracker() {
  const peers = new Map();

  function ingestHead(frame) {
    if (!frame || frame.type !== "SYNC_HEAD") return { accepted: false, reason: "bad_type" };
    const prev = peers.get(frame.node_id);
    const seq = Number(frame.seq ?? 0);
    if (!Number.isInteger(seq) || seq < 0) return { accepted: false, reason: "bad_seq" };
    if (prev && seq <= prev.seq) return { accepted: false, reason: "stale_seq" };
    const next = { node_id: frame.node_id, seq, digest: frame.digest, updated_at: Date.now() };
    peers.set(frame.node_id, next);
    return { accepted: true, peer: next };
  }

  function applyDelta(frame, currentState) {
    if (!frame || frame.type !== "DELTA") return { ok: false, reason: "bad_type" };
    const prev = peers.get(frame.node_id);
    const expectedSeq = (prev?.seq ?? 0) + 1;
    if (frame.seq !== expectedSeq) return { ok: false, reason: "seq_gap" };
    const nextState = { ...currentState, ...(frame.patch || {}) };
    peers.set(frame.node_id, { node_id: frame.node_id, seq: frame.seq, digest: frame.digest, updated_at: Date.now() });
    return { ok: true, state: nextState };
  }

  return { ingestHead, applyDelta, listPeers: () => [...peers.values()] };
}
