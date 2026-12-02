const fs = require("fs");
const path = require("path");

const line = "Three centuries of rent paid in sunlight bought you nothing but night; this sunscreen is your eviction notice, so buy the bottle and move into the morning.";

if (line.length < 1 || line.length > 199) {
  throw new Error("line must be 1-199 characters, got " + line.length);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must contain no newline");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.chmodSync(outDir, 0o755);
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, line, { encoding: "utf8", mode: 0o644 });
fs.chmodSync(outFile, 0o644);
