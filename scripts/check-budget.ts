import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { brotliCompressSync, constants } from "node:zlib";

interface ManifestChunk {
  file: string;
  src?: string;
  isEntry?: boolean;
  imports?: string[];
  dynamicImports?: string[];
  css?: string[];
}

const DIST = "dist";
const MANIFEST_PATH = join(DIST, ".vite", "manifest.json");

const LIMITS_KB = {
  totalColdEntryJs: 150,
  routeStartupJs: 50,
  firstViewCss: 20,
} as const;

function brotliBytes(relPath: string): number {
  const buf = readFileSync(join(DIST, relPath));
  return brotliCompressSync(buf, {
    params: { [constants.BROTLI_PARAM_QUALITY]: 11 },
  }).byteLength;
}

function fmtKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(2)} kB`;
}

if (!existsSync(MANIFEST_PATH)) {
  console.error(`Missing ${MANIFEST_PATH}. Run bun run build first.`);
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8")) as Record<string, ManifestChunk>;
const entry = Object.values(manifest).find((c) => c.isEntry);
if (!entry) {
  console.error("No entry chunk found in Vite manifest.");
  process.exit(1);
}

const seenJs = new Set<string>();
const seenCss = new Set<string>();

function collectSync(chunk: ManifestChunk | undefined) {
  if (!chunk) return;
  if (chunk.file.endsWith(".js") && !seenJs.has(chunk.file)) {
    seenJs.add(chunk.file);
  }
  for (const cssFile of chunk.css ?? []) {
    seenCss.add(cssFile);
  }
  for (const imp of chunk.imports ?? []) {
    collectSync(manifest[imp]);
  }
}

collectSync(entry);

// Find the home index route chunk (autoCodeSplitting emits it as a dynamic chunk)
const indexRouteChunk = Object.entries(manifest).find(([k]) => k.includes("routes/index.tsx"))?.[1];
const routeJs = new Set<string>();
if (indexRouteChunk) {
  const queue = [indexRouteChunk];
  while (queue.length > 0) {
    const cur = queue.shift();
    if (!cur) continue;
    if (cur.file.endsWith(".js") && !seenJs.has(cur.file) && !routeJs.has(cur.file)) {
      routeJs.add(cur.file);
    }
    for (const cssFile of cur.css ?? []) {
      seenCss.add(cssFile);
    }
    for (const imp of cur.imports ?? []) {
      const next = manifest[imp];
      if (next) queue.push(next);
    }
  }
}

let entryJsBytes = 0;
for (const f of seenJs) entryJsBytes += brotliBytes(f);

let routeJsBytes = 0;
for (const f of routeJs) routeJsBytes += brotliBytes(f);

let cssBytes = 0;
for (const f of seenCss) cssBytes += brotliBytes(f);

const totalColdJsBytes = entryJsBytes + routeJsBytes;

console.log("Brotli cold-entry budget report:");
console.log(`  Shell JS:            ${fmtKb(entryJsBytes)} (${seenJs.size} file(s))`);
console.log(
  `  Index route JS:      ${fmtKb(routeJsBytes)} (limit <= ${LIMITS_KB.routeStartupJs} kB)`,
);
console.log(
  `  Total cold-entry JS: ${fmtKb(totalColdJsBytes)} (limit <= ${LIMITS_KB.totalColdEntryJs} kB)`,
);
console.log(`  First-view CSS:      ${fmtKb(cssBytes)} (limit <= ${LIMITS_KB.firstViewCss} kB)`);

const failures: string[] = [];
if (totalColdJsBytes > LIMITS_KB.totalColdEntryJs * 1024) {
  failures.push(`Total cold-entry JS exceeded ${LIMITS_KB.totalColdEntryJs} kB`);
}
if (routeJsBytes > LIMITS_KB.routeStartupJs * 1024) {
  failures.push(`Route-specific startup JS exceeded ${LIMITS_KB.routeStartupJs} kB`);
}
if (cssBytes > LIMITS_KB.firstViewCss * 1024) {
  failures.push(`First-view CSS exceeded ${LIMITS_KB.firstViewCss} kB`);
}

if (failures.length > 0) {
  for (const msg of failures) console.error(`BUDGET FAIL: ${msg}`);
  process.exit(1);
}

console.log("All Brotli first-view budgets passed.");
