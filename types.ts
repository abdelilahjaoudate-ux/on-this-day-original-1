

export interface FeaturedImageMeta {
  title: string;
  imageUrl: string;
  wikipediaPage?: string;
  credit?: string;
}

export interface HistoricalEvent {
  id?: string;
  year: string;
  text: string;
  title?: string;
  imageUrl?: string;
  imageLabel?: string;
  featuredImage?: FeaturedImageMeta;
  article?: ArticleContent;
}

export interface HistoricalPerson {
  year: string;
  name: string;
  description: string;
  imageUrl?: string;
  article?: ArticleContent;
}

export interface Quote {
  text: string;
  author: string;
}

export interface FunFact {
  text: string;
  year: string;
  fullDate?: string;
}

export interface ArticleSection {
  heading: string;
  content: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ArticleContent {
  title: string;
  seoTitle?: string;
  year: string;
  // Fix: Make fields optional to support legacy data and structured responses from Gemini
  introduction?: string;
  sections?: ArticleSection[];
  conclusion?: string;
  paragraphs?: string[]; // Backward compatibility
  metaDescription?: string;
  urlSlug?: string;
  faqs?: FAQItem[];
  internalLinks?: string[];
  externalSources?: string[];
}

export interface SavedArticle extends ArticleContent {
  id: string;
  category: string;
  savedAt: string;
  month?: string;
  day?: string;
  notes?: string;
}

export interface SidebarData {
  famousBirthdaysThroughAges: HistoricalPerson[];
  historicalFact: FunFact;
  funFact?: FunFact;
  todaysStars: HistoricalPerson[];
  inventionArchive: HistoricalEvent[];
  historicalRecords: HistoricalEvent[];
}

export interface DayData {
  date: string;
  headline: string;
  events: HistoricalEvent[];
  moreEvents?: HistoricalEvent[];
  moreFirstTimeEver?: HistoricalEvent[];
  moreFilm?: HistoricalEvent[];
  moreMusic?: HistoricalEvent[];
  moreSport?: HistoricalEvent[];
  moreWar?: HistoricalEvent[];
  moreCrimes?: HistoricalEvent[];
  birthdays: HistoricalPerson[];
  celebrities: HistoricalPerson[];
  deaths: HistoricalPerson[];
  weddings: { id?: string; year: string; text?: string; title?: string; name?: string; description?: string; article?: ArticleContent }[];
  divorces: { id?: string; year: string; text?: string; title?: string; name?: string; description?: string; article?: ArticleContent }[];
  famousDeathsInHistory?: HistoricalPerson[];
  historicalFigures: {
    authors: HistoricalPerson[];
    scientists: HistoricalPerson[];
    revolutionaries: HistoricalPerson[];
    kings: HistoricalPerson[];
    inventors: HistoricalPerson[];
    notable?: HistoricalPerson[];
  };
  quote: Quote;
  quotes?: Quote[];
  trending: string[];
  film: HistoricalEvent[];
  music: HistoricalEvent[];
  sport: HistoricalEvent[];
  crimes?: HistoricalEvent[];
  war?: HistoricalEvent[];
  didYouKnow: { text: string; year?: string };
  funFact: FunFact;
  firstTimeEver: HistoricalEvent[];
  sidebar: SidebarData;
  recordsBroken?: HistoricalEvent[];
}