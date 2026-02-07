import http from "http";
import { WebSocketServer } from "ws";

const server = http.createServer();

// Serveur WebSocket OCPP
const wss = new WebSocketServer({
  server,
  path: "/ocpp"
});

wss.on("connection", (ws, req) => {
  console.log("✅ Borne connectée !");
  console.log("URL:", req.url);

  ws.on("close", () => {
    console.log("🔌 Borne déconnectée");
  });
});

server.listen(9000, () => {
  console.log("🚀 CSMS démarré sur ws://localhost:9000/ocpp");
});
