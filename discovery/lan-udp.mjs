import dgram from "node:dgram";
import { verifyBeacon } from "../core/beacon.mjs";

export function startLanBeacon({ port = 47221, intervalMs = 15000, buildFrame, trustedKeys, onPeer }) {
  const socket = dgram.createSocket({ type: "udp4", reuseAddr: true });
  let timer = null;

  socket.on("message", (msg, rinfo) => {
    try {
      const frame = JSON.parse(msg.toString("utf8"));
      const pubKey = trustedKeys.get(frame.node_id);
      if (!pubKey || !verifyBeacon(frame, pubKey)) return;
      onPeer?.({ ...frame, ip: rinfo.address, port: rinfo.port, transport: "lan-udp" });
    } catch {
      // Drop malformed UDP frames silently.
    }
  });

  socket.bind(port, () => {
    socket.setBroadcast(true);
    const send = () => {
      const frame = buildFrame();
      const data = Buffer.from(JSON.stringify(frame));
      socket.send(data, port, "255.255.255.255");
    };
    send();
    timer = setInterval(send, intervalMs);
  });

  return () => {
    if (timer) clearInterval(timer);
    socket.close();
  };
}
