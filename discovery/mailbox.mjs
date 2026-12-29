export async function publishMailboxAnnouncement({ url, headers = {}, envelope }) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(envelope)
  });
  if (!res.ok) throw new Error(`mailbox publish failed: ${res.status}`);
  return res.json().catch(() => ({ ok: true }));
}

export async function fetchMailboxAnnouncements({ url, headers = {}, sinceTs = 0 }) {
  const target = new URL(url);
  target.searchParams.set("since", String(sinceTs));
  const res = await fetch(target, { headers });
  if (!res.ok) throw new Error(`mailbox fetch failed: ${res.status}`);
  const data = await res.json();
  return Array.isArray(data?.items) ? data.items : [];
}
