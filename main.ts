// One Packet, One Genius Upgrade — a single-sentence entry.
// The upgrade: a jammy six-minute egg; its yolk turns instant noodles silky.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 180;
const ENTRY_FILE = "entry.txt";

const UPGRADE_LINE =
  "Drop a jammy six-minute egg into the broth and split it open — its golden yolk melts into the noodles, turning a plain packet into a silky, restaurant-rich bowl.";

function entryDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function checkLine(line: string): void {
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${size}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkLine(UPGRADE_LINE);
  const dir = entryDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, ENTRY_FILE);
  writeFileSync(target, UPGRADE_LINE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== UPGRADE_LINE) {
    throw new Error("written entry does not match");
  }
  console.log(`wrote ${[...UPGRADE_LINE].length} chars to ${target}`);
}

main();
