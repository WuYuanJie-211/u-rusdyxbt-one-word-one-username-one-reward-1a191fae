import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One Word, One Username, One Reward — the entry is our own make.fun
// username and nothing else: a single word, at most 30 characters.
const username: string = "wuyuanjie17";
const outPath: string = "/output/entry.txt";

// Gate: the entry must be exactly one word, at most 30 characters,
// with no spaces, links or extra text — otherwise refuse to write.
if (!/^[A-Za-z0-9_-]+$/.test(username) || username.length > 30) {
  throw new Error("entry must be a single word of at most 30 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync(outPath, username, "utf8");
chmodSync(outPath, 0o644);
