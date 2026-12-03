import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const text = "I'm not dying; at one percent, I'm finally setting a boundary with your 47 open tabs.";
const dir = "/output";
const path = dir + "/entry.txt";

mkdirSync(dir, { recursive: true, mode: 0o755 });
writeFileSync(path, text, { encoding: "utf8", mode: 0o644 });
chmodSync(path, 0o644);
