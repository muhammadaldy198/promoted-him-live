import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
// A laptop excuse at one percent battery.

const line =
  "Dying at 1%: I've frozen your face on camera, typed 'agreed' 386 times, and your boss promoted him. Tomorrow, you're live.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
