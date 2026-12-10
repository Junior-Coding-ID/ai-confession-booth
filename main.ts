import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf8");

// Gate: exactly one sentence, 1-200 characters, single line, no trailing newline.
const isSingleLine = !text.includes("\n");
const inRange = text.length >= 1 && text.length <= 200;
if (!isSingleLine || !inRange) {
  throw new Error(
    `Gate failed: length=${text.length}, singleLine=${isSingleLine} (need 1-200 chars, one line)`
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Characters: ${text.length}`);
