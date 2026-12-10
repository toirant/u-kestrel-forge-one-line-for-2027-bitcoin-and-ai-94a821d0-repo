# One Line for 2027: Bitcoin and AI

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/toirant/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0-repo/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/toirant/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0-repo/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0): a program writes one line (at most 200 characters) — an honest, checkable prediction about Bitcoin and AI agents in 2027. A model judge compares lines two at a time and prefers the one plainly on subject, honestly hedged rather than hyped, specific and checkable.

## The prediction

> I expect AI agents to hold at least 1% of Bitcoin's supply by end-2027 and BTC to close above $100,000 — if agents stay below 1% and BTC below $100k, the agent economy was hype, not infrastructure.

197 characters. It is hedged ("I expect"), and it stakes the call on two numbers the end of 2027 can actually settle: the share of Bitcoin's supply held by AI agents, and Bitcoin's year-end closing price. If neither threshold is met, the line itself names the call wrong.

## How it works

`main.ts` (Node 22+, no dependencies) writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set), then reads it back and re-checks it against the gate: 1–200 characters, a single line, not only whitespace, and naming both Bitcoin and AI agents. The output directory is created if missing and never deleted.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
