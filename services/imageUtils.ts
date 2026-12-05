import { DayData, HistoricalEvent, HistoricalPerson } from '../types';

export const PORTRAIT_THUMB_WIDTH = 500;
export const FEATURED_THUMB_WIDTH = 960;

/**
 * Normalizes Wikimedia URLs onto upload.wikimedia.org (which index.html preconnects)
 * and strips API tracking query strings like ?utm_source=...
 */
export const normalizeWikimediaHost = (url: string): string => {
  return url
    .replace(/^https:\/\/thumb\.wikimedia\.org\//i, 'https://upload.wikimedia.org/')
    .replace(/\?utm_source=[^#]+$/i, '');
};

const buildCommonsThumbUrl = (url: string, targetWidth: number): string => {
  const rawMatch = url.match(
    /^(https:\/\/upload\.wikimedia\.org\/wikipedia\/(?:commons|en))\/([a-f0-9]+\/[a-f0-9]+\/([^/?#]+\.(?:jpe?g|png|webp)))$/i
  );
  if (rawMatch) {
    return `${rawMatch[1]}/thumb/${rawMatch[2]}/${targetWidth}px-${rawMatch[3]}`;
  }
  return url;
};

/**
 * Ensures portrait thumbnails use an optimal HiDPI bucket (330px) when a larger
 * or older thumbnail (250px or >= 380px) is passed, without blindly upscaling
 * verified small non-thumb originals.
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
        if (!Number.isNaN(px) && px >= 200 && px !== targetWidth) {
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
 * or future unresized raw Wikimedia images at 500px so LCP paints immediately.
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
        if (!Number.isNaN(px) && (px < targetWidth || px >= 1280)) {
          return `/${prefix}${targetWidth}px-${filename}`;
        }
        return full;
      }
    );
  }
  return buildCommonsThumbUrl(unified, targetWidth);
};

export const normalizePortraitRecord = (
  record: Record<string, string>
): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const [key, val] of Object.entries(record)) {
    out[key] = normalizePortraitUrl(val, PORTRAIT_THUMB_WIDTH) || val;
  }
  return out;
};

const normalizePersonImages = (person: HistoricalPerson): HistoricalPerson => {
  if (!person || !person.imageUrl) return person;
  const normalized = normalizePortraitUrl(person.imageUrl, PORTRAIT_THUMB_WIDTH);
  if (!normalized || normalized === person.imageUrl) return person;
  return { ...person, imageUrl: normalized };
};

const normalizeEventTextUrls = (text: string): string => {
  if (!text || !text.includes('wikimedia.org')) return text;
  return text.replace(
    /https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/(?:commons|en)\/[^\s"'`<>\\\]]+/gi,
    (match) => normalizeFeaturedEventUrl(match, FEATURED_THUMB_WIDTH) || match
  );
};

export const normalizeEventImages = (ev: HistoricalEvent): HistoricalEvent => {
  if (!ev) return ev;
  const nextImageUrl = ev.imageUrl
    ? normalizeFeaturedEventUrl(ev.imageUrl, FEATURED_THUMB_WIDTH) || ev.imageUrl
    : ev.imageUrl;
  const nextFeatured = ev.featuredImage
    ? {
        ...ev.featuredImage,
        imageUrl:
          normalizeFeaturedEventUrl(ev.featuredImage.imageUrl, FEATURED_THUMB_WIDTH) ||
          ev.featuredImage.imageUrl,
      }
    : ev.featuredImage;
  const nextText = ev.text ? normalizeEventTextUrls(ev.text) : ev.text;

  if (
    nextImageUrl === ev.imageUrl &&
    nextFeatured === ev.featuredImage &&
    nextText === ev.text
  ) {
    return ev;
  }
  return {
    ...ev,
    text: nextText,
    ...(nextImageUrl !== undefined ? { imageUrl: nextImageUrl } : {}),
    ...(nextFeatured !== undefined ? { featuredImage: nextFeatured } : {}),
  };
};

export const normalizeEventsListImages = (
  list?: HistoricalEvent[]
): HistoricalEvent[] | undefined => {
  if (!Array.isArray(list)) return list;
  return list.map(normalizeEventImages);
};

/**
 * System-wide normalizer applied to every DayData loaded from static files,
 * SSR injection, dynamic imports, API responses, or IndexedDB cache.
 */
export const normalizeDayDataImages = (dayData: DayData): DayData => {
  if (!dayData) return dayData;

  const mapPeople = (list?: HistoricalPerson[]) =>
    Array.isArray(list) ? list.map(normalizePersonImages) : list;

  const hf = dayData.historicalFigures;
  const normalizedHf = hf
    ? {
        authors: mapPeople(hf.authors) || [],
        scientists: mapPeople(hf.scientists) || [],
        revolutionaries: mapPeople(hf.revolutionaries) || [],
        kings: mapPeople(hf.kings) || [],
        inventors: mapPeople(hf.inventors) || [],
        ...(hf.notable ? { notable: mapPeople(hf.notable) } : {}),
      }
    : hf;

  return {
    ...dayData,
    events: normalizeEventsListImages(dayData.events) || [],
    firstTimeEver: normalizeEventsListImages(dayData.firstTimeEver) || [],
    film: normalizeEventsListImages(dayData.film) || [],
    music: normalizeEventsListImages(dayData.music) || [],
    sport: normalizeEventsListImages(dayData.sport) || [],
    crimes: normalizeEventsListImages(dayData.crimes),
    war: normalizeEventsListImages(dayData.war),
    moreEvents: normalizeEventsListImages(dayData.moreEvents),
    moreFirstTimeEver: normalizeEventsListImages(dayData.moreFirstTimeEver),
    moreFilm: normalizeEventsListImages(dayData.moreFilm),
    moreWar: normalizeEventsListImages(dayData.moreWar),
    moreMusic: normalizeEventsListImages(dayData.moreMusic),
    moreSport: normalizeEventsListImages(dayData.moreSport),
    moreCrimes: normalizeEventsListImages(dayData.moreCrimes),
    recordsBroken: normalizeEventsListImages(dayData.recordsBroken),
    birthdays: mapPeople(dayData.birthdays) || [],
    celebrities: mapPeople(dayData.celebrities) || [],
    deaths: mapPeople(dayData.deaths) || [],
    famousDeathsInHistory: mapPeople(dayData.famousDeathsInHistory),
    historicalFigures: normalizedHf,
    sidebar: dayData.sidebar
      ? {
          ...dayData.sidebar,
          famousBirthdaysThroughAges:
            mapPeople(dayData.sidebar.famousBirthdaysThroughAges) || [],
          todaysStars: mapPeople(dayData.sidebar.todaysStars) || [],
        }
      : dayData.sidebar,
  };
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
