import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  const tsPath = path.resolve("./data/January/16.ts");
  
  const userPrompt = `You are an expert historical researcher, archivist, fact-checker, and content curator specializing in daily historical events.
TASK:
Create a complete and professional "Today In History" report for January 16.
CRITICAL RULES:
STRICT DATE VERIFICATION & FAMOUS EVENTS: You MUST double-check and verify that EVERY single event, record, invention, quote, wedding, and divorce occurred EXACTLY on January 16.
CHRONOLOGICAL DIVERSITY: You MUST provide a wide and balanced mix of historical eras.
STRICT CROSS-SECTION DEDUPLICATION (NO REPETITION): You MUST NOT repeat any event, person, or specific fact across different sections.

Generate the following as a raw JSON object (NO MARKDOWN WRAPPERS) matching this exact Typescript interface structure (DO NOT GENERATE ARTICLES, just the base info):
{
  "date": "January 16",
  "headline": "Today in History: January 16",
  "events": [{ "year": "YYYY", "title": "...", "text": "..." }], // 8 items
  "moreEvents": [{ "year": "YYYY", "title": "...", "text": "..." }], // 25 items (General Archives)
  "firstTimeEver": [{ "year": "YYYY", "title": "...", "text": "..." }], // 12 items
  "moreFirstTimeEver": [{ "year": "YYYY", "title": "...", "text": "..." }], // 25 items
  "war": [{ "year": "YYYY", "title": "...", "text": "..." }], // 15 items
  "moreWar": [{ "year": "YYYY", "title": "...", "text": "..." }], // 25 items
  "film": [{ "year": "YYYY", "title": "...", "text": "..." }], // 10 items
  "moreFilm": [{ "year": "YYYY", "title": "...", "text": "..." }], // 25 items
  "crimes": [{ "year": "YYYY", "title": "...", "text": "..." }], // 10 items
  "moreCrimes": [{ "year": "YYYY", "title": "...", "text": "..." }], // 25 items
  "music": [{ "year": "YYYY", "title": "...", "text": "..." }], // 20 items
  "moreMusic": [{ "year": "YYYY", "title": "...", "text": "..." }], // 25 items
  "sport": [{ "year": "YYYY", "title": "...", "text": "..." }], // 15 items
  "moreSport": [{ "year": "YYYY", "title": "...", "text": "..." }], // 25 items
  "birthdays": [{ "year": "YYYY", "name": "...", "description": "..." }], // 6 items (Famous Birthdays)
  "didYouKnow": { "text": "...", "year": "YYYY" }, // 1 item (Main Style)
  "celebrities": [{ "year": "YYYY", "name": "...", "description": "..." }], // 6 items (Celebrity Birthdays)
  "recordsBroken": [{ "year": "YYYY", "title": "...", "text": "..." }], // 5 items
  "deaths": [{ "year": "YYYY", "name": "...", "description": "..." }], // 6 items (Famous Deaths)
  "funFact": { "text": "...", "year": "YYYY" }, // 1 item (Fun Fact About The Date)
  "quotes": [{ "text": "...", "author": "..." }], // 5 items
  "weddings": [{ "year": "YYYY", "name": "...", "description": "..." }], // 5 items
  "divorces": [{ "year": "YYYY", "name": "...", "description": "..." }], // 5 items
  "sidebar": {
    "famousBirthdaysThroughAges": [{ "year": "YYYY", "name": "...", "description": "..." }], // Same as birthdays
    "historicalFact": { "text": "...", "year": "YYYY" }, // 1 item (Sidebar Style)
    "todaysStars": [{ "year": "YYYY", "name": "...", "description": "..." }], // Same as celebrities
    "inventionArchive": [{ "year": "YYYY", "title": "...", "text": "..." }], // 5 items (Invention Tech Milestones Sidebar)
    "historicalRecords": [{ "year": "YYYY", "title": "...", "text": "..." }] // 5 items (Invention Tech Milestones Main)
  },
  "historicalFigures": {
    "authors": [],
    "scientists": [],
    "revolutionaries": [],
    "kings": [],
    "inventors": []
  },
  "quote": { "text": "...", "author": "..." }, // Copy one from quotes
  "trending": ["History", "January 16"]
}`;

  const models = ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-2.5-pro"];
  let success = false;
  
  for (let attempt = 0; attempt < 5; attempt++) {
    for (const model of models) {
      try {
        console.log(`Generating data via Gemini (Model: ${model}, Attempt: ${attempt + 1})...`);
        const response = await ai.models.generateContent({
          model: model,
          contents: userPrompt,
          config: {
            systemInstruction: "You are an expert historian. No hallucination. Only verified January 16 events. Output ONLY valid JSON matching the exact requested format. DO NOT use markdown code blocks.",
            responseMimeType: "application/json",
          },
        });
        
        let text = response.text?.trim() || "{}";
        const cleaned = text.replace(/^[`\s]*json/, '').replace(/[`\s]*$/, '');
        const data = JSON.parse(cleaned);

        const finalOutput = `import { DayData, HistoricalEvent, HistoricalPerson, Quote, FunFact, ArticleContent, SidebarData } from "../../types";\n\nexport const January16Data: DayData = ${JSON.stringify(data, null, 2)};\n`;
        
        fs.writeFileSync(tsPath, finalOutput, 'utf8');
        console.log("Successfully wrote January16Data to 16.ts");
        success = true;
        break;
      } catch (e: any) {
        console.error(`Error generating data with ${model}:`, e.message);
      }
    }
    if (success) break;
    console.log("Waiting 5 seconds before retrying...");
    await new Promise(r => setTimeout(r, 5000));
  }
}

main().catch(console.error);
