import { BINANCE_WS } from "../utils/constants";

export class BinanceWebSocket {
  constructor() {
    this.ws = null;
    this.symbol = null;
    this.listeners = new Set();
    this.reconnectDelay = 1000;
    this.maxReconnectDelay = 30000;
    this.shouldReconnect = true;
  }

  connect(symbol, streamType = "trade") {
    this.symbol = symbol.toLowerCase();
    this.shouldReconnect = true;
    this._connect(streamType);
  }

  _connect(streamType) {
    if (this.ws) {
      this.ws.close();
    }
    const url = `${BINANCE_WS}/${this.symbol}@${streamType}`;
    this.ws = new WebSocket(url);

    this.ws.onopen = () => {
      this.reconnectDelay = 1000;
    };

    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        this.listeners.forEach((fn) => fn(data));
      } catch {}
    };

    this.ws.onerror = () => {};

    this.ws.onclose = () => {
      if (this.shouldReconnect) {
        setTimeout(() => this._connect(streamType), this.reconnectDelay);
        this.reconnectDelay = Math.min(
          this.reconnectDelay * 2,
          this.maxReconnectDelay,
        );
      }
    };
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  disconnect() {
    ``;
    this.shouldReconnect = false;
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.listeners.clear();
  }
}

export const binanceWs = new BinanceWebSocket();
