import { ArticleContent, HistoricalEvent } from "../types";

// Word counting helper function to count total words in the article
export function getWordCount(art: ArticleContent | null | undefined): number {
  if (!art) return 0;
  let count = 0;
  if (art.title) count += art.title.split(/\s+/).filter(Boolean).length;
  if (art.introduction) count += art.introduction.split(/\s+/).filter(Boolean).length;
  if (art.conclusion) count += art.conclusion.split(/\s+/).filter(Boolean).length;
  if (art.sections) {
    for (const s of art.sections) {
      if (s.heading) count += s.heading.split(/\s+/).filter(Boolean).length;
      if (s.content) {
        for (const paragraph of s.content) {
          count += paragraph.split(/\s+/).filter(Boolean).length;
        }
      }
    }
  }
  return count;
}

// Generate an authentic, direct, fact-based article from the event text without generic filler or forbidden templates
export function generateHighQualityFallbackArticle(
  event: HistoricalEvent,
  month: string,
  day: string
): ArticleContent {
  const text = event.text || "";
  const year = event.year;
  const rawTitle = event.title || "";
  
  const textClause = text.split(/[.,;]/)[0].trim();
  const cleanTitle = rawTitle || `The Event of ${year}: ${textClause}`;
  const urlSlugClause = textClause.substring(0, 50).replace(/[^a-z0-9\s]/gi, '').replace(/\s+/g, '-').toLowerCase();

  // Divide the text itself into clean sentences to make sections, rather than using canned essays
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  const sections = [];
  
  if (sentences.length > 0) {
    sections.push({
      heading: `The Record of ${month} ${day}, ${year}`,
      content: [sentences.join(" ")]
    });
  }

  const article: ArticleContent = {
    title: cleanTitle,
    year,
    urlSlug: `${urlSlugClause}-${year}`,
    metaDescription: `Factual historical records of ${textClause} on ${month} ${day}, ${year}.`,
    introduction: `On the date of ${month} ${day}, ${year}, the following historical event occurred: ${text}. This record represents a documented occurrence in the history of the year ${year}.`,
    sections,
    conclusion: `This event is recorded as an authentic occurrence on ${month} ${day}, ${year}.`,
    faqs: [
      {
        question: `What happened on ${month} ${day}, ${year}?`,
        answer: `${text}`
      }
    ],
    internalLinks: [
      `Historical Events of ${year}`,
      `Chronological Archives of ${month}`
    ],
    externalSources: [
      `Official Historical Registry for ${year}`
    ]
  };

  return article;
}

// Clean pass-through of the article to ensure structure without adding any generic placeholder paragraphs or forbidden filler.
export function ensureArticleWordCount(
  article: ArticleContent, 
  event: HistoricalEvent, 
  month: string, 
  day: string
): ArticleContent {
  if (!article) return article;

  const eventYearStr = article.year || event.year || "1900";
  const sections = article.sections ? [...article.sections] : [];

  if (sections.length === 0) {
    const text = event.text || article.introduction || "";
    sections.push({
      heading: `The Event of ${month} ${day}, ${eventYearStr}`,
      content: [text]
    });
  }

  return {
    ...article,
    sections,
    conclusion: article.conclusion || `This historical occurrence remains documented under the records of the year ${eventYearStr}.`
  };
}
