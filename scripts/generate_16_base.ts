import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function generateCategory(category: string, count: number, schema: any, description: string) {
  const prompt = `Generate exactly ${count} highly verified historical events for January 16 for the category '${category}'.
${description}
Respond strictly in JSON array format matching the schema.`;

  let attempt = 0;
  while (attempt < 3) {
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
      const text = response.text?.trim() || "[]";
      const cleaned = text.replace(/^[\`\s]*json/, '').replace(/[\`\s]*$/, '');
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed) && parsed.length >= count * 0.8) {
        return parsed;
      }
    } catch (e: any) {
      console.warn(`Error generating ${category}: ${e.message}`);
    }
    attempt++;
    await delay(2000);
  }
  return [];
}

const eventSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      year: { type: Type.STRING },
      title: { type: Type.STRING },
      text: { type: Type.STRING }
    },
    required: ["year", "title", "text"]
  }
};

const personSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      year: { type: Type.STRING },
      name: { type: Type.STRING },
      description: { type: Type.STRING }
    },
    required: ["year", "name", "description"]
  }
};

const quoteSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      quote: { type: Type.STRING },
      name: { type: Type.STRING }
    },
    required: ["quote", "name"]
  }
};

const factSchema = {
  type: Type.OBJECT,
  properties: {
    text: { type: Type.STRING },
    date: { type: Type.STRING }
  },
  required: ["text", "date"]
};

const techSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      year: { type: Type.STRING },
      description: { type: Type.STRING }
    },
    required: ["year", "description"]
  }
};

async function main() {
  const tsPath = path.resolve("./data/January/16.ts");
  
  // Read existing data if any
  let currentDataStr = fs.readFileSync(tsPath, 'utf8');
  let data: any = { events: [] };
  
  const categories = [
    { key: "events", count: 8, schema: eventSchema, desc: "Main Historical Events. Focus on general political history, major societal changes." },
    { key: "moreEvents", count: 25, schema: eventSchema, desc: "General Archives. General political history, major societal changes." },
    { key: "firstTimeEver", count: 12, schema: eventSchema, desc: "First Time Ever. Verified, famous firsts." },
    { key: "moreFirstTimeEver", count: 25, schema: eventSchema, desc: "First Time Ever Archives." },
    { key: "war", count: 15, schema: eventSchema, desc: "War & Conflicts. Battles, treaties, declarations." },
    { key: "moreWar", count: 25, schema: eventSchema, desc: "War Archives." },
    { key: "film", count: 10, schema: eventSchema, desc: "Film & Television." },
    { key: "moreFilm", count: 25, schema: eventSchema, desc: "Film & TV Archives." },
    { key: "crimes", count: 10, schema: eventSchema, desc: "Crimes & Thefts." },
    { key: "moreCrimes", count: 25, schema: eventSchema, desc: "Crimes Archives." },
    { key: "music", count: 20, schema: eventSchema, desc: "Music." },
    { key: "moreMusic", count: 25, schema: eventSchema, desc: "Music Archives." },
    { key: "sport", count: 15, schema: eventSchema, desc: "Sports." },
    { key: "moreSport", count: 25, schema: eventSchema, desc: "Sport Archives." },
    { key: "birthdays", count: 6, schema: personSchema, desc: "Famous Birthdays (Historical Giants)." },
    { key: "celebrities", count: 6, schema: personSchema, desc: "Celebrity Birthdays. Living or highly contemporary celebrities." },
    { key: "deaths", count: 6, schema: personSchema, desc: "Famous Deaths. Include death year in description." },
    { key: "weddings", count: 5, schema: personSchema, desc: "Famous Weddings." },
    { key: "divorces", count: 5, schema: personSchema, desc: "Famous Divorces." },
    { key: "recordsBroken", count: 5, schema: eventSchema, desc: "Records Broken." },
    { key: "quotes", count: 5, schema: quoteSchema, desc: "Quotes from the Greats." },
    { key: "inventionTechMilestonesSidebar", count: 5, schema: techSchema, desc: "Invention Tech Milestones Sidebar." },
    { key: "inventionTechMilestonesMain", count: 5, schema: techSchema, desc: "Invention Tech Milestones Main." },
  ];

  const promises = categories.map(async (cat) => {
    console.log(`Generating ${cat.key}...`);
    const result = await generateCategory(cat.key, cat.count, cat.schema, cat.desc);
    return { key: cat.key, result };
  });
  const results = await Promise.all(promises);
  for (const r of results) {
    data[r.key] = r.result;
  }

  const [didYouKnowSidebar, didYouKnowMain, funFact] = await Promise.all([
    generateCategory("didYouKnowSidebar", 1, { type: Type.ARRAY, items: factSchema }, "Did You Know (Sidebar). 1 fascinating fact."),
    generateCategory("didYouKnowMain", 1, { type: Type.ARRAY, items: factSchema }, "Did You Know (Main). 1 fascinating fact."),
    generateCategory("funFact", 1, { type: Type.ARRAY, items: factSchema }, "Fun Fact About The Date.")
  ]);

  data.didYouKnowSidebar = didYouKnowSidebar[0] || { text: "Fact", date: "January 16, 2024" };
  data.didYouKnowMain = didYouKnowMain[0] || { text: "Fact", date: "January 16, 2024" };
  data.funFact = funFact[0] || { text: "Fact", date: "January 16, 2024" };

  const finalOutput = `import { DayData } from "../../types";\n\nexport const January16Data: DayData = ${JSON.stringify({
    date: "January 16",
    headline: "Today in History: January 16",
    ...data
  }, null, 2)};\n`;
  
  fs.writeFileSync(tsPath, finalOutput, 'utf8');
  console.log("Done generating base structure.");
}

main().catch(console.error);
