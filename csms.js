import http from "http";
import { WebSocketServer } from "ws";

const server = http.createServer();

const wss = new WebSocketServer({
  server,
  path: "/ocpp"
});

wss.on("connection", (ws, req) => {
  console.log("Charge point connected");
  console.log("URL:", req.url);

  ws.on("message", (data) => {
    const raw = data.toString();
    console.log("Received:", raw);

    let message;
    try {
      message = JSON.parse(raw);
    } catch {
      console.log("Invalid JSON frame");
      return;
    }

    const [messageTypeId, uniqueId, action] = message;

    // Handle OCPP 1.6 BootNotification call and send CallResult
    if (messageTypeId === 2 && action === "BootNotification") {
      const response = [
        3,
        uniqueId,
        {
          status: "Accepted",
          currentTime: new Date().toISOString(),
          interval: 300
        }
      ];

      ws.send(JSON.stringify(response));
      console.log("BootNotification response sent");
    }
  });

  ws.on("close", () => {
    console.log("Charge point disconnected");
  });
});

server.listen(9000, () => {
  console.log("CSMS started on ws://localhost:9000/ocpp");
});
