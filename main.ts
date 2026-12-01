// Tiny Robot Coffee Buddy Art Jam — entry program.
//
// Writes the entry image to /output/entry.png by copying the committed
// artifact. The grader sandbox has no image tools, so this program does no
// image processing at all: it only copies the finished PNG.
//
// Gate guard: the committed file must be a real PNG inside the bounty caps
// (<=1024x1024 px, <=1 MiB) before it is copied, so a bad artifact fails
// loudly here instead of silently passing a broken file to the judge.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(here, "entry.png");

const bytes = readFileSync(src);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) throw new Error("entry.png is not a PNG");
if (bytes.length > 1048576) throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height}, over the 1024 cap`);
console.log(`entry.png OK: ${width}x${height}, ${bytes.length} bytes`);

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(`wrote ${join(outDir, "entry.png")}`);
