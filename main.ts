// One Packet, One Genius Upgrade — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). One vivid sentence naming the single best upgrade that turns a packet of instant noodles into a restaurant-grade bowl.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Drop a jammy six-minute egg into the broth and split it open — its golden yolk melts into the noodles, turning a plain packet into a silky, restaurant-rich bowl.";

// The gate only accepts 1 to 180 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 180) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-180`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
