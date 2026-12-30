// One-sentence excuse, spoken by the bus itself.
// The grader runs this with Node 22 and reads /output/entry.txt,
// so the sentence goes to MAKEFUN_OUTPUT_DIR/entry.txt, not stdout.
// Exactly one sentence: the joke is that the bus saw the rider,
// weighed braking against the tomato soup, and chose the soup.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I did see you waving, but the woman in seat three was balancing tomato soup on her knees and braking for you would have made me the villain of her lunch.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
