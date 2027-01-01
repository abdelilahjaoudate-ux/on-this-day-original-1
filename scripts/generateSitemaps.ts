import fs from 'fs/promises';
import { statSync } from 'fs';
import path from 'path';
import { ALL_MONTHS_DATA } from '../constants';
import {
  buildRobotsTxt,
  buildSitemapIndexXml,
  buildCoreSitemapXml,
  buildDaysSitemapXml,
  buildArticlesSitemapXml,
  SitemapMonthDataset,
} from '../services/sitemapBuilder';
import { buildRssXml, buildAtomXml } from '../services/feedBuilder';

function getDayFileLastmod(month: string, day: string, fallback: string): string {
  try {
    const filePath = path.join(process.cwd(), 'data', month, `${day}.ts`);
    const stat = statSync(filePath);
    return stat.mtime.toISOString().slice(0, 10);
  } catch {
    return fallback;
  }
}

async function main() {
  const origin = (process.env.PUBLIC_SITE_URL || 'https://onthisdayarchive.com').replace(/\/+$/, '');
  const todayIso = new Date().toISOString().slice(0, 10);

  const datasets: SitemapMonthDataset[] = [];
  let latestLastmod = '';

  for (const [month, map] of Object.entries(ALL_MONTHS_DATA)) {
    const lastmodByDay: Record<string, string> = {};
    for (const day of Object.keys(map)) {
      lastmodByDay[day] = getDayFileLastmod(month, day, todayIso);
    }
    const monthLatest = Object.values(lastmodByDay).sort().pop() || todayIso;
    if (monthLatest > latestLastmod) latestLastmod = monthLatest;
    datasets.push({ month, map, lastmodByDay });
  }

  if (!latestLastmod) latestLastmod = todayIso;

  const publicDir = path.join(process.cwd(), 'public');
  await fs.mkdir(publicDir, { recursive: true });

  await Promise.all([
    fs.writeFile(path.join(publicDir, 'robots.txt'), buildRobotsTxt(origin), 'utf-8'),
    fs.writeFile(path.join(publicDir, 'sitemap.xml'), buildSitemapIndexXml(origin, latestLastmod), 'utf-8'),
    fs.writeFile(path.join(publicDir, 'sitemap-core.xml'), buildCoreSitemapXml(origin, latestLastmod), 'utf-8'),
    fs.writeFile(path.join(publicDir, 'sitemap-days.xml'), buildDaysSitemapXml(origin, datasets, latestLastmod), 'utf-8'),
    fs.writeFile(path.join(publicDir, 'sitemap-articles.xml'), buildArticlesSitemapXml(origin, datasets, latestLastmod), 'utf-8'),
    fs.writeFile(path.join(publicDir, 'rss.xml'), buildRssXml(origin, datasets, latestLastmod), 'utf-8'),
    fs.writeFile(path.join(publicDir, 'atom.xml'), buildAtomXml(origin, datasets, latestLastmod), 'utf-8'),
  ]);

  console.log(`Generated static sitemaps, feeds, and robots.txt for ${origin} (lastmod ${latestLastmod}).`);
}

main().catch((err) => {
  console.error('Failed to generate static sitemaps:', err);
  process.exit(1);
});
