import { HistoricalPerson } from '../types';

export const PORTRAIT_THUMB_WIDTH = 330;
export const FEATURED_THUMB_WIDTH = 500;

/**
 * Normalizes Wikimedia URLs onto upload.wikimedia.org (which index.html preconnects)
 * and strips API tracking query strings like ?utm_source=...
 */
export const normalizeWikimediaHost = (url: string): string => {
  return url
    .replace(/^https:\/\/thumb\.wikimedia\.org\//i, 'https://upload.wikimedia.org/')
    .replace(/\?utm_source=[^#]+$/i, '');
};

/**
 * Ensures portrait thumbnails use an optimal HiDPI bucket (330px) when a larger
 * thumbnail (>= 380px) is passed, without blindly upscaling smaller originals.
 */
export const normalizePortraitUrl = (
  url: string | null | undefined,
  targetWidth: number = PORTRAIT_THUMB_WIDTH
): string | null => {
  if (!url) return null;
  const unified = normalizeWikimediaHost(url);
  if (/upload\.wikimedia\.org\/wikipedia\/(?:commons|en)\/thumb\//i.test(unified)) {
    return unified.replace(
      /\/(lossy-page\d+-)?(\d+)px-([^/?#]+)$/i,
      (full, prefix = '', pxStr, filename) => {
        const px = parseInt(pxStr, 10);
        if (!Number.isNaN(px) && px > targetWidth) {
          return `/${prefix}${targetWidth}px-${filename}`;
        }
        return full;
      }
    );
  }
  return unified;
};

/**
 * Ensures featured lead-event thumbnails cap overly heavy buckets (>= 700px)
 * at 500px so the primary LCP image paints immediately without losing crispness.
 */
export const normalizeFeaturedEventUrl = (
  url: string | null | undefined,
  targetWidth: number = FEATURED_THUMB_WIDTH
): string | null => {
  if (!url) return null;
  const unified = normalizeWikimediaHost(url);
  if (/upload\.wikimedia\.org\/wikipedia\/(?:commons|en)\/thumb\//i.test(unified)) {
    return unified.replace(
      /\/(lossy-page\d+-)?(\d+)px-([^/?#]+)$/i,
      (full, prefix = '', pxStr, filename) => {
        const px = parseInt(pxStr, 10);
        if (!Number.isNaN(px) && px >= 700) {
          return `/${prefix}${targetWidth}px-${filename}`;
        }
        return full;
      }
    );
  }
  return unified;
};

export const getPersonImageSources = (
  person: Pick<HistoricalPerson, 'name' | 'imageUrl'>,
  globalCache: Record<string, string>,
  staticImages: Record<string, string>
): { rawSrc: string | null; optimizedSrc: string | null } => {
  const cleanName = person.name.split('(')[0].trim();
  const rawSrc =
    person.imageUrl ||
    globalCache[person.name] ||
    staticImages[person.name] ||
    globalCache[cleanName] ||
    staticImages[cleanName] ||
    null;

  return {
    rawSrc,
    optimizedSrc: normalizePortraitUrl(rawSrc, PORTRAIT_THUMB_WIDTH),
  };
};
