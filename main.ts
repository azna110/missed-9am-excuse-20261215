// Missed the 9 AM call: one believable, funny line, no alarm/traffic cliches.
// The sting is recognition: punctual, prepared, and confidently alone
// in the wrong meeting because the old link was still pinned.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I joined at 9 sharp — muted, camera off, presenting confidently to last week's empty meeting link.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
