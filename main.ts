// The One Reply That Ends Any Group-Chat Argument
// Gate: one message, max 25 words, entry.txt 1-280 chars.
// This fresh reply is 22 words / 126 chars; keep it verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cold closer: a fair-summary voice note for whoever types next,
// and spoon-only reactions for everyone else. Nobody types again.
const text =
  "New rule: whoever types next must summarise both sides fairly in a voice note, while everyone else may react only with spoons.";

const wordCount = text.trim().split(/\s+/).length;
if (wordCount > 25 || text.length > 280) {
  throw new Error(`entry gate failed: ${wordCount} words, ${text.length} chars`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(`${wordCount} words, ${text.length}/280 chars: ${text}`);
