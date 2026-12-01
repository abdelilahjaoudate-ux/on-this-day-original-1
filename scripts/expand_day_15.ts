import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI, Type } from "@google/genai";

import { elizabethCoronationArticle } from "../data/January/15_articles/elizabeth_coronation";
import { britishMuseumArticle } from "../data/January/15_articles/british_museum";
import { bostonMolassesArticle } from "../data/January/15_articles/boston_molasses";
import { pentagonCompletionArticle } from "../data/January/15_articles/pentagon_completion";
import { biafranWarArticle } from "../data/January/15_articles/biafran_war";
import { vietnamBombingArticle } from "../data/January/15_articles/vietnam_bombing";
import { wikipediaLaunchArticle } from "../data/January/15_articles/wikipedia_launch";
import { hungaTongaArticle } from "../data/January/15_articles/hunga_tonga";
import { moliereArticle } from "../data/January/15_articles/moliere";
import { mlkArticle } from "../data/January/15_articles/mlk";
import { proudhonArticle } from "../data/January/15_articles/proudhon";
import { eminescuArticle } from "../data/January/15_articles/eminescu";
import { tellerArticle } from "../data/January/15_articles/teller";
import { nasserArticle } from "../data/January/15_articles/nasser";
import { reginaKingArticle } from "../data/January/15_articles/regina_king";
import { drewBreesArticle } from "../data/January/15_articles/drew_brees";
import { pitbullArticle } from "../data/January/15_articles/pitbull";
import { skrillexArticle } from "../data/January/15_articles/skrillex";
import { doveCameronArticle } from "../data/January/15_articles/dove_cameron";
import { graceVanderwaalArticle } from "../data/January/15_articles/grace_vanderwaal";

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

// Load January 15 data dynamically to bypass tsx module caching
const tsPath = path.resolve("./data/January/15.ts");
const fileContent = fs.readFileSync(tsPath, "utf-8");
const declIndex = fileContent.indexOf("January15Data");
const objectStart = fileContent.indexOf("{", declIndex);
const objectEnd = fileContent.lastIndexOf("}");
if (declIndex === -1 || objectStart === -1 || objectEnd === -1) {
  console.error("Failed to parse January15Data from file structure.");
  process.exit(1);
}
const objectStr = fileContent.substring(objectStart, objectEnd + 1);
Object.assign(globalThis, {
  elizabethCoronationArticle,
  britishMuseumArticle,
  bostonMolassesArticle,
  pentagonCompletionArticle,
  biafranWarArticle,
  vietnamBombingArticle,
  wikipediaLaunchArticle,
  hungaTongaArticle,
  moliereArticle,
  mlkArticle,
  proudhonArticle,
  eminescuArticle,
  tellerArticle,
  nasserArticle,
  reginaKingArticle,
  drewBreesArticle,
  pitbullArticle,
  skrillexArticle,
  doveCameronArticle,
  graceVanderwaalArticle
});

const January15Data = eval(`(${objectStr})`);
const jan15 = { ...January15Data };

// Configuration of Target Counts
const config = {
  events: { targetCount: 8, withArticles: 8 },
  war: { targetCount: 15, withArticles: 7 },
  moreWar: { targetCount: 25, withArticles: 0 },
  recordsBroken: { targetCount: 5, withArticles: 0 },
  moreEvents: { targetCount: 25, withArticles: 9 },
  firstTimeEver: { targetCount: 12, withArticles: 6 },
  moreFirstTimeEver: { targetCount: 25, withArticles: 0 },
  film: { targetCount: 10, withArticles: 7 },
  moreFilm: { targetCount: 25, withArticles: 0 },
  crimes: { targetCount: 10, withArticles: 6 },
  moreCrimes: { targetCount: 25, withArticles: 0 },
  music: { targetCount: 20, withArticles: 6 },
  moreMusic: { targetCount: 25, withArticles: 0 },
  sport: { targetCount: 15, withArticles: 5 },
  moreSport: { targetCount: 25, withArticles: 0 },
  birthdays: { targetCount: 6, withArticles: 6 },
  celebrities: { targetCount: 6, withArticles: 6 },
  deaths: { targetCount: 6, withArticles: 6 },
  weddings: { targetCount: 5, withArticles: 0 },
  divorces: { targetCount: 5, withArticles: 0 },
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
  
  // Find first { or [ and last } or ]
  const firstBrace = cleaned.indexOf("{");
  const firstBracket = cleaned.indexOf("[");
  const lastBrace = cleaned.lastIndexOf("}");
  const lastBracket = cleaned.lastIndexOf("]");
  
  let startIdx = -1;
  let endIdx = -1;
  
  if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
    startIdx = firstBrace;
    endIdx = lastBrace;
  } else if (firstBracket !== -1) {
    startIdx = firstBracket;
    endIdx = lastBracket;
  }
  
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    cleaned = cleaned.substring(startIdx, endIdx + 1);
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

  const systemInstruction = "You are a detailed academic historian. Generate high-quality and authentic historical entries for January 15.";

  let formatTemplate = "";
  if (schemaType === "event_rich") {
    formatTemplate = `[
  {
    "id": "jan-15-unique-id",
    "year": "YearString",
    "title": "Title of Event",
    "text": "A beautiful, complete human-written sentence summarizing the event on January 15.",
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
    "id": "jan-15-unique-id",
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
    "description": "A single sentence explaining the union or partition on January 15."
  }
]`;
  }

  let specialCategoryRules = "";

  const prompt = `
For the date of January 15 in history, generate exactly ${neededCount} unique and realistic historical records in the category: '${category}'.
${neededArticles > 0 ? `Exactly ${neededArticles} records MUST be fully detailed with an 'article' object. Other records must NOT contain an 'article'.` : `No records should contain an 'article'.`}

${specialCategoryRules}

You MUST respond with valid JSON matching EXACTLY the following structure:
${formatTemplate}

CRITICAL RULES:
1. Ensure the events are historically accurate and occurred on January 15.
2. For IDs or slugs, use clean kebab-case.
3. For years, ensure they are numeric strings (e.g., "1923" or "1592" or "2015").
4. Avoid duplicate descriptions or repeating these entries already in the dataset: ${JSON.stringify(existingKeys.slice(-30))}.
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
      let backoffMs = attempt * 2000;
      if (err.message && (err.message.includes("429") || err.message.toLowerCase().includes("quota"))) {
        backoffMs = 45000;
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
  const serialized = serialize(jan15, 0);
  const fileContent = `import { DayData } from "../../types";\n\nexport const January15Data: DayData = ${serialized};\n`;
  const destPath = path.resolve("./data/January/15.ts");
  fs.writeFileSync(destPath, fileContent, "utf-8");
  console.log(`Saved updated data for category to: ${destPath}`);
}

async function main() {
  if (!arg) {
    // Print current counts and status of January 15 data
    console.log("Current status of January 15 data:");
    for (const [key, target] of Object.entries(config)) {
      const items = (jan15 as any)[key] || [];
      const withArticle = items.filter((x: any) => x && x.article).length;
      console.log(`  - ${key}: ${items.length}/${target.targetCount} items, ${withArticle}/${target.withArticles} with articles`);
    }
    console.log("\nTo run expansion for a specific category, pass it as an argument, e.g.:");
    console.log("  npx tsx scripts/expand_day_15.ts events");
    console.log("To run expansion for ALL categories sequentially, pass 'all':");
    console.log("  npx tsx scripts/expand_day_15.ts all");
    return;
  }

  if (arg === "all") {
    console.log("Starting a complete automated sequential dataset expansion loop. Pulling from Gemini...");
    let iterations = 0;
    const failedKeys = new Set<string>();

    while (true) {
      // Find the first category that is not fully populated or missing articles
      let firstUnpopulatedKey: keyof typeof config | null = null;
      for (const k of Object.keys(config) as (keyof typeof config)[]) {
        if (failedKeys.has(k)) continue;
        const curLen = ((jan15 as any)[k] || []).length;
        const withArticle = ((jan15 as any)[k] || []).filter((x: any) => x && x.article).length;
        if (curLen < config[k].targetCount || withArticle < config[k].withArticles) {
          firstUnpopulatedKey = k;
          break;
        }
      }

      if (!firstUnpopulatedKey) {
        if (failedKeys.size > 0) {
          console.log(`\n⚠️ Loop finished, but some categories could not be expanded due to rate limits or errors: ${Array.from(failedKeys).join(", ")}`);
        } else {
          console.log("\n✨ CONGRATULATIONS! ALL CATEGORIES ARE 100% FULLY EXPANDED! Sparkling perfect January 15 data has been achieved.");
        }
        break;
      }

      iterations++;
      console.log(`\n--- [LOOP ITERATION #${iterations}] ---`);
      const success = await runSingleStep(firstUnpopulatedKey);

      if (!success) {
        console.warn(`Category [${firstUnpopulatedKey}] failed to make progress. Skipping it for this session to prevent infinite loop.`);
        failedKeys.add(firstUnpopulatedKey);
      }
      
      // Protect from rapid loop hammering and allow clean OS scheduling
      await delay(2000);
    }
    return;
  }

  const key = arg as keyof typeof config;
  if (!config[key]) {
    console.error(`Invalid category: ${arg}`);
    process.exit(1);
  }
  console.log(`Starting loop to fully expand and enrich category: [${key}]`);
  while (true) {
    const curLen = ((jan15 as any)[key] || []).length;
    const withArticle = ((jan15 as any)[key] || []).filter((x: any) => x && x.article).length;
    if (curLen >= config[key].targetCount && withArticle >= config[key].withArticles) {
      console.log(`✨ Category [${key}] is 100% fully expanded and enriched!`);
      break;
    }
    const success = await runSingleStep(key);
    if (!success) {
      console.error(`Failed to make progress on category [${key}]. Aborting.`);
      process.exit(1);
    }
    await delay(1000);
  }
}

async function enrichItem(
  category: string,
  item: any,
  schemaType: "event_rich" | "person_rich"
): Promise<any> {
  const systemInstruction = "You are a detailed academic historian. Enrich the given historical entry with a high-quality, authentic detailed article object.";

  let formatTemplate = "";
  if (schemaType === "event_rich") {
    formatTemplate = `{
  "id": "${item.id || 'jan-15-' + item.title.toLowerCase().trim().replace(/[^a-z0-9]/g, '')}",
  "year": "${item.year}",
  "title": "${item.title}",
  "text": "${item.text}",
  "article": {
    "title": "Rich Educational Title",
    "year": "${item.year}",
    "urlSlug": "kebab-case-slug",
    "metaDescription": "150-160 characters summary",
    "introduction": "An engaging introduction paragraph of 4-6 sentences.",
    "sections": [
      {
        "heading": "Historical Context and Prelude",
        "content": [
          "Paragraph 1 containing deep, interesting educational and historical facts with solid details.",
          "Paragraph 2 expanding on the history, actions, figures involved, and outcomes."
        ]
      },
      {
        "heading": "Key Events and Development",
        "content": [
          "Paragraph 1 detailing key actions and prime details.",
          "Paragraph 2 detailing outcomes and societal reception."
        ]
      }
    ],
    "conclusion": "A solid concluding paragraph reflecting on historical legacy.",
    "faqs": [
      { "question": "Relevant interesting question?", "answer": "Informative precise historical answer." }
    ],
    "internalLinks": ["Related historical topic 1", "Related historical topic 2"],
    "externalSources": ["Primary archive, book, or museum source 1", "Source or book 2"]
  }
}`;
  } else {
    formatTemplate = `{
  "year": "${item.year}",
  "name": "${item.name}",
  "description": "${item.description}",
  "article": {
    "title": "Rich Biography Title",
    "year": "${item.year}",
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
    "internalLinks": ["Related historian topic 1", "Related topic 2"],
    "externalSources": ["Primary archive, memoir, or biography 1", "Authoritative book 2"]
  }
}`;
  }

  const prompt = `
You are given an existing historical entry for January 15:
Title/Name: "${item.title || item.name}"
Year: "${item.year}"
Description/Text: "${item.text || item.description}"

Your task is to enrich this entry by generating a beautiful, detailed, 100% historically accurate educational 'article' object.
Do NOT change the year, title, or name.

You MUST respond with valid JSON matching EXACTLY this structure:
${formatTemplate}

CRITICAL RULES:
1. Ensure the generated article is highly educational and accurate.
2. For the urlSlug, use clean kebab-case.
3. Pay extreme care to JSON syntax. Output ONLY raw, unescaped JSON, without any markdown enclosing fences (no \`\`\`json).
`;

  const maxRetries = 3;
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

      const text = response.text?.trim() || "{}";
      return cleanAndParseJSON(text);
    } catch (err: any) {
      attempt++;
      console.warn(`[Attempt ${attempt}/${maxRetries}] Failed to enrich: ${err.message}`);
      if (attempt >= maxRetries) return null;
      let backoffMs = attempt * 2000;
      if (err.message && (err.message.includes("429") || err.message.toLowerCase().includes("quota"))) {
        backoffMs = 45000;
      }
      console.warn(`Sleeping for ${backoffMs}ms before retrying...`);
      await delay(backoffMs);
    }
  }
  return null;
}

async function runSingleStep(key: keyof typeof config): Promise<boolean> {
  const target = config[key];
  const section = (jan15 as any)[key] || [];
  const currentCount = section.length;
  const withArticleCount = section.filter((x: any) => x && x.article).length;
  const missingArticles = target.withArticles - withArticleCount;

  if (currentCount >= target.targetCount && missingArticles <= 0) {
    console.log(`Category [${key}] is already fully populated and enriched: ${currentCount}/${target.targetCount}`);
    return true;
  }

  const missingCount = target.targetCount - currentCount;

  let schemaType: "event_rich" | "event_simple" | "person_rich" | "person_simple" | "wed_div" = "event_simple";
  if (["events", "war", "firstTimeEver", "film", "crimes", "music", "sport", "moreEvents", "moreWar", "moreFirstTimeEver", "moreFilm", "moreCrimes", "moreMusic", "moreSport"].includes(key)) {
    schemaType = (target.withArticles > 0 && missingArticles > 0) ? "event_rich" : "event_simple";
  } else if (["birthdays", "celebrities", "deaths"].includes(key)) {
    schemaType = (target.withArticles > 0 && missingArticles > 0) ? "person_rich" : "person_simple";
  } else if (["weddings", "divorces"].includes(key)) {
    schemaType = "wed_div";
  }

  // If we have enough items, but we need more articles, we enrich multiple existing simple items in parallel (max 2 at a time to prevent timeouts)!
  if (currentCount >= target.targetCount && missingArticles > 0) {
    const indicesToEnrich: number[] = [];
    for (let i = 0; i < section.length; i++) {
      if (!section[i].article && indicesToEnrich.length < Math.min(2, missingArticles)) {
        indicesToEnrich.push(i);
      }
    }

    if (indicesToEnrich.length > 0) {
      console.log(`Enriching ${indicesToEnrich.length} existing simple items in parallel for category [${key}]...`);
      const enrichmentPromises = indicesToEnrich.map(async (idx) => {
        const itemToEnrich = section[idx];
        const enriched = await enrichItem(key, itemToEnrich, schemaType as "event_rich" | "person_rich");
        return { idx, enriched };
      });

      const results = await Promise.all(enrichmentPromises);
      let successCount = 0;
      for (const { idx, enriched } of results) {
        if (enriched) {
          section[idx] = enriched;
          successCount++;
        }
      }

      if (successCount > 0) {
        (jan15 as any)[key] = [...section];
        saveFile();
        console.log(`Successfully enriched ${successCount}/${indicesToEnrich.length} items with detailed articles!`);
        return true;
      }
      return false;
    }
  }

  const existingNames = section.map((x: any) => x.title || x.name || x.id);

  try {
    if (["moreEvents", "moreWar", "moreFirstTimeEver", "moreFilm", "moreCrimes", "moreMusic", "moreSport"].includes(key)) {
      const neededRich = target.withArticles - withArticleCount;
      if (neededRich > 0) {
        console.log(`Generating 1 rich item for [${key}] (Rich items remaining: ${neededRich})`);
        const generated = await generateItems(key, 1, 1, "event_rich", existingNames);
        if (!generated || generated.length === 0) return false;
        (jan15 as any)[key] = [...section, ...generated];
      } else {
        const batchSize = Math.min(8, missingCount);
        console.log(`Generating ${batchSize} simple items for [${key}] (Total remaining: ${missingCount})`);
        const generated = await generateItems(key, batchSize, 0, "event_simple", existingNames);
        if (!generated || generated.length === 0) return false;
        (jan15 as any)[key] = [...section, ...generated];
      }
    } else if (schemaType === "event_rich" || schemaType === "person_rich") {
      console.log(`Generating 1 rich item for [${key}] (Pending rich items: ${missingArticles})`);
      const generated = await generateItems(key, 1, 1, schemaType, existingNames);
      if (!generated || generated.length === 0) return false;
      (jan15 as any)[key] = [...section, ...generated];
    } else {
      const batchSize = Math.min(8, missingCount);
      console.log(`Generating ${batchSize} simple items for [${key}] (Total remaining: ${missingCount})`);
      const generated = await generateItems(key, batchSize, 0, schemaType, existingNames);
      if (!generated || generated.length === 0) return false;
      (jan15 as any)[key] = [...section, ...generated];
    }

    saveFile();
    console.log(`Successfully completed 1 step of expansion for: ${key}`);
    return true;
  } catch (err) {
    console.error(`Error during single step expansion for ${key}:`, err);
    return false;
  }
}

main().catch(err => {
  console.error("Error expanding category:", err);
  process.exit(1);
});
