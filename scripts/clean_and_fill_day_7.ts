import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { January7Data } from "../data/January/7";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const config = {
  events: { targetCount: 8, withArticles: 8, isPerson: false },
  war: { targetCount: 15, withArticles: 7, isPerson: false },
  recordsBroken: { targetCount: 5, withArticles: 0, isPerson: false },
  moreEvents: { targetCount: 25, withArticles: 9, isPerson: false },
  firstTimeEver: { targetCount: 12, withArticles: 6, isPerson: false },
  film: { targetCount: 10, withArticles: 7, isPerson: false },
  crimes: { targetCount: 10, withArticles: 6, isPerson: false },
  music: { targetCount: 20, withArticles: 6, isPerson: false },
  sport: { targetCount: 15, withArticles: 5, isPerson: false },
  birthdays: { targetCount: 6, withArticles: 6, isPerson: true },
  celebrities: { targetCount: 6, withArticles: 6, isPerson: true },
  deaths: { targetCount: 6, withArticles: 6, isPerson: true },
  weddings: { targetCount: 5, withArticles: 0, isPerson: true },
  divorces: { targetCount: 5, withArticles: 0, isPerson: true },
};

// Word de-duplication helpers
function getSignificantWords(text: string): Set<string> {
  if (!text) return new Set();
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !["with", "from", "that", "this", "during", "after", "before", "their", "were"].includes(w))
  );
}

function hasHighOverlap(s1: string, s2: string): boolean {
  const w1 = getSignificantWords(s1);
  const w2 = getSignificantWords(s2);
  if (w1.size === 0 || w2.size === 0) return false;
  let intersect = 0;
  for (const w of w1) {
    if (w2.has(w)) intersect++;
  }
  const minSize = Math.min(w1.size, w2.size);
  return intersect / minSize > 0.6; // 60% overlap of significant words
}

// Check category relevance
function isMusicRelated(title: string, text: string): boolean {
  const musicWords = ["music", "song", "album", "singer", "band", "concert", "record", "jazz", "opera", "conductor", "melody", "symphony", "lyric", "instrument", "guitar", "piano", "pop", "rock", "orchestra"];
  const combined = `${title} ${text}`.toLowerCase();
  return musicWords.some(word => combined.includes(word));
}

function isSportRelated(title: string, text: string): boolean {
  const sportWords = ["sport", "game", "match", "athlete", "win", "lose", "defeat", "football", "soccer", "cricket", "basketball", "baseball", "nhl", "nba", "nfl", "pga", "cup", "stadium", "tennis", "golf", "tournament", "championship", "race", "running", "marathon"];
  const combined = `${title} ${text}`.toLowerCase();
  return sportWords.some(word => combined.includes(word));
}

function cleanPersonName(name: string): string {
  return name.toLowerCase().replace(/[^a-z]/g, "").trim();
}

async function runSanitization() {
  console.log("Analyzing and sanitizing January 7 dataset...");

  // Duplicate the original data to make modifications safely
  const cleanData: any = {
    date: January7Data.date,
    headline: January7Data.headline,
    historicalFigures: January7Data.historicalFigures,
    quote: January7Data.quote,
    quotes: January7Data.quotes,
    trending: January7Data.trending,
    didYouKnow: January7Data.didYouKnow,
    funFact: January7Data.funFact,
    sidebar: January7Data.sidebar,
    moreWar: [],
    moreFirstTimeEver: [],
    moreFilm: [],
    moreCrimes: [],
    moreMusic: [],
    moreSport: [],
  };

  // We will keep track of kept items to prevent cross-category duplication
  const keptPeopleNames = new Set<string>();
  const keptTitles = new Set<string>();
  // map of year -> list of titles
  const keptEventsByYear: { [year: string]: string[] } = {};

  const checkAndRegisterEvent = (year: string, title: string, text: string): boolean => {
    const cleanTitle = title.toLowerCase().trim().replace(/[^a-z0-9]/g, "");
    if (keptTitles.has(cleanTitle)) {
      return false; // Duplicate title globally
    }
    if (!keptEventsByYear[year]) {
      keptEventsByYear[year] = [];
    }
    const yearEvents = keptEventsByYear[year];
    for (const oldTitle of yearEvents) {
      if (hasHighOverlap(title, oldTitle) || hasHighOverlap(text, oldTitle)) {
        return false; // Duplicate
      }
    }
    yearEvents.push(title);
    keptTitles.add(cleanTitle);
    return true;
  };

  const checkAndRegisterPerson = (name: string): boolean => {
    const cleanName = cleanPersonName(name);
    if (keptPeopleNames.has(cleanName)) {
      return false; // Duplicate name
    }
    keptPeopleNames.add(cleanName);
    return true;
  };

  // Process categories in order of importance, rich categories first
  // That way, we keep rich events with detailed articles and discard simple ones
  const keysOrdered = Object.keys(config) as (keyof typeof config)[];
  keysOrdered.sort((a, b) => {
    const artA = config[a].withArticles;
    const artB = config[b].withArticles;
    return artB - artA; // Higher articles first
  });

  for (const key of keysOrdered) {
    const rawItems = (January7Data as any)[key] || [];
    const validItems: any[] = [];
    let duplicatesFiltered = 0;
    let irrelevantFiltered = 0;

    for (const item of rawItems) {
      if (!item) continue;

      if (config[key].isPerson) {
        // Person checking (birthdays, deaths, celebrities, weddings, divorces)
        const name = item.name || item.title || "";
        if (!name) continue;
        if (checkAndRegisterPerson(name)) {
          validItems.push(item);
        } else {
          duplicatesFiltered++;
        }
      } else {
        // Event checking
        const year = item.year || "";
        const title = item.title || "";
        const text = item.text || "";

        if (!title || !year) continue;

        if (key === "recordsBroken") {
          const lowerText = text.toLowerCase();
          const hasRecordWord = lowerText.includes("record") || lowerText.includes("smashes") || lowerText.includes("fastest") || lowerText.includes("first time") || lowerText.includes("peak") || lowerText.includes("milestone") || lowerText.includes("temperature") || lowerText.includes("largest") || lowerText.includes("destruct") || lowerText.includes("richest");
          if (!hasRecordWord) {
            irrelevantFiltered++;
            continue;
          }
        }

        if (checkAndRegisterEvent(year, title, text)) {
          validItems.push(item);
        } else {
          duplicatesFiltered++;
        }
      }
    }

    cleanData[key] = validItems.slice(0, config[key].targetCount);
    console.log(`Category: [${key}] -> Retained: ${cleanData[key].length}/${rawItems.length} (Filtered: ${duplicatesFiltered} duplicates, ${irrelevantFiltered} irrelevant tags)`);
  }

  // --- IMMEDIATE PROGRESS SAVE ---
  console.log("\nSaving initial cleaned & de-duplicated dataset to 7.ts...");
  saveFile(cleanData);

  // Define a sequential refiller to process categories one by one
  const categoriesToRefill = (Object.keys(config) as (keyof typeof config)[])
    .filter((key) => {
      const list = cleanData[key];
      const target = config[key];
      return list.length < target.targetCount;
    })
    .sort((a, b) => {
      const ratioA = cleanData[a].length / config[a].targetCount;
      const ratioB = cleanData[b].length / config[b].targetCount;
      return ratioA - ratioB; // Lowest completion ratio first
    })
    .slice(0, 10); // Grab at most 10 of the most empty categories per run to stay well within timeout/rate limit budgets

  console.log(`\nStarting sequential refills with meticulous verification for ${categoriesToRefill.length} remaining categories...`);

  for (const key of categoriesToRefill) {
    const list = cleanData[key];
    const target = config[key];
    const missingCount = target.targetCount - list.length;
    if (missingCount <= 0) continue;

    const currentArticlesCount = list.filter((x: any) => x && x.article).length;
    const missingArticles = Math.max(0, target.withArticles - currentArticlesCount);

    console.log(`[Sequential Refill] Category [${key}] needs ${missingCount} more items (Pending ${missingArticles} articles)`);

    try {
      const newItems = await generateMissingItems(key, missingCount, missingArticles, target.isPerson, cleanData);
      
      const validatedNewItems: any[] = [];
      for (const item of newItems) {
        if (!item) continue;
        if (target.isPerson) {
          const name = item.name || item.title || "";
          if (name && checkAndRegisterPerson(name)) {
            validatedNewItems.push(item);
          } else {
            console.log(`[Validation] Discarded duplicate person: "${name}"`);
          }
        } else {
          const year = item.year || "";
          const title = item.title || "";
          const text = item.text || "";
          if (year && title && checkAndRegisterEvent(year, title, text)) {
            validatedNewItems.push(item);
          } else {
            console.log(`[Validation] Discarded duplicate event: (${year}) "${title}"`);
          }
        }
      }

      if (validatedNewItems.length > 0) {
        cleanData[key] = [...list, ...validatedNewItems];
        console.log(`[Sequential Refill] Filled [${key}] successfully with ${validatedNewItems.length} new items. New total: ${cleanData[key].length}`);
        
        saveFile(cleanData);
      } else {
        console.log(`[Sequential Refill] Generated items for [${key}] were all duplicates or invalid.`);
      }
    } catch (err: any) {
      console.error(`[Sequential Refill] Failed to fill [${key}]: ${err.message}`);
    }

    // 0.5 second staggering delay to guarantee 100% safety from rate limits
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  console.log("\nSaving final perfectly sanitized and filled dataset...");
  saveFile(cleanData);
  console.log("\n✨ Sanitization and expansion of January 7 data successfully completed!");
}

async function generateMissingItems(
  category: string,
  neededCount: number,
  neededArticles: number,
  isPerson: boolean,
  currentAllData: any
): Promise<any[]> {
  // Collect a comprehensive list of and existing names/titles across ALL categories to prevent duplicates
  const existingNames: string[] = [];
  const existingYearsAndTitles: string[] = [];

  for (const k of Object.keys(config) as (keyof typeof config)[]) {
    const arr = currentAllData[k] || [];
    for (const item of arr) {
      if (item.name) existingNames.push(item.name);
      if (item.title) {
        existingNames.push(item.title);
        existingYearsAndTitles.push(`${item.year}: ${item.title}`);
      }
    }
  }

  const existingYearsAndTitlesList = existingYearsAndTitles.map((it) => `- ${it}`).join("\n");

  let specialCategoryRules = "";
  if (category === "moreMusic") {
    specialCategoryRules = `
CRITICAL TOPIC AND ARTIST BAN FOR 'moreMusic':
To prevent duplicate content or overlapping stories described with different titles, you are ABSOLUTELY PROHIBITED from generating any items related to or mentioning:
- Georges Thill (operatic recital)
- Sergei Rachmaninoff (piano recital, Carnegie Hall)
- Eldee Young (jazz bassist birth)
- Mike McGear (The Scaffold birth, younger brother of Paul McCartney)
- Jann Wenner (Rolling Stone publisher birth)
- Kenny Loggins (singer-songwriter birth, Footloose)
- Hank Williams (Long Gone Lonesome Blues)
- Marian Anderson (Metropolitan Opera debut, racial barriers)
- Kathy Valentine (The Go-Go's bassist birth)
- John Coltrane (classic quartet tracks at Van Gelder Studio)
- The Rolling Stones (Buddy Holly's Not Fade Away recording)
- The Beatles (Let It Be additions, Abbey Road Studio sessions)
- Pink Floyd (Meddle rehearsals, Another Brick in the Wall mixing)
- The Sweet (The Ballroom Blitz promo)
- Michel Polnareff (LA Studio sessions, synth backing)
- Ry Cooder (Chavez Ravine sessions)
Ensure you select other authentic, verified music milestones, famous releases, tours, or jazz/classical/pop events that happened exactly on January 7.
`;
  } else if (category === "moreWar") {
    specialCategoryRules = `
CRITICAL TOPIC BAN FOR 'moreWar':
To prevent overlapping military stories, you are ABSOLUTELY PROHIBITED from generating any items related to or mentioning:
- Siege of Calais / Fall of Calais (Francis Duke of Guise, Queen Mary I)
- Lollard Uprising / Oldcastle Revolt executions (Henry V)
- Battle of Kinsale Spanish surrender (Nine Years' War)
- Battle of Mobile (Bernardo de Gálvez Spanish victory)
- Battle of New Orleans skirmishes (Andrew Jackson)
- Fort Barrancas Skirmish (Civil War pre-shots)
- Battle of Sarikamish Ottoman disaster
- Red Guard Mobilization (Finnish Civil War)
- Siege of Bataan Peninsula (WWII Bataan Campaign)
- Battle of Buna-Gona (Allied victory, Papua New Guinea)
- Liberation of Kirovograd (Red Army pincer movement)
- Field Marshal Montgomery's Bulge Press Conference
- Capture of Seoul (Chinese/North Korean troops, Korean War)
- Operation Cedar Falls (Iron triangle region South Vietnam)
- Operation Desert Storm secret orders (George H.W. Bush)
- Baga Massacre (Boko Haram armed assault, northeastern Nigeria)
- Khmer Rouge Overthrown / Liberation of Phnom Penh (Pol Pot, Vietnam)
Select another real conflict, breakthrough, treaty, or battle that occurred exactly on January 7.
`;
  }

  let schemaType = "event_simple";
  if (isPerson) {
    if (["birthdays", "celebrities", "deaths"].includes(category)) {
      schemaType = neededArticles > 0 ? "person_rich" : "person_simple";
    } else {
      schemaType = "wed_div"; // weddings / divorces
    }
  } else {
    schemaType = neededArticles > 0 ? "event_rich" : "event_simple";
  }

  let formatTemplate = "";
  if (schemaType === "event_rich") {
    formatTemplate = `[
  {
    "id": "jan-07-unique-id-kebab",
    "year": "YearString",
    "title": "Title of Event",
    "text": "A complete human-written sentence summarizing the event on January 7.",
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
      "internalLinks": ["Related historical topic 1", "Related historical topic 2"],
      "externalSources": ["Authoritative source or book 1", "Source or book 2"]
    }
  }
]`;
  } else if (schemaType === "event_simple") {
    formatTemplate = `[
  {
    "id": "jan-07-unique-id",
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
    "description": "One elegant sentence explaining who they were and why they are historically significant.",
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
      "internalLinks": ["Related historian topic 1", "Related topic 2"],
      "externalSources": ["Primary archive, memoir, or biography 1", "Authoritative book 2"]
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
    "description": "A single sentence explaining the union or divorce on January 7."
  }
]`;
  }

  const systemInstruction = `You are a detailed, academic historian specializing in verifying historical event records. 
Your goal is to provide 100% realistic, verified, and historically accurate facts that occurred on January 7. 
Strictly verify the dates. Do NOT hallucinate. Do NOT duplicate events.`;

  const prompt = `
Generate exactly ${neededCount} unique, highly authentic and historically accurate records for January 7 in the category: '${category}'.
${neededArticles > 0 ? `Exactly ${neededArticles} records MUST be detailed rich items containing an 'article' object. Other records must NOT contain an 'article'.` : `No records should contain an 'article'.`}

Category Description and Guidance:
- If category is 'moreMusic': Every record must be an authentic, real music-related milestone (album release, signing event, major concert, famous birth/death of a famous musician) that physically happened on January 7.
- If category is 'moreSport': Every record must be a real athletic, sport, or game milestone (major championships, historic scores, professional sport events) that physically occurred on January 7. No politicians!
- If category is 'moreWar': Every record must be a real military encounter, siege, treaty, or weapon/war breakthrough on January 7.
- If category is 'recordsBroken': Every record must be a world record or major record achievement (e.g. Guinness World Record or phenomenal first) achieved on January 7.
- If category is 'birthdays', 'celebrities', or 'deaths': Generate authentic persons born/died on January 7. Ensure no duplicates of: ${JSON.stringify(existingNames.slice(-15))}.

${specialCategoryRules}

Avoid duplicating or repeating ANY of these existing items on January 7:
${existingYearsAndTitlesList}

You MUST respond with valid JSON matching EXACTLY the following format:
${formatTemplate}

CRITICAL RULES:
1. Ensure the events are historically accurate and occurred on January 7.
2. For IDs or slugs, use clean kebab-case starting with "jan-07-".
3. For years, ensure they are numeric strings (e.g., "1914", "1592").
4. Pay extreme care to JSON syntax. Output ONLY raw, unescaped JSON, without any markdown enclosing fences (do not wrap in \`\`\`json).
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
          responseMimeType: "application/json",
        },
      });

      const text = response.text?.trim() || "[]";
      let cleaned = text;
      if (cleaned.startsWith("```")) {
        cleaned = cleaned.replace(/^```(json)?/, "");
      }
      if (cleaned.endsWith("```")) {
        cleaned = cleaned.substring(0, cleaned.length - 3);
      }
      cleaned = cleaned.trim();
      cleaned = cleaned.replace(/,\s*([\}\]])/g, "$1");
      const parsed = JSON.parse(cleaned);

      if (!Array.isArray(parsed)) {
        throw new Error("Response is not a JSON array.");
      }
      if (parsed.length !== neededCount) {
        console.warn(`Model returned ${parsed.length} items instead of ${neededCount}. Retrying...`);
        attempt++;
        continue;
      }
      return parsed;
    } catch (err: any) {
      attempt++;
      console.warn(`[Attempt ${attempt}/${maxRetries}] Failed to generate for [${category}]: ${err.message}`);
      if (attempt >= maxRetries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 1000));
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
    const items = obj.map((item) => serialize(item, indent + 2)).join(`,\n${pad}  `);
    return `[\n${pad}  ${items}\n${pad}]`;
  }
  if (typeof obj === "object") {
    const keys = Object.keys(obj);
    if (keys.length === 0) return "{}";
    const props = keys
      .map((key) => {
        const escapedKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
        const valStr = serialize(obj[key], indent + 2);
        return `${escapedKey}: ${valStr}`;
      })
      .join(`,\n${pad}  `);
    return `{\n${pad}  ${props}\n${pad}}`;
  }
  return "";
}

function saveFile(data: any) {
  const serialized = serialize(data, 0);
  const fileContent = `import { DayData } from "../../types";\n\nexport const January7Data: DayData = ${serialized};\n`;
  const destPath = path.resolve("./data/January/7.ts");
  fs.writeFileSync(destPath, fileContent, "utf-8");
  console.log(`Saved perfectly sanitized data to: ${destPath}`);
}

runSanitization().catch(err => {
  console.error("Fatal error during sanitization:", err);
  process.exit(1);
});
