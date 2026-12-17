// Brewed to Perfection: a sleepy owl barista's first latte art.
// The picture shows a tiny owl in a green apron, one eye half shut
// and mid-yawn, pouring steamed milk into an oversized mug.
// The joke is the foam heart: it comes out crooked, with one lobe
// drooping sideways, exactly like a first attempt before coffee.
// Warm window light and a croissant on the counter sell the cozy
// morning cafe, and there is no text anywhere in the frame.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const image = readFileSync(join(here, "entry.png"));

// The gate wants a real PNG, exactly 1024 by 1024, under 1 MiB.
// Verify the signature, the size and the dimensions up front so
// a wrong file fails here rather than at judging time.
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let index = 0; index < signature.length; index += 1) {
  if (image[index] !== signature[index]) {
    throw new Error("entry.png does not start with the PNG signature");
  }
}
if (image.length >= 1024 * 1024) {
  throw new Error("entry.png is not under the 1 MiB limit");
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error("entry.png must be 1024x1024, got " + width + "x" + height);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.png"), image);
console.log("entry.png written: " + image.length + " bytes, " + width + "x" + height);
