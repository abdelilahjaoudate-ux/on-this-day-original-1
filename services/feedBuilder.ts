import { DayData } from '../types';
import { buildDayPath, buildArticlePath } from './router';
import { collectDayArticleEntries } from './articleLookup';
import { cleanPlainText, extractDayFeaturedImage } from './seo';

export interface FeedMonthDataset {
  month: string;
  map: Record<string, DayData>;
  lastmodByDay?: Record<string, string>;
}

interface FeedItem {
  id: string;
  title: string;
  link: string;
  description: string;
  category: string;
  isoDate: string;
  rfcDate: string;
  imageUrl?: string;
}

function escapeXmlText(value: string): string {
  return (value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoTimestamp(dateStr: string): string {
  const parsed = Date.parse(dateStr);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString();
  }
  return new Date().toISOString();
}

function toRfc822Date(dateStr: string): string {
  const parsed = Date.parse(dateStr);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toUTCString();
  }
  return new Date().toUTCString();
}

function collectFeedItems(
  origin: string,
  datasets: FeedMonthDataset[],
  fallbackLastmod: string,
  limit: number = 60
): FeedItem[] {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const items: FeedItem[] = [];

  for (const { month, map, lastmodByDay } of datasets) {
    const sortedDays = Object.keys(map).sort((a, b) => Number(b) - Number(a));
    for (const day of sortedDays) {
      const dayData = map[day];
      if (!dayData || !dayData.events || dayData.events.length === 0) continue;

      const dayMod = lastmodByDay?.[day] || fallbackLastmod;
      const isoDate = toIsoTimestamp(dayMod);
      const rfcDate = toRfc822Date(dayMod);
      const dateLabel = dayData.date && dayData.date !== 'Unknown' ? dayData.date : `${month} ${day}`;
      const lead = dayData.events[0];
      const dayUrl = `${cleanOrigin}${buildDayPath(month, day)}`;
      const leadSummary = lead
        ? `${lead.year}: ${cleanPlainText(lead.text)}`
        : `Explore historical events, famous birthdays, deaths, and facts for ${dateLabel}.`;

      items.push({
        id: dayUrl,
        title: `${dateLabel} in History – Events, Birthdays & Facts`,
        link: dayUrl,
        description: leadSummary,
        category: 'This Day in History',
        isoDate,
        rfcDate,
        imageUrl: extractDayFeaturedImage(dayData),
      });

      const articles = collectDayArticleEntries(dayData);
      for (const entry of articles.slice(0, 12)) {
        const articleUrl = `${cleanOrigin}${buildArticlePath(month, day, entry.slug)}`;
        items.push({
          id: articleUrl,
          title: entry.article.title,
          link: articleUrl,
          description:
            entry.article.metaDescription ||
            cleanPlainText(entry.article.introduction || '').slice(0, 220),
          category: entry.category,
          isoDate,
          rfcDate,
          imageUrl: entry.imageUrl,
        });
      }
    }
  }

  return items.slice(0, limit);
}

export function buildRssXml(
  origin: string,
  datasets: FeedMonthDataset[],
  fallbackLastmod: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const items = collectFeedItems(cleanOrigin, datasets, fallbackLastmod);
  const lastBuildDate = toRfc822Date(fallbackLastmod);

  const itemsXml = items
    .map((item) => {
      const mediaTag =
        item.imageUrl && /^https?:\/\//i.test(item.imageUrl)
          ? `\n      <media:content url="${escapeXmlText(item.imageUrl)}" medium="image" />`
          : '';
      return `    <item>
      <title>${escapeXmlText(item.title)}</title>
      <link>${escapeXmlText(item.link)}</link>
      <guid isPermaLink="true">${escapeXmlText(item.id)}</guid>
      <pubDate>${escapeXmlText(item.rfcDate)}</pubDate>
      <category>${escapeXmlText(item.category)}</category>
      <description>${escapeXmlText(item.description)}</description>${mediaTag}
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Today in History: Events &amp; Birthdays | On This Day Archive</title>
    <link>${escapeXmlText(cleanOrigin)}/</link>
    <description>What happened today in history? Explore major historical events, famous birthdays, notable deaths, inventions, and milestones in film, music, and sports.</description>
    <language>en-us</language>
    <lastBuildDate>${escapeXmlText(lastBuildDate)}</lastBuildDate>
    <atom:link href="${escapeXmlText(cleanOrigin)}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}

export function buildAtomXml(
  origin: string,
  datasets: FeedMonthDataset[],
  fallbackLastmod: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const items = collectFeedItems(cleanOrigin, datasets, fallbackLastmod);
  const updated = toIsoTimestamp(fallbackLastmod);

  const entriesXml = items
    .map(
      (item) => `  <entry>
    <id>${escapeXmlText(item.id)}</id>
    <title>${escapeXmlText(item.title)}</title>
    <link rel="alternate" type="text/html" href="${escapeXmlText(item.link)}" />
    <updated>${escapeXmlText(item.isoDate)}</updated>
    <published>${escapeXmlText(item.isoDate)}</published>
    <category term="${escapeXmlText(item.category)}" />
    <summary type="text">${escapeXmlText(item.description)}</summary>
  </entry>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${escapeXmlText(cleanOrigin)}/</id>
  <title>Today in History: Events &amp; Birthdays | On This Day Archive</title>
  <subtitle>What happened today in history? Explore major historical events, famous birthdays, notable deaths, inventions, and milestones in film, music, and sports.</subtitle>
  <updated>${escapeXmlText(updated)}</updated>
  <link rel="self" type="application/atom+xml" href="${escapeXmlText(cleanOrigin)}/atom.xml" />
  <link rel="alternate" type="text/html" href="${escapeXmlText(cleanOrigin)}/" />
  <author>
    <name>On This Day Archive Editorial Desk</name>
    <email>contact@onthisdayarchive.com</email>
  </author>
${entriesXml}
</feed>
`;
}
