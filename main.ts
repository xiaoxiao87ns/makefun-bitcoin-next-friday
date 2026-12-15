import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.OUTPUT_DIR || "/output";
const entry =
  "$42,180 next Friday: third straight day of US spot ETF outflows keeps forced selling into thin bids after the long liquidation flush.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
