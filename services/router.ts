import { MONTHS } from './sharedConstants';

export type LegalPageSlug = 'about' | 'contact' | 'privacy-policy' | 'terms-of-use' | 'disclaimer';

export type ParsedRoute =
  | { type: 'home'; month: string; day: string }
  | { type: 'day'; month: string; day: string }
  | { type: 'archive'; month: string; day: string; category: string }
  | { type: 'legal'; page: LegalPageSlug };

const CATEGORY_TO_SLUG: Record<string, string> = {
  General: 'general',
  'First Time Ever': 'first-time-ever',
  War: 'war',
  'Film & TV': 'film-tv',
  Crimes: 'crimes',
  Music: 'music',
  Sport: 'sport',
};

const SLUG_TO_CATEGORY: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_TO_SLUG).map(([cat, slug]) => [slug, cat])
);

const LEGAL_SLUGS: Set<string> = new Set([
  'about',
  'contact',
  'privacy-policy',
  'terms-of-use',
  'disclaimer',
]);

const MAX_DAYS_BY_MONTH: Record<string, number> = {
  January: 31,
  February: 29,
  March: 31,
  April: 30,
  May: 31,
  June: 30,
  July: 31,
  August: 31,
  September: 30,
  October: 31,
  November: 30,
  December: 31,
};

export function normalizeMonth(rawMonth: string): string | null {
  const cleaned = (rawMonth || '').trim().toLowerCase();
  const match = MONTHS.find((m) => m.toLowerCase() === cleaned);
  return match || null;
}

export function normalizeDay(rawDay: string, month: string): string | null {
  const num = Number.parseInt((rawDay || '').trim(), 10);
  if (!Number.isFinite(num) || String(num) !== (rawDay || '').trim()) return null;
  const maxDays = MAX_DAYS_BY_MONTH[month] || 31;
  if (num < 1 || num > maxDays) return null;
  return String(num);
}

export function getCategorySlug(category: string): string {
  return CATEGORY_TO_SLUG[category] || 'general';
}

export function getTodayRouteDate(): { month: string; day: string } {
  const now = new Date();
  const month = MONTHS[now.getMonth()] || 'December';
  const day = String(now.getDate());
  return { month, day };
}

export function parseRoute(pathname: string): ParsedRoute {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  if (cleanPath === '/') {
    return { type: 'home', ...getTodayRouteDate() };
  }

  const segments = cleanPath.split('/').filter(Boolean).map((s) => decodeURIComponent(s).toLowerCase());

  if (segments.length === 1 && LEGAL_SLUGS.has(segments[0])) {
    return { type: 'legal', page: segments[0] as LegalPageSlug };
  }

  if (segments.length >= 2) {
    const month = normalizeMonth(segments[0]);
    if (month) {
      const day = normalizeDay(segments[1], month);
      if (day) {
        if (segments.length === 3 && SLUG_TO_CATEGORY[segments[2]]) {
          return { type: 'archive', month, day, category: SLUG_TO_CATEGORY[segments[2]] };
        }
        if (segments.length === 2) {
          return { type: 'day', month, day };
        }
      }
    }
  }

  return { type: 'home', ...getTodayRouteDate() };
}

export function buildDayPath(month: string, day: string): string {
  return `/${month.toLowerCase()}/${day}`;
}

export function buildArchivePath(month: string, day: string, category: string): string {
  return `/${month.toLowerCase()}/${day}/${getCategorySlug(category)}`;
}

export function buildLegalPath(page: LegalPageSlug): string {
  return `/${page}`;
}
