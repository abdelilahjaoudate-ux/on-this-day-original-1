import { HistoricalEvent, FeaturedImageMeta } from '../types';
import { FEATURED_THUMB_WIDTH, normalizeFeaturedEventUrl } from './imageUtils';

export interface ParsedEventWithImage {
  cleanText: string;
  imageUrl: string | null;
  wikipediaPage: string | null;
  captionTitle: string;
  credit: string;
  hasExplicitImage: boolean;
}

const stripYearFromCaption = (title: string): string => {
  return title
    .replace(/\s*\(\d{1,4}(?:\s*(?:BC|BCE|AD))?\)\s*$/i, '')
    .replace(/,\s*\d{1,4}(?:\s*(?:BC|BCE|AD))?\s*$/i, '')
    .trim();
};

/**
 * Derives a concise, editorial badge title from an event's title, imageLabel, or text.
 */
export const deriveShortEventTitle = (event: HistoricalEvent, parsedTitle?: string): string => {
  if (parsedTitle && parsedTitle.trim()) {
    return stripYearFromCaption(parsedTitle.trim());
  }
  if (event.featuredImage?.title && event.featuredImage.title.trim()) {
    return stripYearFromCaption(event.featuredImage.title.trim());
  }
  if (event.imageLabel && event.imageLabel.trim()) {
    return stripYearFromCaption(event.imageLabel.trim());
  }
  if (event.title && event.title.trim()) {
    return stripYearFromCaption(event.title.trim());
  }

  const rawText = (event.text || '').replace(/\[FEATURED_IMAGE[\s\S]*$/i, '').trim();
  if (!rawText) return 'Historical Milestone';

  const firstClause = rawText.split(/[.,;—–]/)[0].trim();
  const words = firstClause.split(/\s+/);
  if (words.length <= 6) {
    return stripYearFromCaption(firstClause);
  }
  return stripYearFromCaption(words.slice(0, 5).join(' '));
};

/**
 * Parses `[FEATURED_IMAGE]` blocks (with `Title`, `Image URL`, and optional `Wikipedia Page`)
 * embedded in event text or stored on the HistoricalEvent object, returning clean display text
 * alongside the extracted Wikimedia Commons image URL and top-left caption title.
 */
export const extractFeaturedImageFromEvent = (event: HistoricalEvent): ParsedEventWithImage => {
  const rawText = event?.text || '';
  let cleanText = rawText;
  let parsedTitle: string | undefined;
  let parsedUrl: string | undefined;
  let parsedWikiPage: string | undefined;
  let parsedCredit: string | undefined;

  // Pattern 1: [FEATURED_IMAGE] block with Title: ..., Image URL: ..., Wikipedia Page: ...
  const blockRegex = /\[FEATURED_IMAGE\]([\s\S]*?)(?:\[\/FEATURED_IMAGE\]|$)/i;
  const blockMatch = cleanText.match(blockRegex);
  if (blockMatch) {
    const blockBody = blockMatch[1] || '';
    const titleMatch = blockBody.match(/(?:Title|Caption|Label)\s*[:=]\s*["']?([^"'\r\n|]+)["']?/i);
    const urlMatch = blockBody.match(/(?:Image\s*URL|Image)\s*[:=]\s*["']?((?:https?:\/\/|\/)[^\s"'|\]]+)["']?/i);
    const wikiMatch = blockBody.match(/(?:Wikipedia\s*Page|Wikipedia\s*URL|Wikipedia)\s*[:=]\s*["']?(https?:\/\/[^\s"'|\]]+)["']?/i);
    const creditMatch = blockBody.match(/(?:Credit|Source|Attribution)\s*[:=]\s*["']?([^"'\r\n|]+)["']?/i);

    if (titleMatch?.[1]) parsedTitle = titleMatch[1].trim();
    if (urlMatch?.[1]) parsedUrl = urlMatch[1].trim();
    if (wikiMatch?.[1]) parsedWikiPage = wikiMatch[1].trim();
    if (creditMatch?.[1]) parsedCredit = creditMatch[1].trim();

    cleanText = cleanText.replace(blockMatch[0], '').trim();
  }

  // Pattern 2: Inline bracketed [FEATURED_IMAGE: Title="..." | Image URL="..."]
  const inlineRegex = /\[FEATURED_IMAGE\s*[:|]\s*([^\]]+)\]/i;
  const inlineMatch = cleanText.match(inlineRegex);
  if (inlineMatch) {
    const attrs = inlineMatch[1] || '';
    const titleMatch = attrs.match(/(?:Title|Caption|Label)\s*[:=]\s*["']?([^"'|,]+)["']?/i);
    const urlMatch = attrs.match(/(?:Image\s*URL|URL|Image)\s*[:=]\s*["']?((?:https?:\/\/|\/)[^\s"'|\]]+)["']?/i);
    const wikiMatch = attrs.match(/(?:Wikipedia\s*Page|Wikipedia)\s*[:=]\s*["']?(https?:\/\/[^\s"'|\]]+)["']?/i);

    if (titleMatch?.[1] && !parsedTitle) parsedTitle = titleMatch[1].trim();
    if (urlMatch?.[1] && !parsedUrl) parsedUrl = urlMatch[1].trim();
    if (wikiMatch?.[1] && !parsedWikiPage) parsedWikiPage = wikiMatch[1].trim();

    cleanText = cleanText.replace(inlineMatch[0], '').trim();
  }

  const rawImageUrl =
    parsedUrl ||
    event.featuredImage?.imageUrl ||
    event.imageUrl ||
    null;

  const finalImageUrl = rawImageUrl
    ? normalizeFeaturedEventUrl(rawImageUrl, FEATURED_THUMB_WIDTH) || rawImageUrl
    : null;

  const finalWikiPage =
    parsedWikiPage ||
    event.featuredImage?.wikipediaPage ||
    null;

  const captionTitle = deriveShortEventTitle(event, parsedTitle);
  const credit = parsedCredit || event.featuredImage?.credit || 'Wikimedia Commons';

  return {
    cleanText: cleanText.replace(/\s+/g, ' ').trim(),
    imageUrl: finalImageUrl,
    wikipediaPage: finalWikiPage,
    captionTitle,
    credit,
    hasExplicitImage: Boolean(finalImageUrl),
  };
};

/**
 * Parses a raw text report containing historical events and optional `[FEATURED_IMAGE]`
 * blocks (with `Title`, `Image URL`, and `Wikipedia Page`) into structured HistoricalEvent objects.
 */
export const parseReportEventsWithFeaturedImage = (rawReport: string): HistoricalEvent[] => {
  if (!rawReport || !rawReport.trim()) return [];

  const events: HistoricalEvent[] = [];
  const lines = rawReport.split(/\r?\n/);
  let currentEvent: HistoricalEvent | null = null;
  let inFeaturedImageBlock = false;
  let pendingImageTitle = '';
  let pendingImageUrl = '';
  let pendingWikiPage = '';

  const flushFeaturedImage = () => {
    if (currentEvent && (pendingImageUrl || pendingImageTitle || pendingWikiPage)) {
      const normalizedUrl = pendingImageUrl
        ? normalizeFeaturedEventUrl(pendingImageUrl, FEATURED_THUMB_WIDTH) || pendingImageUrl
        : '';
      const meta: FeaturedImageMeta = {
        title: pendingImageTitle || currentEvent.title || currentEvent.imageLabel || `Milestone (${currentEvent.year})`,
        imageUrl: normalizedUrl,
        ...(pendingWikiPage ? { wikipediaPage: pendingWikiPage } : {}),
        credit: 'Wikimedia Commons',
      };
      currentEvent.featuredImage = meta;
      if (normalizedUrl) currentEvent.imageUrl = normalizedUrl;
      if (pendingImageTitle) {
        currentEvent.imageLabel = pendingImageTitle;
        if (!currentEvent.title) currentEvent.title = pendingImageTitle;
      }
    }
    inFeaturedImageBlock = false;
    pendingImageTitle = '';
    pendingImageUrl = '';
    pendingWikiPage = '';
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (/^\[FEATURED_IMAGE/i.test(line)) {
      inFeaturedImageBlock = true;
      const inlineTitle = line.match(/(?:Title|Caption)\s*[:=]\s*["']?([^"'|\]]+)["']?/i);
      const inlineUrl = line.match(/(?:Image\s*URL|Image)\s*[:=]\s*["']?(https?:\/\/[^\s"'|\]]+)["']?/i);
      const inlineWiki = line.match(/(?:Wikipedia\s*Page|Wikipedia)\s*[:=]\s*["']?(https?:\/\/[^\s"'|\]]+)["']?/i);
      if (inlineTitle?.[1]) pendingImageTitle = inlineTitle[1].trim();
      if (inlineUrl?.[1]) pendingImageUrl = inlineUrl[1].trim();
      if (inlineWiki?.[1]) pendingWikiPage = inlineWiki[1].trim();
      continue;
    }

    if (inFeaturedImageBlock) {
      if (/^\[\/FEATURED_IMAGE\]/i.test(line)) {
        flushFeaturedImage();
        continue;
      }
      const titleMatch = line.match(/^(?:[-*•]\s*)?(?:Title|Caption|Label)\s*[:=]\s*(.+)$/i);
      if (titleMatch?.[1]) {
        pendingImageTitle = titleMatch[1].replace(/^["']|["']$/g, '').trim();
        continue;
      }
      const urlMatch = line.match(/^(?:[-*•]\s*)?(?:Image\s*URL|Image)\s*[:=]\s*(https?:\/\/\S+)/i);
      if (urlMatch?.[1]) {
        pendingImageUrl = urlMatch[1].replace(/^["']|["']$/g, '').trim();
        continue;
      }
      const wikiMatch = line.match(/^(?:[-*•]\s*)?(?:Wikipedia\s*Page|Wikipedia\s*URL|Wikipedia)\s*[:=]\s*(https?:\/\/\S+)/i);
      if (wikiMatch?.[1]) {
        pendingWikiPage = wikiMatch[1].replace(/^["']|["']$/g, '').trim();
        continue;
      }
    }

    // Match standard event line: "366 Waiting..." or "1492 - The Reconquista..."
    const eventMatch = line.match(/^(?:[-*•]\s*)?(\d{1,4}(?:\s*(?:BC|BCE|AD))?)\s*(?:[-–—:]\s*|\s+)(.+)$/i);
    if (eventMatch) {
      if (inFeaturedImageBlock) flushFeaturedImage();
      const year = eventMatch[1].trim();
      const body = eventMatch[2].trim();
      const extracted = extractFeaturedImageFromEvent({ year, text: body });
      currentEvent = {
        year,
        text: extracted.cleanText,
        title: extracted.captionTitle,
        ...(extracted.imageUrl
          ? {
              imageUrl: extracted.imageUrl,
              imageLabel: extracted.captionTitle,
              featuredImage: {
                title: extracted.captionTitle,
                imageUrl: extracted.imageUrl,
                ...(extracted.wikipediaPage ? { wikipediaPage: extracted.wikipediaPage } : {}),
                credit: extracted.credit,
              },
            }
          : {}),
      };
      events.push(currentEvent);
    }
  }

  if (inFeaturedImageBlock) {
    flushFeaturedImage();
  }

  return events;
};
