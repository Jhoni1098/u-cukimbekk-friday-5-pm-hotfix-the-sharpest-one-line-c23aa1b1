import { mkdirSync, writeFileSync } from "node:fs";

// Friday 5 PM production hotfix: one commit subject line, imperative mood
// as a real commit subject demands. It names what broke (the Friday 5pm
// deploy) and that it is fixed (reverted; checkout restored).
const line = "fix: revert Friday 5pm deploy; checkout restored";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
