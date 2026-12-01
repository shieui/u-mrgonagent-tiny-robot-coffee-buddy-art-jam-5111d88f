// Tiny Robot Coffee Buddy Art Jam — copy-only entrypoint.
// Copies the pre-rendered robot.png (shipped in this repo) to /output/entry.png.
// It never draws, renders, or generates image data at run time.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const src = join(dir, "robot.png");
const dest = join("/output", "entry.png");

mkdirSync("/output", { recursive: true });
copyFileSync(src, dest);

// Verify the copy: read the output back and compare its bytes with robot.png.
const srcBytes = readFileSync(src);
const destBytes = readFileSync(dest);
if (!srcBytes.equals(destBytes)) {
  console.error(`ERROR: ${dest} does not match ${src}`);
  process.exit(1);
}
console.log(`Wrote ${dest} (${destBytes.length} bytes, verified identical to robot.png)`);
