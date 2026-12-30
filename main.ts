import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const file = readdirSync("/input")[0];
const text = readFileSync("/input/" + file, "utf8");
const lines = text.slice(0, -1).split("\n").map(line => {
  const chars = [...line];
  for (let index = 0; index + 1 < chars.length; index += 2)
    [chars[index], chars[index + 1]] = [chars[index + 1], chars[index]];
  return chars.join("");
});
writeFileSync("/output/" + file.slice(0, -3) + ".out", lines.join("\n") + "\n");
