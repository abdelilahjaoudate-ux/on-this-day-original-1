import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  const tsPath = path.resolve("./data/January/16.ts");
  const fileContent = fs.readFileSync(tsPath, 'utf8');
  
  const objectStart = fileContent.indexOf("{", fileContent.indexOf("January16Data"));
  const objectEnd = fileContent.lastIndexOf("}");
  const objectStr = fileContent.substring(objectStart, objectEnd + 1);
  const data = eval(`(${objectStr})`);
  
  if (!fs.existsSync("./data/January/16_articles")) {
    fs.mkdirSync("./data/January/16_articles");
  }

  const mainEvents = data.events || [];
  
  let imports = `import { DayData } from "../../types";\n`;

  for (let i = 0; i < mainEvents.length; i++) {
    const item = mainEvents[i];
    console.log(`Generating article for: ${item.title}`);
    
    const prompt = `You are an expert historian writing an encyclopedia-quality article for "Today In History".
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

Target Event:
Title: ${item.title}
Year: ${item.year}
Description: ${item.text}
`;

    let attempt = 0;
    while (attempt < 3) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are a detailed academic historian.",
            responseMimeType: "application/json",
            temperature: 0.7,
          },
        });

        let text = response.text?.trim() || "{}";
        const cleaned = text.replace(/^[`\s]*json/, '').replace(/[`\s]*$/, '');
        const newArticle = JSON.parse(cleaned);
        
        const baseName = `main_event_${i+1}`;
        const varName = `mainEvent${i+1}Article`;
        
        const fileContent = `import { ArticleContent } from "../../../types";\n\nexport const ${varName}: ArticleContent = ${JSON.stringify(newArticle, null, 2)};\n`;
        fs.writeFileSync(`./data/January/16_articles/${baseName}.ts`, fileContent, "utf-8");
        
        imports += `import { ${varName} } from "./16_articles/${baseName}";\n`;
        item.article = `__ARTICLE_REF_${varName}__`;
        
        console.log(`Success! Word count roughly ${JSON.stringify(newArticle).split(/\s+/).length}`);
        break;
      } catch (e: any) {
        console.warn(`Error on ${item.title}: ${e.message}`);
      }
      attempt++;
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

  const finalOutput = `${imports}\nexport const January16Data: DayData = ${serialize(data, 0)};\n`;
  fs.writeFileSync(tsPath, finalOutput, "utf-8");
  console.log("Done generating articles for main events and updated 16.ts!");
}

main().catch(console.error);
