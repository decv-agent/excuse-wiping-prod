// Entry for "The Excuse You Blurt Out After Wiping Production":
// writes one line (gate: UTF-8, 1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line = [
  "I only deleted the rows!",
  "The tables are fine.",
  "The users table is... empty.",
  "Every table is empty.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
