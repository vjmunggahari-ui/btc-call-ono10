import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text =
  "BTC closes Sunday, Dec 13, at $48,450 — holding above $46,492 snaps a nine-week losing streak, and short covering into the weekly close does the rest.";

const count = [...text].length;
if (count < 1 || count > 160 || text.trim().length === 0) {
  throw new Error(
    `Gate failed: /output/entry.txt needs 1-160 Unicode code points and non-whitespace content; this text has ${count} code points.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== text) {
  throw new Error(
    "Self-check failed: /output/entry.txt read-back does not exactly equal the entry text.",
  );
}
