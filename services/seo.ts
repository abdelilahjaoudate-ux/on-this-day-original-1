import { DayData, ArticleContent } from '../types';
import { buildDayPath, buildArchivePath } from './router';
import { normalizeFeaturedEventUrl } from './imageUtils';

export interface SeoPayload {
  title: string;
  description: string;
  keywords: string;
  imageUrl?: string;
  imageAlt?: string;
  jsonLd: Record<string, unknown>;
}

const DEFAULT_FALLBACK_IMAGE =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Rosa_Parks_being_fingerprinted_by_Deputy_Sheriff_D.H._Lackey_after_being_arrested_on_February_22%2C_1956%2C_during_the_Montgomery_bus_boycott.jpg/500px-Rosa_Parks_being_fingerprinted_by_Deputy_Sheriff_D.H._Lackey_after_being_arrested_on_February_22%2C_1956%2C_during_the_Montgomery_bus_boycott.jpg';

const BASE_KEYWORDS = [
  'on this day',
  'today in history',
  'what happened on this day',
  'historical events',
  'famous birthdays',
  'famous deaths',
  'history timeline',
  'on this day archive',
];

export function cleanPlainText(raw: string): string {
  return (raw || '')
    .replace(/\[FEATURED_IMAGE\][\s\S]*?\[\/FEATURED_IMAGE\]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractDayFeaturedImage(dayData?: DayData | null): string | undefined {
  if (!dayData || !dayData.events || dayData.events.length === 0) return undefined;
  const lead = dayData.events[0];
  let raw: string | undefined;
  if (lead.featuredImage?.imageUrl) raw = lead.featuredImage.imageUrl;
  else if (lead.imageUrl) raw = lead.imageUrl;
  else {
    const match = lead.text?.match(/Image URL:\s*(https?:\/\/[^\s\n]+)/i);
    if (match) raw = match[1].trim();
  }
  return raw ? normalizeFeaturedEventUrl(raw) || raw : undefined;
}

function clampLength(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? slice.slice(0, lastSpace) : slice).replace(/[.,;:–-]+$/, '') + '.';
}

function buildKeywordsString(terms: string[]): string {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const term of terms) {
    const cleaned = (term || '').trim();
    const key = cleaned.toLowerCase();
    if (!cleaned || seen.has(key)) continue;
    seen.add(key);
    out.push(cleaned);
  }
  return out.join(', ');
}

export function buildDaySeoPayload(
  dayData: DayData | null | undefined,
  month: string,
  day: string,
  origin: string,
  options?: { isHome?: boolean; archiveCategory?: string; lastmod?: string }
): SeoPayload {
  const dateLabel = dayData?.date && dayData.date !== 'Unknown' ? dayData.date : `${month} ${day}`;
  const isHome = Boolean(options?.isHome);
  const archiveCategory = options?.archiveCategory;
  const canonicalUrl = archiveCategory
    ? `${origin}${buildArchivePath(month, day, archiveCategory)}`
    : `${origin}${isHome ? '/' : buildDayPath(month, day)}`;

  let title: string;
  if (archiveCategory) {
    const candidate = `${dateLabel} ${archiveCategory} Archive | On This Day Archive`;
    title = candidate.length <= 60 ? candidate : `${dateLabel} ${archiveCategory} – History Archive`;
  } else if (isHome) {
    title = 'On This Day Archive – Today in History, Film, Music & Sport';
  } else {
    const candidate = `${dateLabel} in History – Events, Birthdays & Facts`;
    title = candidate.length <= 60 ? candidate : `${dateLabel} in History | On This Day Archive`;
  }

  let description: string;
  if (archiveCategory) {
    description = clampLength(
      `Browse what happened on ${dateLabel} in ${archiveCategory.toLowerCase()} history: verified dates, key turning points, and event timelines on On This Day Archive.`,
      160
    );
  } else if (isHome) {
    description =
      'Find out what happened today or any day in history on On This Day Archive. Verified events, firsts, inventions, film, music, sport, birthdays, deaths & facts.';
  } else if (dayData && dayData.events && dayData.events.length > 0) {
    const lead = dayData.events[0];
    const leadShort = lead.title
      ? `${lead.year} ${lead.title}`
      : `${lead.year} ${cleanPlainText(lead.text).slice(0, 48)}`;
    const fullCandidate = `What happened on ${dateLabel} in history: ${leadShort}, historic firsts, inventions, famous birthdays, deaths & facts on On This Day Archive.`;
    if (fullCandidate.length <= 160) {
      description = fullCandidate;
    } else {
      description = clampLength(
        `Explore ${dateLabel} in history: ${lead.year} ${cleanPlainText(lead.title || lead.text).slice(0, 42)}, famous birthdays, deaths, firsts, and daily facts.`,
        160
      );
    }
  } else {
    description = clampLength(
      `Discover verified historical events, famous birthdays, deaths, inventions, and cultural milestones for ${dateLabel} on On This Day Archive.`,
      160
    );
  }

  const leadTitle = dayData?.events?.[0]?.featuredImage?.title || dayData?.events?.[0]?.title;
  const imageAlt = archiveCategory
    ? `${dateLabel} ${archiveCategory} History Archive on On This Day Archive`
    : leadTitle
      ? `${leadTitle} – ${dateLabel} in History`
      : `${dateLabel} Historical Events and Birthdays – On This Day Archive`;

  const keywords = buildKeywordsString(
    archiveCategory
      ? [
          `${dateLabel} ${archiveCategory} history`,
          `what happened on ${dateLabel}`,
          `${dateLabel} in history`,
          `${archiveCategory} milestones`,
          ...BASE_KEYWORDS,
        ]
      : isHome
        ? [
            ...BASE_KEYWORDS,
            'what happened today in history',
            'film history',
            'music history',
            'sport history',
            'military history',
            'famous weddings and divorces',
          ]
        : [
            `on this day ${dateLabel}`,
            `${dateLabel} in history`,
            `what happened on ${dateLabel}`,
            `${dateLabel} historical events`,
            `${dateLabel} famous birthdays`,
            `${dateLabel} famous deaths`,
            ...(leadTitle ? [leadTitle] : []),
            ...BASE_KEYWORDS,
          ]
  );

  const imageUrl = extractDayFeaturedImage(dayData) || DEFAULT_FALLBACK_IMAGE;

  const events = (dayData?.events || []).slice(0, 6);
  const birthdays = [...(dayData?.birthdays || []), ...(dayData?.celebrities || [])].slice(0, 5);
  const deaths = [...(dayData?.deaths || []), ...(dayData?.famousDeathsInHistory || [])].slice(0, 5);
  const firstEvent = dayData?.firstTimeEver?.[0];

  const faqEntries: Array<{ '@type': 'Question'; name: string; acceptedAnswer: { '@type': 'Answer'; text: string } }> = [];

  if (events.length > 0) {
    faqEntries.push({
      '@type': 'Question',
      name: `What major historical events happened on ${dateLabel}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: events
          .slice(0, 3)
          .map((e) => `${e.year}: ${cleanPlainText(e.text)}`)
          .join(' '),
      },
    });
  }

  if (birthdays.length > 0) {
    faqEntries.push({
      '@type': 'Question',
      name: `What famous people were born on ${dateLabel}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Notable figures born on ${dateLabel} include ${birthdays
          .map((b) => `${b.name}${b.year ? ` (${b.year})` : ''}`)
          .join(', ')}.`,
      },
    });
  }

  if (deaths.length > 0) {
    faqEntries.push({
      '@type': 'Question',
      name: `Who died on ${dateLabel} in history?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Historical figures remembered on ${dateLabel} include ${deaths
          .map((d) => `${d.name}${d.year ? ` (${d.year})` : ''}`)
          .join(', ')}.`,
      },
    });
  }

  if (firstEvent) {
    faqEntries.push({
      '@type': 'Question',
      name: `What historic first happened on ${dateLabel}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `In ${firstEvent.year}, ${cleanPlainText(firstEvent.text)}`,
      },
    });
  }

  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${origin}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: `${dateLabel} in History`,
      item: `${origin}${buildDayPath(month, day)}`,
    },
  ];

  if (archiveCategory) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: `${archiveCategory} Archive`,
      item: canonicalUrl,
    });
  }

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'On This Day Archive',
      url: `${origin}/`,
      email: 'contact@onthisdayarchive.com',
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'On This Day Archive',
      url: `${origin}/`,
      inLanguage: 'en',
      publisher: { '@id': `${origin}/#organization` },
      description:
        'Historical encyclopedia covering verified daily events, firsts, military history, film, music, sport, biographies, and records.',
    },
    {
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      keywords,
      inLanguage: 'en',
      ...(options?.lastmod ? { dateModified: options.lastmod } : {}),
      isPartOf: { '@id': `${origin}/#website` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: imageUrl,
        caption: imageAlt,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (events.length > 0) {
    graph.push({
      '@type': 'ItemList',
      name: `${dateLabel} Historical Events`,
      numberOfItems: events.length,
      itemListElement: events.map((ev, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${ev.year}: ${ev.title || cleanPlainText(ev.text).slice(0, 75)}`,
        description: cleanPlainText(ev.text),
      })),
    });
  }

  if (faqEntries.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqEntries,
    });
  }

  return {
    title,
    description,
    keywords,
    imageUrl,
    imageAlt,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
  };
}

export function buildArticleSeoPayload(
  article: ArticleContent,
  month: string,
  day: string,
  origin: string,
  canonicalUrl: string,
  imageUrl?: string,
  options?: { category?: string; lastmod?: string }
): SeoPayload {
  const title = clampLength(article.seoTitle || `${article.title} (${article.year}) | On This Day Archive`, 60);
  const description = clampLength(
    article.metaDescription || `Read what happened on ${month} ${day}, ${article.year}: ${article.title} on On This Day Archive.`,
    160
  );
  const dateLabel = `${month} ${day}`;
  const category = options?.category || 'History';
  const imageAlt = `${article.title} (${dateLabel}, ${article.year}) – On This Day Archive`;
  const keywords = buildKeywordsString([
    article.title,
    `${dateLabel} ${article.year}`,
    `${dateLabel} in history`,
    `on this day ${dateLabel}`,
    `${category} history`,
    ...BASE_KEYWORDS,
  ]);

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'On This Day Archive',
      url: `${origin}/`,
      email: 'contact@onthisdayarchive.com',
    },
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: article.title,
      description,
      keywords,
      articleSection: category,
      inLanguage: 'en',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      ...(options?.lastmod ? { dateModified: options.lastmod, datePublished: options.lastmod } : {}),
      ...(imageUrl
        ? {
            image: [
              {
                '@type': 'ImageObject',
                url: imageUrl,
                caption: imageAlt,
              },
            ],
          }
        : {}),
      author: {
        '@type': 'Organization',
        name: 'On This Day Archive Editorial Desk',
      },
      publisher: {
        '@id': `${origin}/#organization`,
        '@type': 'Organization',
        name: 'On This Day Archive',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: `${month} ${day} in History`, item: `${origin}${buildDayPath(month, day)}` },
        { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
      ],
    },
  ];

  if (article.faqs && article.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    title,
    description,
    keywords,
    imageUrl,
    imageAlt,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
  };
}
