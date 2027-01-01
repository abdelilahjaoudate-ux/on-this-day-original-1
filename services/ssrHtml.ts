import path from "path";
import { statSync } from "fs";
import { DayData, ArticleContent } from "../types";
import { ALL_MONTHS_DATA } from "../constants";
import { parseRoute, buildDayPath, buildArticlePath } from "./router";
import {
  buildDaySeoPayload,
  buildArticleSeoPayload,
  extractDayFeaturedImage,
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
  const monthKey = Object.keys(ALL_MONTHS_DATA).find(
    (m) => m.toLowerCase() === (month || "").toLowerCase()
  );
  const raw = monthKey ? ALL_MONTHS_DATA[monthKey]?.[day] || null : null;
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
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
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
      const bestImage = entry.ownImageUrl || imageUrl;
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
    }
  } else {
    initialMonth = parsed.month;
    initialDay = parsed.day;
    const dayData = getServerDayData(parsed.month, parsed.day);
    dayDataForPayload = dayData;
    const lastmod = getSingleDayLastmod(parsed.month, parsed.day);
    const seo = buildDaySeoPayload(dayData, parsed.month, parsed.day, origin, {
      isHome: parsed.type === "home",
      lastmod,
    });
    title = seo.title;
    description = seo.description;
    keywords = seo.keywords;
    if (seo.imageUrl) imageUrl = seo.imageUrl;
    if (seo.imageAlt) imageAlt = seo.imageAlt;
    jsonLdObj = seo.jsonLd;

    if (parsed.type === "home") {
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
      `<!--SSR_ROOT_START--><!--SSR_ROOT_END-->`
    )
    .replace(
      /<!--SSR_INITIAL_DATA_START-->[\s\S]*?<!--SSR_INITIAL_DATA_END-->|<!--SSR_INITIAL_DATA-->/i,
      `<!--SSR_INITIAL_DATA_START-->${initialDataScript}<!--SSR_INITIAL_DATA_END-->`
    );

  return { html: injectedHtml, statusCode };
}
