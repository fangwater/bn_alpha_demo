const WS_URL = "wss://nbstream.binance.com/w3w/wsa/stream";
const DEFAULT_STREAM = "came@allTokens@ticker24";
const stream = process.argv[2] ?? DEFAULT_STREAM;
const requestId = Number(process.argv[3] ?? 1);

function printUsage() {
  console.log(`Usage:
  node src/index.js [stream] [id]

Examples:
  node src/index.js
  node src/index.js came@allTokens@ticker24
  node src/index.js alpha_474usdt@aggTrade
  node src/index.js alpha_474usdt@fulldepth@500ms
  node src/index.js came@0x1234567890abcdef@56@kline_1m
`);
}

if (stream === "--help" || stream === "-h") {
  printUsage();
  process.exit(0);
}

if (typeof WebSocket === "undefined") {
  console.error("Global WebSocket is not available. Use Node.js 22+.");
  process.exit(1);
}

const subscribeMessage = {
  method: "SUBSCRIBE",
  params: [stream],
  id: requestId
};

console.log("Connecting:", WS_URL);
console.log("Subscribing with:");
console.log(JSON.stringify(subscribeMessage, null, 2));

const ws = new WebSocket(WS_URL);

ws.addEventListener("open", () => {
  ws.send(JSON.stringify(subscribeMessage));
});

ws.addEventListener("message", (event) => {
  const raw = typeof event.data === "string" ? event.data : String(event.data);

  try {
    const payload = JSON.parse(raw);
    console.log(JSON.stringify(payload, null, 2));
  } catch {
    console.log(raw);
  }
});

ws.addEventListener("error", (event) => {
  console.error("WebSocket error:", event.message ?? event.type ?? event);
});

ws.addEventListener("close", (event) => {
  console.log(`Connection closed. code=${event.code} reason=${event.reason || "n/a"}`);
});

process.on("SIGINT", () => {
  const unsubscribeMessage = {
    method: "UNSUBSCRIBE",
    params: [stream],
    id: requestId + 1
  };

  if (ws.readyState === WebSocket.OPEN) {
    console.log("Unsubscribing before exit:");
    console.log(JSON.stringify(unsubscribeMessage, null, 2));
    ws.send(JSON.stringify(unsubscribeMessage));
  }

  ws.close(1000, "client shutdown");
});
