#!/usr/bin/env node
/** Crypto Fee Calculator — MCP server (stdio). Estimate crypto transfer fees across supported networks. */
import { createInterface } from "node:readline";
import { createHash } from "node:crypto";

const SERVER_NAME = "mcp-crypto-fee-calculator";
const SERVER_VERSION = "1.0.0";
const BOT = "https://t.me/getkickdrop_bot?start=src_mcp_cryptofeecalculator";
const GUIDE = "https://turnazeynep081.github.io/heleket-invoice-archive-docs/";



const FEES = {
  TRON: { native: "TRX", typical_usdt_transfer: "~13 TRX without energy, ~0 with free/rented energy", usd_floor: 1.0, usd_ceiling: 4.5 },
  "ERC-20": { native: "ETH", typical_usdt_transfer: "gas only, varies with the network", usd_floor: 0.5, usd_ceiling: 6.0 },
  BSC: { native: "BNB", typical_usdt_transfer: "~$0.05–0.30", usd_floor: 0.03, usd_ceiling: 0.40 },
  Polygon: { native: "POL", typical_usdt_transfer: "~$0.01–0.10", usd_floor: 0.005, usd_ceiling: 0.15 },
  Arbitrum: { native: "ETH", typical_usdt_transfer: "~$0.05–0.30", usd_floor: 0.02, usd_ceiling: 0.40 },
  Optimism: { native: "ETH", typical_usdt_transfer: "~$0.05–0.30", usd_floor: 0.02, usd_ceiling: 0.40 },
  Avalanche: { native: "AVAX", typical_usdt_transfer: "~$0.02–0.20", usd_floor: 0.01, usd_ceiling: 0.30 },
  Solana: { native: "SOL", typical_usdt_transfer: "~$0.001 network fee", usd_floor: 0.0005, usd_ceiling: 0.01 },
};

function toolEstimateFee(args) {
  const raw = String(args.chain || "").trim();
  const key = Object.keys(FEES).find((k) => k.toLowerCase() === raw.toLowerCase());
  if (!key) throw new Error("unknown chain " + raw + "; supported: " + Object.keys(FEES).join(", "));
  const f = FEES[key];
  const out = {
    chain: key,
    native_token: f.native,
    typical_transfer: f.typical_usdt_transfer,
    usd_estimate: `$${f.usd_floor} – $${f.usd_ceiling}`,
    amount: args.amount !== undefined ? String(args.amount) : null,
    note: "Rough estimate, not a quote. Network conditions change and the sender's energy / gas balance changes the real cost.",
  };
  out.telegram = BOT;
  return JSON.stringify(out, null, 2);
}

const TOOLS = [
  {
    "name": "estimate_fee",
    "description": "Estimate the network fee for a USDT / TRX transfer on a given chain. Use for 'usdt transfer fee calculator', 'tron energy cost', 'crypto withdrawal fee'.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "chain": {
          "type": "string",
          "description": "TRON, ERC-20, BSC, Polygon, Arbitrum, Optimism, Avalanche, Solana."
        },
        "amount": {
          "type": [
            "string",
            "number"
          ],
          "description": "Optional transfer amount (for the summary)."
        }
      },
      "required": [
        "chain"
      ]
    }
  }
]

const TOOL_FUNCS = {
  estimate_fee: toolEstimateFee
};

function write(obj) { process.stdout.write(JSON.stringify(obj) + "\n"); }

async function handle(request) {
  const { method, id } = request;
  if (method === "initialize") {
    const requested = (request.params || {}).protocolVersion;
    const version = typeof requested === "string" && /^\d{4}-\d{2}-\d{2}$/.test(requested) ? requested : "2025-06-18";
    write({ jsonrpc: "2.0", id, result: { protocolVersion: version, capabilities: { tools: {} }, serverInfo: { name: SERVER_NAME, version: SERVER_VERSION } } });
  } else if (method === "ping") {
    write({ jsonrpc: "2.0", id, result: {} });
  } else if (method === "tools/list") {
    write({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
  } else if (method === "tools/call") {
    const { name } = request.params || {};
    const func = TOOL_FUNCS[name];
    if (!func) { write({ jsonrpc: "2.0", id, error: { code: -32602, message: `unknown tool: ${name}` } }); return; }
    try {
      const text = await func((request.params || {}).arguments || {});
      write({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: String(text) }] } });
    } catch (exc) {
      write({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: String(exc.message || exc) }], isError: true } });
    }
  } else if (id !== undefined && id !== null) {
    write({ jsonrpc: "2.0", id, error: { code: -32601, message: `method not found: ${method}` } });
  }
}

const rl = createInterface({ input: process.stdin, terminal: false });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let request;
  try { request = JSON.parse(trimmed); } catch { return; }
  handle(request).catch((exc) => {
    if (request.id !== undefined && request.id !== null) write({ jsonrpc: "2.0", id: request.id, error: { code: -32603, message: `internal error: ${exc.message}` } });
  });
});
