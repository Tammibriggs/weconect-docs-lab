// Points git at the repo's hooks in .githooks/, so `npm install` sets them up.
// Run by the `prepare` script. CI installs with --ignore-scripts, so it skips
// this. Outside a git checkout, such as a downloaded ZIP, it does nothing.
import { execFileSync } from "node:child_process";

try {
  execFileSync("git", ["rev-parse", "--is-inside-work-tree"], { stdio: "ignore" });
} catch {
  process.exit(0);
}

execFileSync("git", ["config", "core.hooksPath", ".githooks"]);
