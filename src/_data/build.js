import { execSync } from "node:child_process";

// The footer's "Last updated" date: the date of the commit being built, so it moves
// with every change that is published. Falls back to today outside a git checkout.
export default function () {
  let updated;
  try {
    updated = execSync("git log -1 --format=%cs", { encoding: "utf8" }).trim();
  } catch {}
  return { updated: updated || new Date().toISOString().slice(0, 10) };
}
