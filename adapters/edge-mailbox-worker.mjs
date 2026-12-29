const MAX_ITEMS = 256;

export function createMemoryMailbox() {
  const items = [];

  function prune(nowSec) {
    for (let i = items.length - 1; i >= 0; i--) {
      const item = items[i];
      if ((item.ts ?? 0) + (item.ttl ?? 120) < nowSec) items.splice(i, 1);
    }
  }

  return {
    publish(envelope, nowSec = Math.floor(Date.now() / 1000)) {
      prune(nowSec);
      if (!envelope || typeof envelope.node_id !== "string") return { ok: false, error: "bad_envelope" };
      items.push({ ...envelope, ts: envelope.ts ?? nowSec, ttl: envelope.ttl ?? 120 });
      if (items.length > MAX_ITEMS) items.splice(0, items.length - MAX_ITEMS);
      return { ok: true, count: items.length };
    },
    list(sinceTs = 0, nowSec = Math.floor(Date.now() / 1000)) {
      prune(nowSec);
      return items.filter((item) => (item.ts ?? 0) >= sinceTs);
    }
  };
}
