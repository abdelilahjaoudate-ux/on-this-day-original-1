import * as fs from "fs";
import * as path from "path";

const tsPath = path.resolve("./data/January/16.ts");
const fileContent = fs.readFileSync(tsPath, "utf-8");
const declIndex = fileContent.indexOf("January16Data");
const objectStart = fileContent.indexOf("{", declIndex);
const objectEnd = fileContent.lastIndexOf("}");
if (declIndex === -1 || objectStart === -1 || objectEnd === -1) {
  console.error("Failed to parse January16Data from file structure.");
  process.exit(1);
}
const objectStr = fileContent.substring(objectStart, objectEnd + 1);
const January16Data = eval(`(${objectStr})`);

const sections = [
  'events', 'war', 'moreWar', 'recordsBroken', 'moreEvents', 
  'firstTimeEver', 'moreFirstTimeEver', 'film', 'moreFilm', 
  'crimes', 'moreCrimes', 'music', 'moreMusic', 'sport', 'moreSport', 
  'birthdays', 'celebrities', 'deaths', 'weddings', 'divorces'
];

let imports = `import { DayData } from "../../types";\n`;

function toCamelCase(str: string) {
  return str.replace(/_([a-z])/g, (m, c) => c.toUpperCase());
}

for (const s of sections) {
  const items = January16Data[s] || [];
  for (const item of items) {
    if (item.article) {
      const nameStr = item.title || item.name || "article";
      let baseName = item.id ? item.id.replace(/-/g, '_').replace(/jan_?16_/i, '') : nameStr.toLowerCase().replace(/[^a-z0-9]/g, '_');
      if (baseName.match(/^[0-9]/)) baseName = 'article_' + baseName;
      if (baseName.startsWith('_')) baseName = baseName.slice(1);
      if (baseName === '') baseName = 'article_' + Math.random().toString(36).substring(7);
      
      const varName = toCamelCase(baseName) + "Article";
      
      const articleContent = `import { Article } from "../../../types";\n\nexport const ${varName}: Article = ${JSON.stringify(item.article, null, 2)};\n`;
      fs.writeFileSync(path.resolve(`./data/January/16_articles/${baseName}.ts`), articleContent, "utf-8");
      
      imports += `import { ${varName} } from "./16_articles/${baseName}";\n`;
      
      item.article = `__ARTICLE_REF_${varName}__`; // Placeholder
    }
  }
}

function serialize(obj: any, indent = 0): string {
  const pad = " ".repeat(indent);
  if (obj === null) return "null";
  if (obj === undefined) return "undefined";
  if (typeof obj === "string") {
    if (obj.startsWith('__ARTICLE_REF_')) {
      return obj.replace('__ARTICLE_REF_', '').replace('__', '');
    }
    return JSON.stringify(obj);
  }
  if (typeof obj === "number" || typeof obj === "boolean") {
    return String(obj);
  }
  if (Array.isArray(obj)) {
    if (obj.length === 0) return "[]";
    const items = obj.map(item => serialize(item, indent + 2)).join(`,\n${pad}  `);
    return `[\n${pad}  ${items}\n${pad}]`;
  }
  if (typeof obj === "object") {
    const keys = Object.keys(obj);
    if (keys.length === 0) return "{}";
    const props = keys.map(key => {
      const escapedKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
      const valStr = serialize(obj[key], indent + 2);
      return `${escapedKey}: ${valStr}`;
    }).join(`,\n${pad}  `);
    return `{\n${pad}  ${props}\n${pad}}`;
  }
  return "";
}

const serialized = serialize(January16Data, 0);
const finalOutput = `${imports}\nexport const January16Data: DayData = ${serialized};\n`;

fs.writeFileSync(tsPath, finalOutput, "utf-8");
console.log("Extraction complete.");
