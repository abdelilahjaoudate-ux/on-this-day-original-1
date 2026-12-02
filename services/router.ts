import {
  MONTHS,
  AVAILABLE_MONTHS,
  AVAILABLE_ARCHIVE_DAYS,
  getOrderedAvailableDates,
} from './sharedConstants';

export type LegalPageSlug = 'about' | 'contact' | 'privacy-policy' | 'terms-of-use' | 'disclaimer';

export type ParsedRoute =
  | { type: 'home'; month: string; day: string }
  | { type: 'day'; month: string; day: string }
  | { type: 'archive'; month: string; day: string; category: string }
  | { type: 'article'; month: string; day: string; slug: string }
  | { type: 'legal'; page: LegalPageSlug }
  | { type: 'not-found'; path: string };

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

export function normalizeMonth(rawMonth: string): string | null {
  const cleaned = (rawMonth || '').trim().toLowerCase();
  const match = AVAILABLE_MONTHS.find((m) => m.toLowerCase() === cleaned);
  return match || null;
}

export function normalizeDay(rawDay: string, month: string): string | null {
  const trimmed = (rawDay || '').trim();
  const num = Number.parseInt(trimmed, 10);
  if (!Number.isFinite(num) || String(num) !== trimmed) return null;
  const availableDays = AVAILABLE_ARCHIVE_DAYS[month] || [];
  const candidate = String(num);
  return availableDays.includes(candidate) ? candidate : null;
}

export function getCategorySlug(category: string): string {
  return CATEGORY_TO_SLUG[category] || 'general';
}

export function getTodayRouteDate(): { month: string; day: string } {
  const now = new Date();
  const sysMonth = MONTHS[now.getMonth()];
  const sysDay = String(now.getDate());
  if (sysMonth && AVAILABLE_ARCHIVE_DAYS[sysMonth]?.includes(sysDay)) {
    return { month: sysMonth, day: sysDay };
  }
  const ordered = getOrderedAvailableDates();
  return ordered[ordered.length - 1] || { month: 'December', day: '1' };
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
        if (segments.length === 2) {
          return { type: 'day', month, day };
        }
        if (segments.length === 3 && SLUG_TO_CATEGORY[segments[2]]) {
          return { type: 'archive', month, day, category: SLUG_TO_CATEGORY[segments[2]] };
        }
        if (segments.length === 4 && segments[2] === 'article' && segments[3]) {
          return { type: 'article', month, day, slug: segments[3] };
        }
      }
    }
  }

  return { type: 'not-found', path: cleanPath };
}

export function buildDayPath(month: string, day: string): string {
  return `/${month.toLowerCase()}/${day}`;
}

export function buildArchivePath(month: string, day: string, category: string): string {
  return `/${month.toLowerCase()}/${day}/${getCategorySlug(category)}`;
}

export function buildArticlePath(month: string, day: string, slug: string): string {
  return `/${month.toLowerCase()}/${day}/article/${encodeURIComponent(slug.trim().toLowerCase())}`;
}

export function buildLegalPath(page: LegalPageSlug): string {
  return `/${page}`;
}
