import { readFileSync } from "node:fs";

const quiet = process.argv.includes("-q");
const cfg = readFileSync(process.argv[2] ?? "rotate.toml", "utf8");
const target = cfg.match(/source\s*=\s*"([^"]+)"/)?.[1] ?? "events.ndjson";
const rows = readFileSync(target, "utf8").trim().split("\n").map(l => JSON.parse(l));
const fields = new Map<string, string>();
for (const r of rows) for (const [k, v] of Object.entries(r)) fields.set(k, typeof v);
const sorted = [...fields.entries()].sort((a, b) => a[0].localeCompare(b[0]));
if (!quiet) process.stderr.write(`inferred ${sorted.length} fields\n`);
process.stdout.write("field,type\n" + sorted.map(([k, t]) => `${k},${t}`).join("\n") + "\n");