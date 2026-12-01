import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const tsPath = path.resolve("./data/January/16.ts");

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

async function updateFile(key: string, newItems: any[]) {
  if (!newItems || newItems.length === 0) return;
  let content = fs.readFileSync(tsPath, "utf-8");
  const startIndex = content.indexOf("{", content.indexOf("January16Data"));
  const objectStr = content.substring(startIndex, content.lastIndexOf("}") + 1);
  let data;
  try {
     data = eval(`(${objectStr})`);
  } catch(e) {
     console.error("Eval failed", e);
     return;
  }
  
  if (key === "celebrities") {
    data[key] = newItems.map((i: any) => ({
      year: String(i.year),
      name: i.name || i.title || "Unknown",
      description: i.description || i.text || ""
    }));
  } else {
    data[key] = newItems.map((i: any) => ({
      year: String(i.year),
      title: String(i.title || i.name || "Unknown"),
      text: String(i.text || i.description || "")
    }));
  }

  const imports = content.substring(0, content.indexOf("export const January16Data"));
  const finalOutput = `${imports}export const January16Data: DayData = ${serialize(data, 0)};\n`;
  fs.writeFileSync(tsPath, finalOutput, "utf-8");
}

async function main() {
  const categories = [
    { key: "moreFirstTimeEver", name: "First Time Ever Archives", count: 25 },
    { key: "moreWar", name: "War Archives", count: 25 },
    { key: "moreFilm", name: "Film & TV Archives", count: 25 },
    { key: "moreCrimes", name: "Crimes Archives", count: 25 },
    { key: "moreMusic", name: "Music Archives", count: 25 },
    { key: "moreSport", name: "Sport Archives", count: 25 },
    { key: "celebrities", name: "Living Celebrity Birthdays", count: 6 },
  ];

  for (const cat of categories) {
    const prompt = `Generate exactly ${cat.count} highly verified historical events for January 16 for the category '${cat.name}'.
Respond strictly in JSON array format matching this schema:
[{ "year": "YYYY", "title": "...", "text": "..." }]
Make sure to mix eras and NOT repeat general knowledge.`;
    console.log(`Generating ${cat.name}...`);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an expert historian. No hallucination. Only verified January 16 events. Output ONLY valid JSON array.",
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });
      let text = response.text?.trim() || "[]";
      text = text.replace(/^[`\s]*json/, '').replace(/[`\s]*$/, '');
      const items = JSON.parse(text);
      await updateFile(cat.key, items);
      console.log(`Saved ${cat.key}`);
    } catch (e: any) {
      console.error(`Failed ${cat.name}:`, e.message);
    }
  }
  console.log("Done updating 16.ts!");
}

main().catch(console.error);
