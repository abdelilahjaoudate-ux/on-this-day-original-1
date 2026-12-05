import path from "path";
import { statSync } from "fs";
import { DayData, ArticleContent } from "../types";
import { DECEMBER_DATA } from "../constants";
import { parseRoute, buildDayPath, buildArchivePath, buildArticlePath } from "./router";
import {
  buildDaySeoPayload,
  buildArticleSeoPayload,
  extractDayFeaturedImage,
  cleanPlainText,
} from "./seo";
import { normalizeDayDataImages } from "./imageUtils";
import { findArticleEntryBySlug } from "./articleLookup";

export function getSingleDayLastmod(month: string, day: string): string {
  const fallback = new Date().toISOString().slice(0, 10);
  try {
    const stat = statSync(path.join(process.cwd(), "data", month, `${day}.ts`));
    return stat.mtime.toISOString().slice(0, 10);
  } catch {
    return fallback;
  }
}

export function escapeHtml(value: string): string {
  return (value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function getServerDayData(month: string, day: string): DayData | null {
  let raw: DayData | null = null;
  if (month === "December" && DECEMBER_DATA[day]) raw = DECEMBER_DATA[day];
  return raw ? normalizeDayDataImages(raw) : null;
}

function serializeInlineJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function buildNavLinksHtml(): string {
  const availableNavLinks = Object.keys(DECEMBER_DATA)
    .sort((a, b) => Number(a) - Number(b))
    .map((d) => `<a href="/december/${d}">December ${d} in History</a>`)
    .join(" | ");

  return `<nav aria-label="Historical Calendar Navigation"><a href="/">Today in History</a> | ${availableNavLinks} | <a href="/about">About Us</a> | <a href="/contact">Contact Us</a> | <a href="/privacy-policy">Privacy Policy</a> | <a href="/terms-of-use">Terms of Use</a> | <a href="/disclaimer">Disclaimer</a></nav>`;
}

function buildDaySemanticHtml(
  dayData: DayData | null,
  month: string,
  day: string,
  title: string,
  description: string,
  archiveCategory?: string
): string {
  const safeHeading = escapeHtml(
    dayData?.headline && dayData.date !== "Unknown"
      ? `${dayData.date} in History: ${dayData.headline}`
      : title
  );
  const safeDesc = escapeHtml(description);

  const renderEvents = (heading: string, list: DayData["events"] | undefined) => {
    if (!list || list.length === 0) return "";
    const items = list
      .map((ev) => {
        const slug = ev.article?.urlSlug;
        const link = slug
          ? ` <a href="${buildArticlePath(month, day, slug)}">Read full article</a>`
          : "";
        return `<li><strong>${escapeHtml(ev.year)}</strong>: ${escapeHtml(cleanPlainText(ev.text))}${link}</li>`;
      })
      .join("");
    return `<section><h2>${escapeHtml(heading)}</h2><ul>${items}</ul></section>`;
  };

  const renderPeople = (heading: string, list: DayData["birthdays"] | undefined) => {
    if (!list || list.length === 0) return "";
    const items = list
      .map((p) => {
        const slug = p.article?.urlSlug;
        const link = slug
          ? ` <a href="${buildArticlePath(month, day, slug)}">Biography</a>`
          : "";
        return `<li><strong>${escapeHtml(p.name)}</strong>${p.year ? ` (${escapeHtml(p.year)})` : ""}: ${escapeHtml(cleanPlainText(p.description))}${link}</li>`;
      })
      .join("");
    return `<section><h2>${escapeHtml(heading)}</h2><ul>${items}</ul></section>`;
  };

  if (archiveCategory && dayData) {
    const categoryMap: Record<string, DayData["events"] | undefined> = {
      General: dayData.moreEvents || dayData.events,
      "First Time Ever": dayData.moreFirstTimeEver || dayData.firstTimeEver,
      War: dayData.moreWar || dayData.war,
      "Film & TV": dayData.moreFilm || dayData.film,
      Crimes: dayData.moreCrimes || dayData.crimes,
      Music: dayData.moreMusic || dayData.music,
      Sport: dayData.moreSport || dayData.sport,
    };
    const list = categoryMap[archiveCategory] || dayData.events;
    return `<main class="max-w-[1400px] mx-auto px-4 py-8 text-gray-900 dark:text-gray-100"><header><h1>${escapeHtml(`${dayData.date} ${archiveCategory} History`)}</h1><p>${safeDesc}</p></header>${renderEvents(`${archiveCategory} Events on ${dayData.date}`, list)}${buildNavLinksHtml()}</main>`;
  }

  if (!dayData) {
    return `<main class="max-w-[1400px] mx-auto px-4 py-8 text-gray-900 dark:text-gray-100"><h1>${safeHeading}</h1><p>${safeDesc}</p>${buildNavLinksHtml()}</main>`;
  }

  return `<main class="max-w-[1400px] mx-auto px-4 py-8 text-gray-900 dark:text-gray-100"><header><h1>${safeHeading}</h1><p>${safeDesc}</p></header>${renderEvents("Major Historical Events", dayData.events)}${renderEvents("First Time Ever", dayData.firstTimeEver)}${renderEvents("Military & War History", dayData.war)}${renderEvents("Film & Television", dayData.film)}${renderEvents("Crimes & Trials", dayData.crimes)}${renderEvents("Music History", dayData.music)}${renderEvents("Sports History", dayData.sport)}${renderPeople("Famous Birthdays", dayData.birthdays)}${renderPeople("Celebrity Birthdays", dayData.celebrities)}${renderPeople("Famous Deaths", dayData.deaths)}${buildNavLinksHtml()}</main>`;
}

function buildArticleSemanticHtml(
  article: ArticleContent,
  month: string,
  day: string
): string {
  const safeTitle = escapeHtml(article.title);
  const introParagraphs = (article.introduction || "")
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
  const sectionsHtml = (article.sections || [])
    .map(
      (s) =>
        `<section><h2>${escapeHtml(s.heading)}</h2>${(s.content || [])
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join("")}</section>`
    )
    .join("");
  const conclusionHtml = article.conclusion
    ? `<p>${escapeHtml(article.conclusion)}</p>`
    : "";
  const faqsHtml = (article.faqs || []).length
    ? `<section><h2>Frequently Asked Questions</h2>${(article.faqs || [])
        .map(
          (f) =>
            `<div><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></div>`
        )
        .join("")}</section>`
    : "";

  return `<main class="max-w-[950px] mx-auto px-4 py-8 text-gray-900 dark:text-gray-100"><article><h1>${safeTitle}</h1>${introParagraphs}${sectionsHtml}${conclusionHtml}${faqsHtml}</article><nav aria-label="Breadcrumb"><a href="/">Today in History</a> | <a href="${buildDayPath(month, day)}">${escapeHtml(month)} ${escapeHtml(day)} in History</a> | <a href="/about">About Us</a> | <a href="/contact">Contact Us</a></nav></main>`;
}

function buildLegalSemanticHtml(page: string, title: string, description: string): string {
  return `<main class="max-w-[950px] mx-auto px-4 py-8 text-gray-900 dark:text-gray-100"><article><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p><p>On This Day Archive documents verified historical events, birthdays, deaths, world firsts, and cultural milestones for educational reference.</p></article>${buildNavLinksHtml()}</main>`;
}

export interface InjectRouteMetadataOptions {
  /**
   * When true (used for static prerendered pages on CDN/Cloudflare Pages),
   * skips embedding the 460KB day JSON inside every article HTML file and
   * instead embeds only the lightweight single article payload + pre-rendered root HTML.
   */
  compactArticlePayload?: boolean;
}

export function injectRouteMetadata(
  html: string,
  reqPath: string,
  origin: string,
  options?: InjectRouteMetadataOptions
): { html: string; statusCode: number } {
  const parsed = parseRoute(reqPath);
  let statusCode = 200;
  let robotsDirective =
    "index, follow, max-image-preview:none, max-snippet:-1, max-video-preview:-1";
  let ogType = "website";
  let title = "Today in History: On This Day Events, Birthdays & Deaths";
  let description =
    "What happened today in history? Explore on this day: famous events, celebrity birthdays, notable deaths, world firsts, war, music, film & sports.";
  let keywords =
    "today in history, this day in history, on this day, on this day in history, on this day archive, what happened today, what happened today in history, historical events today, famous birthdays today, who died today";
  let canonicalPath = reqPath === "/" ? "/" : reqPath.replace(/\/+$/, "") || "/";
  let imageUrl = `${origin}/logo-512x512.png`;
  let imageAlt = "On This Day Archive Logo";
  let articleMetaTags = "";
  let dayDataForPayload: DayData | null = null;
  let articleForPayload: { month: string; day: string; slug: string; article: ArticleContent } | null = null;
  let initialMonth = "December";
  let initialDay = "1";
  let semanticBodyHtml = "";
  let jsonLdObj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "On This Day Archive",
    alternateName: ["On This Day", "Today in History"],
    url: `${origin}/`,
    description,
  };

  if (parsed.type === "not-found") {
    statusCode = 404;
    robotsDirective = "noindex, follow";
    title = "Page Not Found (404) | On This Day Archive";
    description =
      "The requested page could not be found. Explore verified daily historical timelines, biographies, and cultural milestones on On This Day Archive.";
    imageAlt = title;
    canonicalPath = parsed.path;
    semanticBodyHtml = `<main class="max-w-[900px] mx-auto px-4 py-14 text-gray-900 dark:text-gray-100"><h1>Page Not Found</h1><p>${escapeHtml(description)}</p>${buildNavLinksHtml()}</main>`;
    jsonLdObj = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url: `${origin}${canonicalPath}`,
    };
  } else if (parsed.type === "legal") {
    const legalMeta: Record<string, { title: string; desc: string; keywords: string }> = {
      about: {
        title: "About Us | On This Day Archive",
        desc: "Learn about On This Day Archive, our editorial standards, historical fact-checking process, and daily timeline project.",
        keywords: "about on this day archive, editorial standards, historical fact checking, history encyclopedia",
      },
      contact: {
        title: "Contact Us | On This Day Archive",
        desc: "Contact the On This Day Archive editorial team with historical date corrections, archival sources, or general inquiries.",
        keywords: "contact on this day archive, historical corrections, editorial team, history inquiry",
      },
      "privacy-policy": {
        title: "Privacy Policy | On This Day Archive",
        desc: "Read the Privacy Policy for On This Day Archive covering cookies, analytics, and third-party Google AdSense advertising.",
        keywords: "on this day archive privacy policy, cookies, data privacy, advertising disclosure",
      },
      "terms-of-use": {
        title: "Terms of Use | On This Day Archive",
        desc: "Review the Terms of Use, intellectual property notices, and educational reference guidelines for On This Day Archive.",
        keywords: "on this day archive terms of use, educational guidelines, copyright terms",
      },
      disclaimer: {
        title: "Disclaimer & Image Credits | On This Day Archive",
        desc: "Read our historical content disclaimer, Wikimedia Commons image licensing disclosures, and copyright attribution process on On This Day Archive.",
        keywords: "on this day archive disclaimer, wikimedia commons image credits, historical sources",
      },
    };
    const meta = legalMeta[parsed.page];
    if (meta) {
      title = meta.title;
      description = meta.desc;
      keywords = meta.keywords;
    }
    imageAlt = title;
    canonicalPath = `/${parsed.page}`;
    semanticBodyHtml = buildLegalSemanticHtml(parsed.page, title, description);
    jsonLdObj = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url: `${origin}${canonicalPath}`,
    };
  } else if (parsed.type === "article") {
    initialMonth = parsed.month;
    initialDay = parsed.day;
    const dayData = getServerDayData(parsed.month, parsed.day);
    const entry = findArticleEntryBySlug(dayData, parsed.slug);

    if (entry) {
      ogType = "article";
      canonicalPath = buildArticlePath(parsed.month, parsed.day, entry.slug);
      const canonicalUrl = `${origin}${canonicalPath}`;
      const bestImage = entry.imageUrl || extractDayFeaturedImage(dayData) || imageUrl;
      imageUrl = bestImage;
      const lastmod = getSingleDayLastmod(parsed.month, parsed.day);
      const seo = buildArticleSeoPayload(
        entry.article,
        parsed.month,
        parsed.day,
        origin,
        canonicalUrl,
        bestImage,
        { category: entry.category, lastmod }
      );
      title = seo.title;
      description = seo.description;
      keywords = seo.keywords;
      if (seo.imageAlt) imageAlt = seo.imageAlt;
      const ogArticleParts: string[] = [];
      if (seo.section) {
        ogArticleParts.push(`<meta property="article:section" content="${escapeHtml(seo.section)}" />`);
      }
      if (seo.publishedTime) {
        ogArticleParts.push(`<meta property="article:published_time" content="${escapeHtml(seo.publishedTime)}" />`);
      }
      if (seo.modifiedTime) {
        ogArticleParts.push(`<meta property="article:modified_time" content="${escapeHtml(seo.modifiedTime)}" />`);
      }
      if (seo.tags) {
        for (const tag of seo.tags.slice(0, 6)) {
          ogArticleParts.push(`<meta property="article:tag" content="${escapeHtml(tag)}" />`);
        }
      }
      articleMetaTags = ogArticleParts.join("\n    ");
      jsonLdObj = seo.jsonLd;
      semanticBodyHtml = buildArticleSemanticHtml(entry.article, parsed.month, parsed.day);
      if (options?.compactArticlePayload) {
        articleForPayload = {
          month: parsed.month,
          day: parsed.day,
          slug: entry.slug,
          article: entry.article,
        };
      } else {
        dayDataForPayload = dayData;
      }
    } else {
      statusCode = 404;
      robotsDirective = "noindex, follow";
      title = "Article Not Found (404) | On This Day Archive";
      description =
        "The requested historical article could not be found. Browse verified daily history events on On This Day Archive.";
      imageAlt = title;
      canonicalPath = reqPath;
      semanticBodyHtml = `<main class="max-w-[900px] mx-auto px-4 py-14 text-gray-900 dark:text-gray-100"><h1>Article Not Found</h1><p>${escapeHtml(description)}</p><nav><a href="/">Today in History</a> | <a href="${buildDayPath(parsed.month, parsed.day)}">${escapeHtml(parsed.month)} ${escapeHtml(parsed.day)}</a></nav></main>`;
    }
  } else {
    initialMonth = parsed.month;
    initialDay = parsed.day;
    const dayData = getServerDayData(parsed.month, parsed.day);
    dayDataForPayload = dayData;
    const lastmod = getSingleDayLastmod(parsed.month, parsed.day);
    const archiveCategory = parsed.type === "archive" ? parsed.category : undefined;
    const seo = buildDaySeoPayload(dayData, parsed.month, parsed.day, origin, {
      isHome: parsed.type === "home",
      archiveCategory,
      lastmod,
    });
    title = seo.title;
    description = seo.description;
    keywords = seo.keywords;
    if (seo.imageUrl) imageUrl = seo.imageUrl;
    if (seo.imageAlt) imageAlt = seo.imageAlt;
    jsonLdObj = seo.jsonLd;
    semanticBodyHtml = buildDaySemanticHtml(
      dayData,
      parsed.month,
      parsed.day,
      title,
      description,
      archiveCategory
    );

    if (parsed.type === "archive") {
      canonicalPath = buildArchivePath(parsed.month, parsed.day, parsed.category);
    } else if (parsed.type === "home") {
      canonicalPath = "/";
    } else {
      canonicalPath = buildDayPath(parsed.month, parsed.day);
    }
  }

  const canonicalUrl = `${origin}${canonicalPath}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeKeywords = escapeHtml(keywords);
  const safeRobots = escapeHtml(robotsDirective);
  const safeOgType = escapeHtml(ogType);
  const safeUrl = escapeHtml(canonicalUrl);
  const safeImg = escapeHtml(imageUrl);
  const safeImgAlt = escapeHtml(imageAlt);
  const safeJsonLd = JSON.stringify(jsonLdObj).replace(/<\/script/gi, "<\\/script");
  const noscriptBlock = `<noscript>${semanticBodyHtml}</noscript>`;

  const preloadTag =
    (dayDataForPayload || articleForPayload) && imageUrl && statusCode === 200
      ? `<link rel="preload" as="image" href="${safeImg}" fetchpriority="high" referrerpolicy="no-referrer" />`
      : "";

  let initialDataScript = "";
  if (articleForPayload) {
    initialDataScript = `<script>window.__INITIAL_ARTICLE__=${serializeInlineJson(articleForPayload)};</script>`;
  } else if (dayDataForPayload && parsed.type !== "legal" && parsed.type !== "not-found") {
    initialDataScript = `<script>window.__INITIAL_DAY_DATA__=${serializeInlineJson({
      month: initialMonth,
      day: initialDay,
      data: dayDataForPayload,
    })};</script>`;
  }

  const injectedHtml = html
    .replace(/<title>.*?<\/title>/is, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i, `<meta name="keywords" content="${safeKeywords}" />`)
    .replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, `<meta name="robots" content="${safeRobots}" />`)
    .replace(/<!--SSR_CANONICAL-->|<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${safeUrl}" />`)
    .replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${safeOgType}" />`)
    .replace(/<!--SSR_OG_URL-->|<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${safeUrl}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${safeImg}" />`)
    .replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:alt" content="${safeImgAlt}" />`)
    .replace(
      /<!--SSR_ARTICLE_META_START-->[\s\S]*?<!--SSR_ARTICLE_META_END-->|<!--SSR_ARTICLE_META-->/i,
      `<!--SSR_ARTICLE_META_START-->${articleMetaTags}<!--SSR_ARTICLE_META_END-->`
    )
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${safeImg}" />`)
    .replace(/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image:alt" content="${safeImgAlt}" />`)
    .replace(
      /<script\s+id="dynamic-ld-json"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="dynamic-ld-json" type="application/ld+json">${safeJsonLd}</script>`
    )
    .replace(
      /<!--SSR_PRELOAD_START-->[\s\S]*?<!--SSR_PRELOAD_END-->|<!--SSR_PRELOAD_IMAGE-->/i,
      `<!--SSR_PRELOAD_START-->${preloadTag}<!--SSR_PRELOAD_END-->`
    )
    .replace(
      /<!--SSR_ROOT_START-->[\s\S]*?<!--SSR_ROOT_END-->/i,
      `<!--SSR_ROOT_START-->${semanticBodyHtml}<!--SSR_ROOT_END-->`
    )
    .replace(/<noscript>[\s\S]*?<\/noscript>|<!--SSR_NOSCRIPT_PLACEHOLDER-->/i, noscriptBlock)
    .replace(
      /<!--SSR_INITIAL_DATA_START-->[\s\S]*?<!--SSR_INITIAL_DATA_END-->|<!--SSR_INITIAL_DATA-->/i,
      `<!--SSR_INITIAL_DATA_START-->${initialDataScript}<!--SSR_INITIAL_DATA_END-->`
    );

  return { html: injectedHtml, statusCode };
}
