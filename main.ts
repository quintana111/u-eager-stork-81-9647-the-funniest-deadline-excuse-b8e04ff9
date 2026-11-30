import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I finished the report, then my laptop updated, restarted, and emailed it to my dentist instead.";

// All relative paths resolve from this script's directory, not the caller's cwd.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

function resolveFromScriptDir(p: string): string {
  return resolve(SCRIPT_DIR, p);
}

function resolveOutputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) return join(resolveFromScriptDir(outDir), "entry.txt");

  const outPath = process.env.OUTPUT_PATH;
  if (outPath) return resolveFromScriptDir(outPath);

  const arg = process.argv[2];
  if (arg) {
    const resolved = resolveFromScriptDir(arg);
    // An existing directory means "put entry.txt inside it"; anything else
    // is treated as the file path itself.
    if (existsSync(resolved) && statSync(resolved).isDirectory()) {
      return join(resolved, "entry.txt");
    }
    return resolved;
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`Wrote entry to ${outputPath}`);
