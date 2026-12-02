import { DayData } from '../types';
import { buildDayPath, buildArchivePath, buildArticlePath } from './router';
import { collectDayArticleEntries, collectDayImageEntries } from './articleLookup';

export interface SitemapMonthDataset {
  month: string;
  map: Record<string, DayData>;
  lastmodByDay?: Record<string, string>;
}

export function escapeXml(value: string): string {
  return (value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildRobotsTxt(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapIndexXml(origin: string, lastmod: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const sitemaps = [
    `${cleanOrigin}/sitemap-core.xml`,
    `${cleanOrigin}/sitemap-days.xml`,
    `${cleanOrigin}/sitemap-articles.xml`,
  ];

  const entries = sitemaps
    .map(
      (loc) =>
        `  <sitemap>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n  </sitemap>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`;
}

export function buildCoreSitemapXml(origin: string, lastmod: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const coreUrls = [
    { loc: `${cleanOrigin}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${cleanOrigin}/about`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${cleanOrigin}/contact`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${cleanOrigin}/privacy-policy`, changefreq: 'monthly', priority: '0.4' },
    { loc: `${cleanOrigin}/terms-of-use`, changefreq: 'monthly', priority: '0.4' },
    { loc: `${cleanOrigin}/disclaimer`, changefreq: 'monthly', priority: '0.4' },
  ];

  const rows = coreUrls
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

export function buildDaysSitemapXml(
  origin: string,
  datasets: SitemapMonthDataset[],
  fallbackLastmod: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const blocks: string[] = [];

  for (const { month, map, lastmodByDay } of datasets) {
    const sortedDays = Object.keys(map).sort((a, b) => Number(a) - Number(b));
    for (const day of sortedDays) {
      const dayData = map[day];
      if (!dayData || !dayData.events || dayData.events.length === 0) continue;

      const dayLastmod = lastmodByDay?.[day] || fallbackLastmod;
      const images = collectDayImageEntries(dayData);
      const imageXml = images
        .map((img) => {
          const titleTag = img.title ? `\n      <image:title>${escapeXml(img.title)}</image:title>` : '';
          return `    <image:image>\n      <image:loc>${escapeXml(img.url)}</image:loc>${titleTag}\n    </image:image>`;
        })
        .join('\n');

      blocks.push(
        `  <url>\n    <loc>${escapeXml(`${cleanOrigin}${buildDayPath(month, day)}`)}</loc>\n    <lastmod>${escapeXml(dayLastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>${imageXml ? `\n${imageXml}` : ''}\n  </url>`
      );

      const archivePairs: Array<[string, unknown[] | undefined]> = [
        ['General', dayData.moreEvents],
        ['First Time Ever', dayData.moreFirstTimeEver],
        ['War', dayData.moreWar],
        ['Film & TV', dayData.moreFilm],
        ['Crimes', dayData.moreCrimes],
        ['Music', dayData.moreMusic],
        ['Sport', dayData.moreSport],
      ];

      for (const [category, list] of archivePairs) {
        if (list && list.length > 0) {
          blocks.push(
            `  <url>\n    <loc>${escapeXml(`${cleanOrigin}${buildArchivePath(month, day, category)}`)}</loc>\n    <lastmod>${escapeXml(dayLastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>`
          );
        }
      }
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${blocks.join('\n')}\n</urlset>\n`;
}

export function buildArticlesSitemapXml(
  origin: string,
  datasets: SitemapMonthDataset[],
  fallbackLastmod: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const blocks: string[] = [];

  for (const { month, map, lastmodByDay } of datasets) {
    const sortedDays = Object.keys(map).sort((a, b) => Number(a) - Number(b));
    for (const day of sortedDays) {
      const dayData = map[day];
      if (!dayData) continue;

      const dayLastmod = lastmodByDay?.[day] || fallbackLastmod;
      const articles = collectDayArticleEntries(dayData);

      for (const item of articles) {
        const loc = `${cleanOrigin}${buildArticlePath(month, day, item.slug)}`;
        const imageBlock =
          item.imageUrl && /^https?:\/\//i.test(item.imageUrl)
            ? `\n    <image:image>\n      <image:loc>${escapeXml(item.imageUrl)}</image:loc>\n      <image:title>${escapeXml(item.article.title)}</image:title>\n    </image:image>`
            : '';

        blocks.push(
          `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(dayLastmod)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>${imageBlock}\n  </url>`
        );
      }
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${blocks.join('\n')}\n</urlset>\n`;
}
