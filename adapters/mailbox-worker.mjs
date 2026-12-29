import { createMemoryMailbox } from "./edge-mailbox-worker.mjs";

export function createMailboxHandler(mailbox = createMemoryMailbox()) {
  return async function handleRequest(request) {
    const url = new URL(request.url);
    if (url.pathname !== "/mailbox") {
      return new Response(JSON.stringify({ error: "not_found" }), {
        status: 404,
        headers: { "content-type": "application/json" }
      });
    }

    if (request.method === "GET") {
      const sinceTs = Number(url.searchParams.get("since") || "0");
      const items = mailbox.list(Number.isFinite(sinceTs) ? sinceTs : 0);
      return new Response(JSON.stringify({ items }), {
        status: 200,
        headers: { "content-type": "application/json" }
      });
    }

    if (request.method === "POST") {
      const body = await request.json().catch(() => null);
      const result = mailbox.publish(body);
      const status = result.ok ? 200 : 400;
      return new Response(JSON.stringify(result), {
        status,
        headers: { "content-type": "application/json" }
      });
    }

    return new Response(JSON.stringify({ error: "method_not_allowed" }), {
      status: 405,
      headers: { "content-type": "application/json" }
    });
  };
}
