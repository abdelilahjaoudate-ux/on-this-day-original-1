/// <reference types="vite/client" />
import { DayData, ArticleContent } from "../types";
import { normalizeDayDataImages } from "./imageUtils";

declare global {
  interface Window {
    __INITIAL_DAY_DATA__?: {
      month: string;
      day: string;
      data: DayData;
    };
    __INITIAL_ARTICLE__?: {
      month: string;
      day: string;
      slug: string;
      article: ArticleContent;
    };
  }
}

const dayModuleLoaders = import.meta.glob<Record<string, DayData>>("../data/*/*.ts");
const memoryDayCache: Record<string, DayData> = {};

function makeKey(month: string, day: string): string {
  return `${month.trim().toLowerCase()}_${day.trim()}`;
}

export function getInitialWindowDayData(month: string, day: string): DayData | null {
  if (typeof window === "undefined") return null;
  const ssr = window.__INITIAL_DAY_DATA__;
  if (
    ssr &&
    ssr.data &&
    ssr.month?.toLowerCase() === month.toLowerCase() &&
    String(ssr.day) === String(day)
  ) {
    const normalized = normalizeDayDataImages(ssr.data);
    memoryDayCache[makeKey(month, day)] = normalized;
    return normalized;
  }
  return memoryDayCache[makeKey(month, day)] || null;
}

export function getInitialWindowArticle(
  month: string,
  day: string,
  slug: string
): ArticleContent | null {
  if (typeof window === "undefined") return null;
  const ssr = window.__INITIAL_ARTICLE__;
  if (
    ssr &&
    ssr.article &&
    ssr.month?.toLowerCase() === month.toLowerCase() &&
    String(ssr.day) === String(day) &&
    ssr.slug?.toLowerCase() === slug.toLowerCase()
  ) {
    return ssr.article;
  }
  return null;
}

export async function loadDayDataAsync(month: string, day: string): Promise<DayData | null> {
  const key = makeKey(month, day);
  if (memoryDayCache[key]) {
    return memoryDayCache[key];
  }

  const ssrMatch = getInitialWindowDayData(month, day);
  if (ssrMatch) {
    return ssrMatch;
  }

  const normalizedMonth =
    month.charAt(0).toUpperCase() + month.slice(1).toLowerCase();
  const targetSuffix = `/${normalizedMonth}/${day}.ts`;
  const matchingPath = Object.keys(dayModuleLoaders).find((p) =>
    p.endsWith(targetSuffix)
  );

  if (!matchingPath) {
    return null;
  }

  try {
    const mod = await dayModuleLoaders[matchingPath]();
    const expectedExportName = `${normalizedMonth}${day}Data`;
    const resolved =
      mod[expectedExportName] ||
      (Object.values(mod).find(
        (v): v is DayData => Boolean(v && typeof v === "object" && "events" in v)
      ) ?? null);

    if (resolved) {
      const normalized = normalizeDayDataImages(resolved);
      memoryDayCache[key] = normalized;
      return normalized;
    }
  } catch (err) {
    console.warn(`Failed dynamic import for ${normalizedMonth} ${day}:`, err);
  }

  return null;
}
