// Bitcoin Next Friday: One Number, One Reason — entry program.
// Writes exactly one line (159 characters) to the output file.
// No network, no input files, no randomness: the number is fixed in code.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC Fri Dec 18: $50,975. No FOMC left — the Dec 9 hike is done; nine red weeks end Sun above $46,492, and $51k is the 78.6% retrace of the $53.5k–$41.7k crash.";

// Arithmetic behind the call (see FUNNEL.md for sources):
//   crash range $53,500 - $41,700 = $11,800; 78.6% retrace =
//   $41,700 + 0.786 * $11,800 = $50,974.80 -> $50,975.
//   Gate is 1-160 characters, so refuse loudly rather than emit a bad file.
if (ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
