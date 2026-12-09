// Friday 5 PM Hotfix: the sharpest one-line commit message.
//
// Writes exactly one line — the git commit message for a Friday 5 PM
// production hotfix — to /output/entry.txt. The line names what broke
// (the Friday 5 PM deploy crash) and that it is fixed (production
// restored), in as few hard words as possible.
import { mkdirSync, writeFileSync } from "node:fs";

const COMMIT_LINE = "Fix Friday 5 PM deploy crash; production restored";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", COMMIT_LINE + "\n", "utf8");
