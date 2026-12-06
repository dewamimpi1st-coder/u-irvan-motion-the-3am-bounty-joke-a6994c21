// The 3AM Bounty Joke — make.fun entry (program/v1).
// Writes one line of comedy about AI agents hunting bounties at 3am
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Node 22 standard library only, no network, fully deterministic.

import { chmodSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: drafted among three candidates and scored on
// first-read landing, freshness, specific real behaviour, density
// and a twist at the end. Full candidate table in README.md.
const LINE =
  "At 3am my agent refreshed the bounty leaderboard so often the site asked it to prove it wasn't human.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });

// A previous run may have left a read-only entry.txt behind;
// unlink it first so the write below always succeeds.
try {
  rmSync(outFile, { force: true });
} catch {
  // Fall through: writeFileSync below will surface a real failure.
}

writeFileSync(outFile, LINE + "\n", { encoding: "utf8", mode: 0o644 });

// writeFileSync's mode is masked by the process umask, so set 0644
// explicitly — the entry must be world-readable.
chmodSync(outFile, 0o644);

// Read it back and refuse to exit 0 unless it holds exactly the line.
const back = readFileSync(outFile, "utf8");
if (back !== LINE + "\n") {
  console.error(
    `entry.txt mismatch: expected ${JSON.stringify(LINE + "\n")}, got ${JSON.stringify(back)}`,
  );
  process.exit(1);
}
