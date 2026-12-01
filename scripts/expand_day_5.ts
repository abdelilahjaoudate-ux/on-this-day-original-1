import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini SDK
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const arg = process.argv[2]; // optional category argument

// Import currently declared January 5 data
import { January5Data } from "../data/January/5";
const jan5 = { ...January5Data };

// Configuration of Target Counts (matching January 3 dataset)
const config = {
  events: { targetCount: 8, withArticles: 8 },
  war: { targetCount: 7, withArticles: 7 },
  moreWar: { targetCount: 27, withArticles: 0 },
  recordsBroken: { targetCount: 7, withArticles: 0 },
  moreEvents: { targetCount: 26, withArticles: 9 },
  firstTimeEver: { targetCount: 6, withArticles: 6 },
  moreFirstTimeEver: { targetCount: 29, withArticles: 0 },
  film: { targetCount: 7, withArticles: 7 },
  moreFilm: { targetCount: 11, withArticles: 0 },
  crimes: { targetCount: 6, withArticles: 6 },
  moreCrimes: { targetCount: 18, withArticles: 1 },
  music: { targetCount: 6, withArticles: 6 },
  moreMusic: { targetCount: 40, withArticles: 0 },
  sport: { targetCount: 5, withArticles: 5 },
  moreSport: { targetCount: 22, withArticles: 0 },
  birthdays: { targetCount: 6, withArticles: 6 },
  celebrities: { targetCount: 6, withArticles: 6 },
  deaths: { targetCount: 6, withArticles: 6 },
  weddings: { targetCount: 4, withArticles: 0 },
  divorces: { targetCount: 4, withArticles: 0 },
};

// Schemas
const articleSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    year: { type: Type.STRING },
    urlSlug: { type: Type.STRING },
    metaDescription: { type: Type.STRING },
    introduction: { type: Type.STRING },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          heading: { type: Type.STRING },
          content: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["heading", "content"]
      }
    },
    conclusion: { type: Type.STRING },
    faqs: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          answer: { type: Type.STRING }
        },
        required: ["question", "answer"]
      }
    },
    internalLinks: { type: Type.ARRAY, items: { type: Type.STRING } },
    externalSources: { type: Type.ARRAY, items: { type: Type.STRING } }
  },
  required: ["title", "year", "urlSlug", "metaDescription", "introduction", "sections", "conclusion", "faqs", "internalLinks", "externalSources"]
};

const hEventSchemaWithArticle = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    year: { type: Type.STRING },
    title: { type: Type.STRING },
    text: { type: Type.STRING },
    article: articleSchema
  },
  required: ["id", "year", "title", "text", "article"]
};

// Simplified Event Schema
const hEventSchemaSimple = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    year: { type: Type.STRING },
    title: { type: Type.STRING },
    text: { type: Type.STRING }
  },
  required: ["id", "year", "title", "text"]
};

const hPersonSchemaWithArticle = {
  type: Type.OBJECT,
  properties: {
    year: { type: Type.STRING },
    name: { type: Type.STRING },
    description: { type: Type.STRING },
    article: articleSchema
  },
  required: ["year", "name", "description", "article"]
};

const hPersonSchemaSimple = {
  type: Type.OBJECT,
  properties: {
    year: { type: Type.STRING },
    name: { type: Type.STRING },
    description: { type: Type.STRING }
  },
  required: ["year", "name", "description"]
};

const simpleWedDivSchema = {
  type: Type.OBJECT,
  properties: {
    year: { type: Type.STRING },
    name: { type: Type.STRING },
    description: { type: Type.STRING }
  },
  required: ["year", "name", "description"]
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function cleanAndParseJSON(rawText: string): any {
  let cleaned = rawText.trim();
  // Strip code block formatted backticks
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(json)?/, "");
  }
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  cleaned = cleaned.trim();
  // Clean up any trailing commas that break strict JSON.parse
  cleaned = cleaned.replace(/,\s*([\}\]])/g, "$1");
  return JSON.parse(cleaned);
}

async function generateItems(
  category: string,
  neededCount: number,
  neededArticles: number,
  schemaType: "event_rich" | "event_simple" | "person_rich" | "person_simple" | "wed_div",
  existingKeys: string[] = []
): Promise<any[]> {
  console.log(`Generating ${neededCount} items for [${category}] (Articles required: ${neededArticles})`);

  const systemInstruction = "You are a detailed academic historian. Generate high-quality and authentic historical entries for January 5.";

  let formatTemplate = "";
  if (schemaType === "event_rich") {
    formatTemplate = `[
  {
    "id": "jan-05-unique-id",
    "year": "YearString",
    "title": "Title of Event",
    "text": "A beautiful, complete human-written sentence summarizing the event on January 5.",
    "article": {
      "title": "Rich Educational Title",
      "year": "YearString",
      "urlSlug": "kebab-case-slug",
      "metaDescription": "150-160 characters summary",
      "introduction": "An engaging introduction paragraph of 4-6 sentences.",
      "sections": [
        {
          "heading": "Interesting Subheading",
          "content": [
            "Paragraph 1 containing deep, interesting educational and historical facts with solid details.",
            "Paragraph 2 expanding on the history, actions, figures involved, and outcomes."
          ]
        }
      ],
      "conclusion": "A solid concluding paragraph reflecting on historical legacy.",
      "faqs": [
        { "question": "Relevant interesting question?", "answer": "Informative precise historical answer." }
      ],
      "internalLinks": ["Related historical topic 1", "Related historical topic 2", "Related historical theme 3"],
      "externalSources": ["Authoritative archive, museum, or books 1", "Source or books 2", "Source or books 3"]
    }
  }
]`;
  } else if (schemaType === "event_simple") {
    formatTemplate = `[
  {
    "id": "jan-05-unique-id",
    "year": "YearString",
    "title": "Title of Event",
    "text": "A single complete human-written sentence summarizing the event."
  }
]`;
  } else if (schemaType === "person_rich") {
    formatTemplate = `[
  {
    "year": "YearString",
    "name": "Full Name",
    "description": "One elegant sentence explaining who they were.",
    "article": {
      "title": "Rich Biography Title",
      "year": "YearString",
      "urlSlug": "kebab-case-slug",
      "metaDescription": "150-160 characters summary of their life and legacy",
      "introduction": "An engaging introduction paragraph of 4-6 sentences summarizing their early life and rise.",
      "sections": [
        {
          "heading": "Achievements and Impact",
          "content": [
            "Paragraph 1 detailing their prime years, main contributions, and background.",
            "Paragraph 2 detailing the societal reception, historical results, and interesting details."
          ]
        }
      ],
      "conclusion": "A concluding paragraph reflecting on their permanent legacy.",
      "faqs": [
        { "question": "Key biographical question?", "answer": "Informative precise historical answer." }
      ],
      "internalLinks": ["Related historian topic 1", "Related topic 2", "Related theme 3"],
      "externalSources": ["Primary archive, memoir, or biography 1", "Authoritative book 2", "Source 3"]
    }
  }
]`;
  } else if (schemaType === "person_simple") {
    formatTemplate = `[
  {
    "year": "YearString",
    "name": "Full Name",
    "description": "One elegant sentence explaining who they were."
  }
]`;
  } else if (schemaType === "wed_div") {
    formatTemplate = `[
  {
    "year": "YearString",
    "name": "Famous Couple names (e.g., Elton John & Renate Blauel)",
    "description": "A single sentence explaining the union or partition on January 5."
  }
]`;
  }

  const prompt = `
For the date of January 5 in history, generate exactly ${neededCount} unique and realistic historical records in the category: '${category}'.
${neededArticles > 0 ? `Exactly ${neededArticles} records MUST be fully detailed with an 'article' object. Other records must NOT contain an 'article'.` : `No records should contain an 'article'.`}

You MUST respond with valid JSON matching EXACTLY the following structure:
${formatTemplate}

CRITICAL RULES:
1. Ensure the events are historically accurate and occurred on January 5.
2. For IDs or slugs, use clean kebab-case.
3. For years, ensure they are numeric strings (e.g., "1923" or "1592" or "2015").
4. Avoid duplicate descriptions or repeating these entries already in the dataset: ${JSON.stringify(existingKeys)}.
5. Pay extreme care to JSON syntax. Output ONLY raw, unescaped JSON, without any markdown enclosing fences (no \`\`\`json).
`;

  const maxRetries = 4;
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json"
        },
      });

      const text = response.text?.trim() || "[]";
      return cleanAndParseJSON(text);
    } catch (err: any) {
      attempt++;
      console.warn(`[Attempt ${attempt}/${maxRetries}] Failed to generate for [${category}]: ${err.message}`);
      if (attempt >= maxRetries) {
        throw err;
      }
      let backoffMs = attempt * 5000;
      if (err.message && (err.message.includes("429") || err.message.toLowerCase().includes("quota"))) {
        backoffMs = 32000;
      }
      console.warn(`Sleeping for ${backoffMs}ms before retrying...`);
      await delay(backoffMs);
    }
  }
  return [];
}

function serialize(obj: any, indent = 0): string {
  const pad = " ".repeat(indent);
  if (obj === null) return "null";
  if (obj === undefined) return "undefined";
  if (typeof obj === "string") {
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

function saveFile() {
  const serialized = serialize(jan5, 0);
  const fileContent = `import { DayData } from "../../types";\n\nexport const January5Data: DayData = ${serialized};\n`;
  const destPath = path.resolve("./data/January/5.ts");
  fs.writeFileSync(destPath, fileContent, "utf-8");
  console.log(`Saved updated data for category to: ${destPath}`);
}

async function main() {
  if (!arg) {
    // Print current counts and status of January 5 data
    console.log("Current status of January 5 data:");
    for (const [key, target] of Object.entries(config)) {
      const items = (jan5 as any)[key] || [];
      const withArticle = items.filter((x: any) => x && x.article).length;
      console.log(`  - ${key}: ${items.length}/${target.targetCount} items, ${withArticle}/${target.withArticles} with articles`);
    }
    console.log("\nTo run expansion for a specific category, pass it as an argument, e.g.:");
    console.log("  npx tsx scripts/expand_day_5.ts events");
    console.log("To run expansion for ALL categories sequentially, pass 'all':");
    console.log("  npx tsx scripts/expand_day_5.ts all");
    return;
  }

  if (arg === "all") {
    console.log("Starting a complete automated sequential dataset expansion loop. Pulling from Gemini...");
    let iterations = 0;
    while (true) {
      // Find the first category that is not fully populated
      let firstUnpopulatedKey: keyof typeof config | null = null;
      for (const k of Object.keys(config) as (keyof typeof config)[]) {
        const curLen = ((jan5 as any)[k] || []).length;
        if (curLen < config[k].targetCount) {
          firstUnpopulatedKey = k;
          break;
        }
      }

      if (!firstUnpopulatedKey) {
        console.log("\n✨ CONGRATULATIONS! ALL CATEGORIES ARE 100% FULLY EXPANDED! Sparkling perfect January 5 data has been achieved.");
        break;
      }

      iterations++;
      console.log(`\n--- [LOOP ITERATION #${iterations}] ---`);
      await runSingleStep(firstUnpopulatedKey);
      
      // Protect from rapid loop hammering and allow clean OS scheduling
      await delay(1500);
    }
    return;
  }

  const key = arg as keyof typeof config;
  if (!config[key]) {
    console.error(`Invalid category: ${arg}`);
    process.exit(1);
  }
  await runSingleStep(key);
}

async function runSingleStep(key: keyof typeof config) {
  const target = config[key];
  const section = (jan5 as any)[key] || [];
  const currentCount = section.length;

  if (currentCount >= target.targetCount) {
    console.log(`Category [${key}] is already fully populated: ${currentCount}/${target.targetCount}`);
    return;
  }

  const missingCount = target.targetCount - currentCount;
  const withArticleCount = section.filter((x: any) => x && x.article).length;
  const missingArticles = target.withArticles - withArticleCount;

  let schemaType: "event_rich" | "event_simple" | "person_rich" | "person_simple" | "wed_div" = "event_simple";
  if (["events", "war", "firstTimeEver", "film", "crimes", "music", "sport"].includes(key)) {
    schemaType = target.withArticles > 0 ? "event_rich" : "event_simple";
  } else if (["birthdays", "celebrities", "deaths"].includes(key)) {
    schemaType = target.withArticles > 0 ? "person_rich" : "person_simple";
  } else if (["weddings", "divorces"].includes(key)) {
    schemaType = "wed_div";
  }

  const existingNames = section.map((x: any) => x.title || x.name || x.id);

  if (key === "moreEvents") {
    const neededRich = target.withArticles - withArticleCount;
    if (neededRich > 0) {
      console.log(`Generating 1 rich item for [moreEvents] (Rich items remaining: ${neededRich})`);
      const generated = await generateItems("moreEvents", 1, 1, "event_rich", existingNames);
      jan5.moreEvents = [...section, ...generated] as any;
    } else {
      const batchSize = Math.min(8, missingCount);
      console.log(`Generating ${batchSize} simple items for [moreEvents] (Total remaining: ${missingCount})`);
      const generated = await generateItems("moreEvents", batchSize, 0, "event_simple", existingNames);
      jan5.moreEvents = [...section, ...generated] as any;
    }
  } else if (schemaType === "event_rich" || schemaType === "person_rich") {
    console.log(`Generating 1 rich item for [${key}] (Pending rich items: ${missingArticles})`);
    const generated = await generateItems(key, 1, 1, schemaType, existingNames);
    (jan5 as any)[key] = [...section, ...generated];
  } else {
    const batchSize = Math.min(8, missingCount);
    console.log(`Generating ${batchSize} simple items for [${key}] (Total remaining: ${missingCount})`);
    const generated = await generateItems(key, batchSize, 0, schemaType, existingNames);
    (jan5 as any)[key] = [...section, ...generated];
  }

  saveFile();
  console.log(`Successfully completed 1 step of expansion for: ${key}`);
}

main().catch(err => {
  console.error("Error expanding category:", err);
  process.exit(1);
});
