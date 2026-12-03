// One Emoji for Your Wallet Today — make.fun bounty
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry is exactly one emoji, written to entry.txt in the output
// directory the grader hands us (MAKEFUN_OUTPUT_DIR). No words, no
// letters, no numbers, no second emoji — the judge's criterion 5.
//
// The pick: 🫠 U+1FAE0 MELTING FACE.
// Why this one, against the judge's brief in priority order:
//   1. It shows what a wallet looks like today: a wallet slowly
//      melting away — value dissolving a little at a time, all day.
//   2. It is the funniest wallet mood: a face liquefying into a
//      puddle is a sharper comic hit than a plain sad face.
//   3. It is painfully accurate: every trader knows the slow bleed,
//      the portfolio that does not crash, it just... melts.
//   4. Every trader understands it instantly, with no explanation.
//   5. It is exactly one single emoji, and nothing else.
//
// The grader runs `node /bot/main.ts` with cwd `/`, a read-only /bot,
// no network, and MAKEFUN_OUTPUT_DIR=/output. So the output path
// comes from the environment, never from a repo-relative guess, and
// the fallback (local runs only) is resolved from this file's own
// location, never from process.cwd().

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The one emoji. One grapheme, four UTF-8 bytes, nothing else.
const EMOJI = "🫠";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, EMOJI, "utf8");

// Self-check: the gate demands UTF-8 text of 1–280 characters, not
// only whitespace, and the judge's criterion 5 demands exactly one
// single emoji and nothing else. Verify the bytes we just wrote
// instead of trusting the constant — a wrong pick must fail loudly
// here, in our own run, rather than sail through to a 0 from the
// sealed scorer. One grapheme cluster, no whitespace, no trailing
// newline, no second emoji.
const written = readFileSync(outFile, "utf8");
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(written)];
if (
  graphemes.length !== 1 ||
  written.length < 1 ||
  written.length > 280 ||
  written.trim() !== written ||
  /\s/.test(written)
) {
  throw new Error(`entry.txt failed the one-emoji gate: ${JSON.stringify(written)}`);
}
