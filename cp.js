import WebSocket from "ws";

const ws = new WebSocket("ws://localhost:9000/ocpp");

ws.on("open", () => {
  console.log("Connected to CSMS");

  // OCPP 1.6 Call: [2, uniqueId, action, payload]
  const bootNotification = [
    2,
    "boot_001",
    "BootNotification",
    {
      chargePointVendor: "SimpleVendor",
      chargePointModel: "SimpleModel"
    }
  ];

  ws.send(JSON.stringify(bootNotification));
  console.log("BootNotification sent");
});

ws.on("message", (data) => {
  console.log("Received:", data.toString());
});

ws.on("close", () => {
  console.log("Connection closed");
});

ws.on("error", (e) => {
  console.log("Error:", e.message);
});
