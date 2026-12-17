import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Brewed to Perfection — one 1024x1024 PNG, no text.
// A tiny sleepy owl barista in a green apron, one eye half-shut and
// yawning, pours steamed milk into a big mug; the foam heart comes out
// hilariously crooked, one lobe drooping sideways.
// Morning window light and a croissant sell the cozy cafe moment.
const here = dirname(fileURLToPath(import.meta.url));
const png = readFileSync(join(here, "entry.png"));

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < PNG_MAGIC.length; i++) {
  if (png[i] !== PNG_MAGIC[i]) throw new Error("entry.png is not a PNG");
}
if (png.length > 1048576) throw new Error("entry.png over the 1 MiB gate");
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, gate wants 1024x1024`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`wrote entry.png (${png.length} bytes, ${width}x${height})`);
