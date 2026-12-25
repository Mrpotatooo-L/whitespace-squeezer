// Squeeze every run of whitespace on stdin down to a single space.
import { readFileSync } from "node:fs";

const text = readFileSync(0, "utf8");
process.stdout.write(text.replace(/\s+/g, " "));
