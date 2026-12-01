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

const articlesDir = path.resolve("./data/January/16_articles");
const articleFiles = fs.readdirSync(articlesDir).filter(f => f.endsWith('.ts'));

function countWords(text: string): number {
  return text.split(/\s+/).filter(word => word.length > 0).length;
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function expandArticle(fileName: string) {
  const filePath = path.join(articlesDir, fileName);
  const content = fs.readFileSync(filePath, "utf-8");
  
  const words = countWords(content);
  if (words > 1000) {
    console.log(`Skipping ${fileName} (${words} words)`);
    return;
  }

  console.log(`Expanding ${fileName} (${words} words)...`);

  const objectStart = content.indexOf("{");
  const objectEnd = content.lastIndexOf("}");
  if (objectStart === -1 || objectEnd === -1) return;
  const objectStr = content.substring(objectStart, objectEnd + 1);
  const articleObj = eval(`(${objectStr})`);
  const varNameMatch = content.match(/export const (.*?): Article/);
  if (!varNameMatch) return;
  const varName = varNameMatch[1];

  const prompt = `
You are an expert historian writing an encyclopedia-quality article for "Today In History".
I have a short article that needs to be expanded.
CRITICAL RULES:
1. The new article MUST contain between 1150 and 1800 words. Do NOT generate less than 1150 words.
2. Structure must include: Background, The Event, Historical Importance, Legacy. 
3. Every paragraph MUST contain new factual information. NO filler text. NO repeating information.
4. Output valid JSON matching the Article schema:
{
  "title": "String",
  "year": "String",
  "urlSlug": "String",
  "metaDescription": "String",
  "introduction": "String (engaging introduction paragraph)",
  "sections": [
    {
      "heading": "String",
      "content": [ "Paragraph 1", "Paragraph 2", "..." ]
    }
  ],
  "conclusion": "String",
  "faqs": [ { "question": "String", "answer": "String" } ],
  "internalLinks": [ "String" ],
  "externalSources": [ "String" ]
}

Existing article data:
Title: ${articleObj.title}
Year: ${articleObj.year}
Introduction: ${articleObj.introduction || articleObj.paragraphs?.[0]}
`;

  let attempt = 0;
  while (attempt < 3) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a detailed academic historian.",
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      let text = response.text?.trim() || "{}";
      const cleaned = text.replace(/^[\`\s]*json/, '').replace(/[\`\s]*$/, '');
      const newArticle = JSON.parse(cleaned);

      const serialized = JSON.stringify(newArticle, null, 2);
      const newWordCount = countWords(serialized);
      if (newWordCount > 800) {
        const fileContent = `import { Article } from "../../../types";\n\nexport const ${varName}: Article = ${serialized};\n`;
        fs.writeFileSync(filePath, fileContent, "utf-8");
        console.log(`Successfully expanded ${fileName} to ${newWordCount} words.`);
        return true;
      } else {
        console.warn(`Attempt ${attempt+1} produced only ${newWordCount} words, retrying...`);
      }
    } catch (e: any) {
      console.warn(`Error: ${e.message}`);
    }
    attempt++;
    await delay(2000);
  }
}

async function main() {
  for (const file of articleFiles) {
    await expandArticle(file);
    await delay(1000); // prevent rate limits
  }
}

main().catch(console.error);
