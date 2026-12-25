# mcp-crypto-fee-calculator

Estimate crypto transfer fees across supported networks.

An MCP server for AI agents: estimate crypto transfer fees across supported networks. Works over stdio, zero runtime dependencies (Node 18+), MIT.

> Live companion bot: **[@getkickdrop_bot](https://t.me/getkickdrop_bot?start=src_mcp_cryptofeecalculator)** — daily USDT drops for Kick viewers ($20–$500, USDT TRC-20 / ERC-20, no KYC) and a free wallet AML check. It is a separate promo resource, not part of the tool's contract.

## Install

```bash
claude mcp add mcp-crypto-fee-calculator -- npx -y mcp-crypto-fee-calculator@1.0.0
```

## Tools

- `estimate_fee` — Estimate the network fee for a USDT / TRX transfer on a given chain.

## Links

- Telegram: https://t.me/getkickdrop_bot?start=src_mcp_cryptofeecalculator
- Guide: https://turnazeynep081.github.io/heleket-invoice-archive-docs/
- Registry: https://registry.modelcontextprotocol.io/v0/servers?search=io.github.turnazeynep081/mcp-crypto-fee-calculator

## Related tools

- [mcp-tron-usdt-tools](https://github.com/turnazeynep081/mcp-tron-usdt-tools)
- [mcp-crypto-payment-link](https://github.com/turnazeynep081/mcp-crypto-payment-link)
- [mcp-usdt-transaction-check](https://github.com/turnazeynep081/mcp-usdt-transaction-check)
- [crypto-mcp-list](https://github.com/turnazeynep081/crypto-mcp-list) — the whole suite in one list

## FAQ

**Is it free?** Yes — the tool is MIT and runs locally with no API key.

**Does it need an API key?** No for the offline tools; TronGrid lookups use its public endpoint.

**Where do USDT drops / wallets come from?** The companion bot https://t.me/getkickdrop_bot?start=src_mcp_cryptofeecalculator.

## Licence

MIT
