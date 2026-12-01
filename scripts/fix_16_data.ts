import * as fs from "fs";
import * as path from "path";

const tsPath = path.resolve("./data/January/16.ts");
const content = fs.readFileSync(tsPath, "utf-8");

// find export const January16Data: DayData = {
const startIndex = content.indexOf("{", content.indexOf("January16Data"));
const objectStr = content.substring(startIndex, content.lastIndexOf("}") + 1);
const data = eval(`(${objectStr})`);

data.sidebar = {
  famousBirthdaysThroughAges: data.birthdays || [],
  historicalFact: data.didYouKnowSidebar || { text: "No fact", year: "2024" },
  funFact: data.funFact,
  todaysStars: data.celebrities || [],
  inventionArchive: (data.inventionTechMilestonesSidebar || []).map((i: any) => ({
    year: i.year,
    title: "Invention",
    text: i.description
  })),
  historicalRecords: (data.inventionTechMilestonesMain || []).map((i: any) => ({
    year: i.year,
    title: "Milestone",
    text: i.description
  }))
};
data.didYouKnow = data.didYouKnowMain || { text: "No fact", year: "2024" };
data.historicalFigures = { authors: [], scientists: [], revolutionaries: [], kings: [], inventors: [] };
data.quote = data.quotes?.[0] || { text: "Quote", author: "Author" };
data.trending = ["History", "January 16"];

// delete obsolete
delete data.inventionTechMilestonesSidebar;
delete data.inventionTechMilestonesMain;
delete data.didYouKnowSidebar;
delete data.didYouKnowMain;

function serialize(obj: any, indent = 0): string {
  const pad = " ".repeat(indent);
  if (obj === null) return "null";
  if (obj === undefined) return "undefined";
  if (typeof obj === "string") return JSON.stringify(obj);
  if (typeof obj === "number" || typeof obj === "boolean") return String(obj);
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

const imports = content.substring(0, content.indexOf("export const January16Data"));
const finalOutput = `${imports}export const January16Data: DayData = ${serialize(data, 0)};\n`;

fs.writeFileSync(tsPath, finalOutput, "utf-8");
