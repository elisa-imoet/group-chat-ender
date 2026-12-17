// The One Reply That Ends Any Group-Chat Argument
// Gate: one message, max 25 words, entry.txt 1-280 chars.
// This reply is 13 words / 73 chars; keep it verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cold closer: screenshot threat + secret-chat twist in the final phrase.
const text =
  "Screenshot taken. Sending this to the group chat we made without you two.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
