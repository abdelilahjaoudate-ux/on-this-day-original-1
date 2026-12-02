import { DayData, ArticleContent, HistoricalEvent, HistoricalPerson } from '../types';
import { extractDayFeaturedImage } from './seo';
import { normalizeFeaturedEventUrl, normalizePortraitUrl } from './imageUtils';

export interface ArticleEntry {
  slug: string;
  article: ArticleContent;
  imageUrl?: string;
  category: string;
}

export interface SitemapImageEntry {
  url: string;
  title?: string;
  caption?: string;
}

function normalizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function extractEventImage(ev: HistoricalEvent): string | undefined {
  if (ev.featuredImage?.imageUrl) {
    return normalizeFeaturedEventUrl(ev.featuredImage.imageUrl) || ev.featuredImage.imageUrl;
  }
  if (ev.imageUrl) {
    return normalizeFeaturedEventUrl(ev.imageUrl) || ev.imageUrl;
  }
  const match = ev.text?.match(/Image URL:\s*(https?:\/\/[^\s\n]+)/i);
  if (match) {
    const raw = match[1].trim();
    return normalizeFeaturedEventUrl(raw) || raw;
  }
  return undefined;
}

function extractPersonImage(person: HistoricalPerson): string | undefined {
  if (!person.imageUrl) return undefined;
  return normalizePortraitUrl(person.imageUrl) || person.imageUrl;
}

export function collectDayArticleEntries(dayData: DayData | null | undefined): ArticleEntry[] {
  if (!dayData) return [];

  const entries: ArticleEntry[] = [];
  const seenSlugs = new Set<string>();
  const dayFallbackImage = extractDayFeaturedImage(dayData);

  const pushEventList = (list: HistoricalEvent[] | undefined, category: string) => {
    if (!list) return;
    for (const ev of list) {
      const slug = ev?.article?.urlSlug ? normalizeSlug(ev.article.urlSlug) : '';
      if (!slug || seenSlugs.has(slug) || !ev.article) continue;
      seenSlugs.add(slug);
      entries.push({
        slug,
        article: ev.article,
        imageUrl: extractEventImage(ev) || dayFallbackImage,
        category,
      });
    }
  };

  const pushPersonList = (list: HistoricalPerson[] | undefined, category: string) => {
    if (!list) return;
    for (const person of list) {
      const slug = person?.article?.urlSlug ? normalizeSlug(person.article.urlSlug) : '';
      if (!slug || seenSlugs.has(slug) || !person.article) continue;
      seenSlugs.add(slug);
      entries.push({
        slug,
        article: person.article,
        imageUrl: extractPersonImage(person) || dayFallbackImage,
        category,
      });
    }
  };

  pushEventList(dayData.events, 'General');
  pushEventList(dayData.firstTimeEver, 'First Time Ever');
  pushEventList(dayData.war, 'War');
  pushEventList(dayData.film, 'Film & TV');
  pushEventList(dayData.crimes, 'Crimes');
  pushEventList(dayData.music, 'Music');
  pushEventList(dayData.sport, 'Sport');
  pushEventList(dayData.moreEvents, 'General');
  pushEventList(dayData.moreFirstTimeEver, 'First Time Ever');
  pushEventList(dayData.moreWar, 'War');
  pushEventList(dayData.moreFilm, 'Film & TV');
  pushEventList(dayData.moreCrimes, 'Crimes');
  pushEventList(dayData.moreMusic, 'Music');
  pushEventList(dayData.moreSport, 'Sport');
  pushEventList(dayData.recordsBroken, 'Records Broken');
  pushEventList(dayData.sidebar?.inventionArchive, 'Inventions');
  pushEventList(dayData.sidebar?.historicalRecords, 'Historical Records');

  pushPersonList(dayData.birthdays, 'Birthdays');
  pushPersonList(dayData.celebrities, 'Celebrities');
  pushPersonList(dayData.deaths, 'Deaths');
  pushPersonList(dayData.famousDeathsInHistory, 'Deaths');

  return entries;
}

export function findArticleEntryBySlug(
  dayData: DayData | null | undefined,
  rawSlug: string
): ArticleEntry | null {
  const target = normalizeSlug(rawSlug);
  if (!dayData || !target) return null;
  const entries = collectDayArticleEntries(dayData);
  return entries.find((entry) => entry.slug === target) || null;
}

export function collectDayImageEntries(dayData: DayData | null | undefined): SitemapImageEntry[] {
  if (!dayData) return [];

  const images: SitemapImageEntry[] = [];
  const seenUrls = new Set<string>();

  const pushImage = (url: string | undefined, title?: string, caption?: string) => {
    if (!url || !/^https?:\/\//i.test(url) || seenUrls.has(url)) return;
    seenUrls.add(url);
    images.push({ url, title, caption });
  };

  const lead = dayData.events?.[0];
  if (lead) {
    pushImage(
      extractEventImage(lead),
      lead.featuredImage?.title || lead.title || `${dayData.date} Lead Event`,
      lead.featuredImage?.credit
    );
  }

  for (const ev of [...(dayData.events || []), ...(dayData.firstTimeEver || [])]) {
    const img = extractEventImage(ev);
    if (img) {
      pushImage(img, ev.featuredImage?.title || ev.title || `${ev.year} Historical Event`);
    }
  }

  for (const person of [
    ...(dayData.birthdays || []),
    ...(dayData.celebrities || []),
    ...(dayData.deaths || []),
  ]) {
    pushImage(extractPersonImage(person), `${person.name} (${person.year})`);
  }

  return images.slice(0, 25);
}
