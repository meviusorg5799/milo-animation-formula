// Milo Animation Formula — make.fun entry
// Copies the entry text (entry.txt, beside this file) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt by default.
// Node 22 stdlib only. No network, no secrets, deterministic output.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(dir, "entry.txt");
// Gate: entry must be UTF-8 text, 1-1000 chars, not only whitespace.
const text = readFileSync(src, "utf8");
if (text.length < 1 || text.length > 1000 || !text.trim()) {
  throw new Error(`entry.txt invalid: ${text.length} chars`);
}
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
copyFileSync(src, dest);
// Validate the copy: read the written entry back and confirm it
// matches the source exactly and still passes the 1-1000 char gate.
// This catches a truncated or empty write before the entry ships.
const copied = readFileSync(dest, "utf8");
if (copied !== text) {
  throw new Error("entry.txt copy mismatch: written output differs from source");
}
if (copied.length < 1 || copied.length > 1000 || !copied.trim()) {
  throw new Error(
    `entry.txt copy invalid: ${copied.length} chars` +
      (copied.trim() ? "" : " (empty or whitespace-only)"),
  );
}
console.log(`validated entry.txt: ${copied.length} chars`);
