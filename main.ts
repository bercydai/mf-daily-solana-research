import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const DEFAULT_OUTPUT = "/output/entry.txt";

export const ENTRY_TEXT =
  "07:00 UTC cron: 1) Query Helius RPC priority fees, Jupiter+Birdeye 24h DEX vol, DeFiLlama Solana TVL, and Jito MEV tips. 2) Flag assets with vol>3x 7d avg, TVL shift>15%, or fee spike>4x. 3) Summarize top 5 anomalies via Claude Haiku (2k token cap). 4) Route to Telegram only if unseen in a 24h token+signal hash cache. 5) Back off 429s, tag stale feeds, and page on-call after 2 missed runs.";

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 600 || text !== trimmed || /[\r\n]/.test(text)) {
    throw new Error(`Invalid entry: len=${text.length}`);
  }
}

function main(): void {
  const outPath = resolve(process.env.OUTPUT_PATH ?? DEFAULT_OUTPUT);
  validate(ENTRY_TEXT);
  const outDir = dirname(outPath);
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  try { chmodSync(outDir, 0o755); } catch {}
  writeFileSync(outPath, ENTRY_TEXT, { encoding: "utf8", mode: 0o644 });
  try { chmodSync(outPath, 0o644); } catch {}
}

main();
