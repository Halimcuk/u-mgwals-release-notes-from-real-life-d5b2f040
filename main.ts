// Release Notes From Real Life — one brutally honest changelog line.
// Writes exactly one line (149 characters) to /output/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v0.0.1: gym membership renewed for the fourth year running. Visits this year: zero. The treadmill misses you less than the monthly direct debit does.";

// Guard: the gate only accepts one line of 1-160 characters, so fail
// loudly here instead of shipping a line the scorer would refuse.
if (ENTRY.length > 160 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of at most 160 characters, got ${ENTRY.length}`);
}

const outDir = "/output";

// Create /output when it is missing, then clear its contents one entry
// at a time. Never remove /output itself: the grader mounts it as a
// volume, and removing the mount point fails with EBUSY.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
