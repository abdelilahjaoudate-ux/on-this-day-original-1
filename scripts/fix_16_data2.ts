import * as fs from "fs";
import * as path from "path";
const tsPath = path.resolve("./data/January/16.ts");
const content = fs.readFileSync(tsPath, "utf-8");
const replacement = content.replace('trending: [', 'celebrities: [],\n  trending: [');
fs.writeFileSync(tsPath, replacement, "utf-8");
