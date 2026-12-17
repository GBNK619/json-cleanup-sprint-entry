const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

// Entry program, assembled line by line so the emitted text is exact.
const lines: string[] = [
  "// Keep the first record per id, sort by numeric id, preserve all fields.",
  "const seen = new Set();",
  "const kept = [];",
  "for (const record of JSON.parse(require('fs').readFileSync(0, 'utf8'))) {",
  "  if (!seen.has(record.id)) {",
  "    seen.add(record.id);",
  "    kept.push(record);",
  "  }",
  "}",
  "kept.sort((a, b) => (a.id > b.id) - (a.id < b.id));",
  "process.stdout.write(JSON.stringify(kept));",
];

function main(): void {
  const entry: string = lines.join("\n") + "\n";
  if (entry.length < 1 || entry.length > 1000) {
    throw new Error(`entry.txt length ${entry.length} is outside 1..1000`);
  }
  if (!entry.endsWith("\n") || entry.length !== 369) {
    throw new Error(`entry.txt must be 369 chars incl. final newline, got ${entry.length}`);
  }
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
}

main();
