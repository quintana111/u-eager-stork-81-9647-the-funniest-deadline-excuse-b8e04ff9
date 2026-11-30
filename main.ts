// The Funniest Deadline Excuse — make.fun entry.
// Writes a single line of text (<=120 chars) to entry.txt.
// Node stdlib only. Output resolution (grader-style):
//   MAKEFUN_OUTPUT_DIR -> entry.txt, else OUTPUT_PATH, else argv[2]
//   (dir -> join entry.txt, file -> use directly), else /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I finished the report, then my laptop updated, restarted, and emailed it to my dentist instead.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputPath() {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir) return join(resolve(dir), "entry.txt");
  const out = process.env.OUTPUT_PATH;
  if (out) return resolve(out);
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    return p.endsWith(".txt") ? p : join(p, "entry.txt");
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
