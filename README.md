# Binance Alpha WebSocket Node Demo

This is a minimal Node.js project that subscribes to Binance Alpha market data over WebSocket.

## Endpoint

```text
wss://nbstream.binance.com/w3w/wsa/stream
```

## Subscription message format

```json
{
  "method": "SUBSCRIBE",
  "params": ["came@allTokens@ticker24"],
  "id": 1
}
```

## Run

```bash
cd /home/ubuntu/binance-alpha-ws-node
npm start
```

## Example streams

```bash
npm run all-tokens
npm run agg-trade
npm run depth
node src/index.js came@0x1234567890abcdef@56@kline_1m
```

## Notes

- Default stream: `came@allTokens@ticker24`
- You can replace the stream with an Alpha symbol such as `alpha_474usdt@aggTrade`
- The script uses the global `WebSocket` available in Node.js 22+, so no extra dependency is required
