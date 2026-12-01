import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  const tsPath = path.resolve("./data/January/16.ts");
  
  const prompt = `You are an expert historian. Generate a complete JSON object for January 16 events.
CRITICAL RULE: EVERY event MUST have actually occurred on January 16.
Generate the following arrays with exactly the specified counts:
- events (8 items: year, title, text)
- moreEvents (15 items: year, title, text)
- firstTimeEver (5 items: year, title, text)
- war (8 items: year, title, text)
- film (5 items: year, title, text)
- crimes (5 items: year, title, text)
- music (5 items: year, title, text)
- sport (5 items: year, title, text)
- birthdays (5 items: year, name, description)
- deaths (5 items: year, name, description)
- weddings (3 items: year, name, description)
- divorces (3 items: year, name, description)
- recordsBroken (3 items: year, title, text)
- quotes (3 items: quote, name)
- inventionTechMilestonesSidebar (3 items: year, description)
- inventionTechMilestonesMain (3 items: year, description)

Also include 3 single objects:
- didYouKnowSidebar (text, date)
- didYouKnowMain (text, date)
- funFact (text, date)

Output ONLY valid JSON matching this exact structure:
{
  "events": [...],
  ...
}
Do not include any markdown formatting. Output raw JSON.`;

  let attempt = 0;
  while (attempt < 5) {
    try {
      console.log(`Generating all events in one call... (Attempt ${attempt + 1})`);
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an expert historian. No hallucination. Only verified January 16 events. Output ONLY valid JSON.",
          responseMimeType: "application/json",
        },
      });
      
      let text = response.text?.trim() || "{}";
      const cleaned = text.replace(/^[`\s]*json/, '').replace(/[`\s]*$/, '');
      const data = JSON.parse(cleaned);

      const finalOutput = `import { DayData } from "../../types";\n\nexport const January16Data: DayData = ${JSON.stringify({
        date: "January 16",
        headline: "Today in History: January 16",
        ...data
      }, null, 2)};\n`;
      
      fs.writeFileSync(tsPath, finalOutput, 'utf8');
      console.log("Done generating base structure.");
      return;
    } catch(e: any) {
      console.error("Error:", e.message);
      attempt++;
      await new Promise(r => setTimeout(r, 5000));
    }
  }
}

main().catch(console.error);
