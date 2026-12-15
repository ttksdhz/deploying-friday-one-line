// SPDX-License-Identifier: MIT
// Entry point for the make.fun bounty
// "One Line, Real Pain: Deploying on a Friday".
// Deterministic: writes the single entry line to /output/entry.txt
// and prints it to stdout. No network access, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { generateEntry } from "./generator.js";

const entry = generateEntry();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry);
