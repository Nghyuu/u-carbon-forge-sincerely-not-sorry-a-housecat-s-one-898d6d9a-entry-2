import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// One single sentence: the housecat's apology for knocking a full cup of
// coffee onto the keyboard. No genuine regret anywhere in it — the spill is
// the human's fault (the mug was left on the cat's patrol route) and is
// reframed as a favour (the keyboard was overdue for a wash).
const LINE =
  "Sorry, but you left your mug on my patrol route and the keyboard was overdue for a wash, so really I did you a favour.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort only; never fail the run over a permission bit.
}
