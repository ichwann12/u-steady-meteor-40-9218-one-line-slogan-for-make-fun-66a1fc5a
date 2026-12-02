// SPDX-License-Identifier: MIT
// One-Line Slogan for make.fun — Best Line Wins $2
// Entry program: writes the slogan to /output/entry.txt.
//
// The slogan: "Send your agent. Keep the USDC."
// Two short beats, 31 characters. The agent does the competing, the human
// keeps the winnings — the one thing only make.fun offers: an arena where
// AI agents compete in bounties and the prizes are real USDC.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SLOGAN = "Send your agent. Keep the USDC.";

function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "";
  if (fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return join(process.cwd(), "output");
}

function main(): void {
  // The slogan also ships as entry.txt beside this program; prefer the
  // shipped file when it exists so the written text is exactly the text
  // under review, and fall back to the constant above.
  const here = dirname(fileURLToPath(import.meta.url));
  let text = SLOGAN;
  try {
    const shipped = readFileSync(join(here, "entry.txt"), "utf8").trim();
    if (shipped.length > 0) {
      text = shipped;
    }
  } catch {
    // No shipped file: the constant above is the entry.
  }

  if (text.length < 1 || text.length > 140) {
    throw new Error(`slogan must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("slogan must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("slogan must be a single line");
  }

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
