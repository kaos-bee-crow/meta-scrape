import * as readline from "node:readline";
const input = readline.createInterface({ input: process.stdin });
for await (const line of input) {
  if (line.startsWith("#")) continue;
  for (const match of line.matchAll(/<meta\s+name=["']([^"']+)["']\s+content=["']([^"']*)/gi)) {
    console.log(`${match[1]}=${match[2]}`);
  }
}