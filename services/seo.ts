import { DayData, ArticleContent } from '../types';
import { buildDayPath, buildArchivePath, buildArticlePath } from './router';
import { normalizeFeaturedEventUrl } from './imageUtils';

export interface SeoPayload {
  title: string;
  description: string;
  keywords: string;
  imageUrl?: string;
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  jsonLd: Record<string, unknown>;
}

const DEFAULT_FALLBACK_IMAGE =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Rosa_Parks_being_fingerprinted_by_Deputy_Sheriff_D.H._Lackey_after_being_arrested_on_February_22%2C_1956%2C_during_the_Montgomery_bus_boycott.jpg/500px-Rosa_Parks_being_fingerprinted_by_Deputy_Sheriff_D.H._Lackey_after_being_arrested_on_February_22%2C_1956%2C_during_the_Montgomery_bus_boycott.jpg';

const SITE_LOGO_PATH = '/assets/aistudio/______________________________________067ed13f.png';

const MONTH_INDEX_MAP: Record<string, string> = {
  january: '01',
  february: '02',
  march: '03',
  april: '04',
  may: '05',
  june: '06',
  july: '07',
  august: '08',
  september: '09',
  october: '10',
  november: '11',
  december: '12',
};

const BASE_KEYWORDS = [
  'today in history',
  'this day in history',
  'on this day',
  'on this day in history',
  'on this day archive',
  'what happened today',
  'what happened today in history',
  'what happened on this day',
  'historical events today',
  'today in world history',
  'famous birthdays today',
  'who was born today',
  'famous deaths today',
  'who died today',
  'notable deaths today',
];

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  General: [
    'today in world history',
    'what happened today in history',
    'historical events today',
  ],
  'First Time Ever': [
    'world firsts on this day',
    'historic firsts today',
    'inventions on this day',
    'today in science history',
  ],
  War: [
    'military history on this day',
    'historic battles today',
    'today in military history',
  ],
  'Film & TV': [
    'on this day in film',
    'today in movie history',
    'movies released today in history',
  ],
  Music: [
    'on this day in music',
    'today in music history',
    'albums released on this day',
  ],
  Sport: [
    'on this day in sports history',
    'today in sports history',
    'historic sports moments today',
  ],
  Crimes: [
    'on this day in true crime',
    'famous crimes on this day',
    'notable legal cases in history',
  ],
};

function formatHistoricalIsoDate(yearStr: string | undefined, month: string, day: string): string | undefined {
  const cleanedYear = (yearStr || '').trim();
  if (!/^\d{3,4}$/.test(cleanedYear)) return undefined;
  const yearNum = Number.parseInt(cleanedYear, 10);
  if (!Number.isFinite(yearNum) || yearNum < 100) return undefined;
  const monthNum = MONTH_INDEX_MAP[month.trim().toLowerCase()];
  const dayNum = Number.parseInt(day, 10);
  if (!monthNum || !Number.isFinite(dayNum) || dayNum < 1 || dayNum > 31) return undefined;
  const paddedYear = String(yearNum).padStart(4, '0');
  const paddedDay = String(dayNum).padStart(2, '0');
  return `${paddedYear}-${monthNum}-${paddedDay}`;
}

function countArticleWords(article: ArticleContent): number {
  const parts: string[] = [article.introduction || '', article.conclusion || ''];
  if (article.sections) {
    for (const sec of article.sections) {
      parts.push(sec.heading || '', ...(sec.content || []));
    }
  }
  if (article.paragraphs) {
    parts.push(...article.paragraphs);
  }
  const combined = parts.join(' ').trim();
  return combined ? combined.split(/\s+/).length : 0;
}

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
    const candidate = `${dateLabel} ${archiveCategory} History | On This Day Archive`;
    title = candidate.length <= 64 ? candidate : `${dateLabel} ${archiveCategory} | On This Day Archive`;
  } else if (isHome) {
    title = 'Today in History: Events & Birthdays | On This Day Archive';
  } else {
    const candidate = `${dateLabel} in History – Events & Facts | On This Day Archive`;
    title = candidate.length <= 64 ? candidate : `${dateLabel} in History | On This Day Archive`;
  }

  let description: string;
  if (archiveCategory) {
    description = clampLength(
      `What happened on ${dateLabel} in ${archiveCategory.toLowerCase()} history? Browse verified dates, milestones, and timelines on On This Day Archive.`,
      160
    );
  } else if (isHome) {
    description =
      'What happened today in history? Explore major historical events, famous birthdays, notable deaths, inventions, and milestones in film, music, and sports.';
  } else if (dayData && dayData.events && dayData.events.length > 0) {
    const lead = dayData.events[0];
    const leadShort = lead.title
      ? `${lead.year} ${lead.title}`
      : `${lead.year} ${cleanPlainText(lead.text).slice(0, 44)}`;
    const fullCandidate = `What happened on ${dateLabel} in history? ${leadShort}, famous birthdays, who died today, inventions & facts on On This Day Archive.`;
    if (fullCandidate.length <= 160) {
      description = fullCandidate;
    } else {
      description = clampLength(
        `Explore ${dateLabel} in history: ${lead.year} ${cleanPlainText(lead.title || lead.text).slice(0, 40)}, famous birthdays, deaths, firsts & facts on On This Day Archive.`,
        160
      );
    }
  } else {
    description = clampLength(
      `What happened on ${dateLabel} in history? Discover verified historical events, famous birthdays, deaths, inventions & facts on On This Day Archive.`,
      160
    );
  }

  const leadTitle = dayData?.events?.[0]?.featuredImage?.title || dayData?.events?.[0]?.title;
  const imageAlt = archiveCategory
    ? `${dateLabel} ${archiveCategory} History | On This Day Archive`
    : isHome
      ? 'Today in History: Events & Birthdays | On This Day Archive'
      : leadTitle
        ? `${leadTitle} – ${dateLabel} in History | On This Day Archive`
        : `${dateLabel} Historical Events and Birthdays | On This Day Archive`;

  const categoryExtra = archiveCategory ? CATEGORY_KEYWORDS[archiveCategory] || [] : [];

  const keywordList = archiveCategory
    ? [
        `${dateLabel} ${archiveCategory} history`,
        `on this day in ${archiveCategory.toLowerCase()} ${dateLabel}`,
        `${dateLabel} in history`,
        ...categoryExtra,
        ...BASE_KEYWORDS.slice(0, 8),
      ]
    : isHome
      ? [
          ...BASE_KEYWORDS,
          'on this day in music',
          'on this day in film',
          'on this day in sports history',
          'inventions on this day',
          'world firsts on this day',
        ]
      : [
          `on this day ${dateLabel}`,
          `${dateLabel} in history`,
          `what happened on ${dateLabel}`,
          `${dateLabel} historical events`,
          `celebrity birthdays today`,
          `celebrities born on this day`,
          `who died today in history`,
          `celebrity deaths on this day`,
          'famous quotes on this day',
          'royal weddings on this day',
          'world records broken on this day',
          ...(leadTitle ? [leadTitle] : []),
          ...BASE_KEYWORDS,
        ];

  const keywords = buildKeywordsString(keywordList);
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
      name: `${archiveCategory} History`,
      item: canonicalUrl,
    });
  }

  const aboutEntities: Array<Record<string, unknown>> = [
    ...events.slice(0, 4).map((ev) => {
      const isoStart = formatHistoricalIsoDate(ev.year, month, day);
      const evSlug = ev.article?.urlSlug;
      return {
        '@type': 'Event',
        name: ev.title ? `${ev.year}: ${ev.title}` : `${ev.year}: ${cleanPlainText(ev.text).slice(0, 80)}`,
        ...(isoStart ? { startDate: isoStart } : {}),
        description: cleanPlainText(ev.text),
        ...(evSlug ? { url: `${origin}${buildArticlePath(month, day, evSlug)}` } : {}),
      };
    }),
    ...birthdays.slice(0, 3).map((person) => {
      const isoBirth = formatHistoricalIsoDate(person.year, month, day);
      return {
        '@type': 'Person',
        name: person.name,
        ...(isoBirth ? { birthDate: isoBirth } : {}),
        ...(person.description ? { description: cleanPlainText(person.description) } : {}),
      };
    }),
    ...deaths.slice(0, 3).map((person) => {
      const isoDeath = formatHistoricalIsoDate(person.year, month, day);
      return {
        '@type': 'Person',
        name: person.name,
        ...(isoDeath ? { deathDate: isoDeath } : {}),
        ...(person.description ? { description: cleanPlainText(person.description) } : {}),
      };
    }),
  ];

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'On This Day Archive',
      alternateName: 'On This Day',
      url: `${origin}/`,
      email: 'contact@onthisdayarchive.com',
      logo: {
        '@type': 'ImageObject',
        url: `${origin}${SITE_LOGO_PATH}`,
        width: 512,
        height: 512,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'On This Day Archive',
      alternateName: ['On This Day', 'Today in History', 'This Day in History', 'What Happened Today'],
      url: `${origin}/`,
      inLanguage: 'en',
      publisher: { '@id': `${origin}/#organization` },
      description:
        'Historical encyclopedia covering today in history, verified daily events, firsts, military history, film, music, sport, biographies, and records.',
    },
    {
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      headline: title,
      description,
      keywords,
      inLanguage: 'en',
      ...(options?.lastmod ? { datePublished: options.lastmod, dateModified: options.lastmod } : {}),
      isPartOf: { '@id': `${origin}/#website` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'header'],
      },
      ...(aboutEntities.length > 0 ? { about: aboutEntities } : {}),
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
      itemListElement: events.map((ev, index) => {
        const slug = ev.article?.urlSlug;
        return {
          '@type': 'ListItem',
          position: index + 1,
          name: `${ev.year}: ${ev.title || cleanPlainText(ev.text).slice(0, 75)}`,
          description: cleanPlainText(ev.text),
          ...(slug ? { url: `${origin}${buildArticlePath(month, day, slug)}` } : {}),
        };
      }),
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
    ...(options?.lastmod ? { modifiedTime: options.lastmod } : {}),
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
  const title = clampLength(article.seoTitle || `${article.title} (${article.year}) | On This Day Archive`, 65);
  const description = clampLength(
    article.metaDescription || `What happened on ${month} ${day}, ${article.year}? Read the full story of ${article.title} on On This Day Archive.`,
    160
  );
  const dateLabel = `${month} ${day}`;
  const category = options?.category || 'History';
  const imageAlt = `${article.title} (${dateLabel}, ${article.year}) – On This Day Archive`;
  const tagList = [
    article.title,
    `${dateLabel} ${article.year}`,
    `${dateLabel} in history`,
    `on this day ${dateLabel}`,
    `what happened on ${dateLabel} ${article.year}`,
    `${category} history`,
    `${article.title} history`,
  ];
  const keywords = buildKeywordsString([...tagList, ...BASE_KEYWORDS]);
  const wordCount = countArticleWords(article);
  const isoEventDate = formatHistoricalIsoDate(article.year, month, day);

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'On This Day Archive',
      alternateName: 'On This Day',
      url: `${origin}/`,
      email: 'contact@onthisdayarchive.com',
      logo: {
        '@type': 'ImageObject',
        url: `${origin}${SITE_LOGO_PATH}`,
        width: 512,
        height: 512,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'On This Day Archive',
      alternateName: ['On This Day', 'Today in History'],
      url: `${origin}/`,
      inLanguage: 'en',
      publisher: { '@id': `${origin}/#organization` },
    },
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: article.title,
      description,
      keywords,
      articleSection: category,
      inLanguage: 'en',
      ...(wordCount > 0 ? { wordCount } : {}),
      isPartOf: { '@id': `${origin}/#website` },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['article h1', 'article p'],
      },
      about: {
        '@type': 'Event',
        name: article.title,
        ...(isoEventDate ? { startDate: isoEventDate } : {}),
        description,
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
        logo: {
          '@type': 'ImageObject',
          url: `${origin}${SITE_LOGO_PATH}`,
          width: 512,
          height: 512,
        },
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
    publishedTime: options?.lastmod,
    modifiedTime: options?.lastmod,
    section: category,
    tags: tagList,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
  };
}

