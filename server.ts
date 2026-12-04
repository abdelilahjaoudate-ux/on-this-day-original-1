import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { DayData, ArticleContent, SavedArticle } from "./types";
import { DECEMBER_DATA, DEFAULT_HISTORY_DATA } from "./constants";
import { parseRoute, buildDayPath, buildArchivePath, buildArticlePath } from "./services/router";
import { buildDaySeoPayload, buildArticleSeoPayload, extractDayFeaturedImage, cleanPlainText } from "./services/seo";
import { normalizeDayDataImages } from "./services/imageUtils";
import { ensureArticleWordCount, generateHighQualityFallbackArticle } from "./services/articleGenerator";
import { findArticleEntryBySlug } from "./services/articleLookup";
import {
  buildRobotsTxt,
  buildSitemapIndexXml,
  buildCoreSitemapXml,
  buildDaysSitemapXml,
  buildArticlesSitemapXml,
  SitemapMonthDataset,
} from "./services/sitemapBuilder";
import { buildRssXml, buildAtomXml } from "./services/feedBuilder";
import fs from "fs/promises";
import { existsSync, statSync } from "fs";

function getSingleDayLastmod(month: string, day: string): string {
  const fallback = new Date().toISOString().slice(0, 10);
  try {
    const stat = statSync(path.join(process.cwd(), "data", month, `${day}.ts`));
    return stat.mtime.toISOString().slice(0, 10);
  } catch {
    return fallback;
  }
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getServerDayData(month: string, day: string): DayData | null {
  let raw: DayData | null = null;
  if (month === "December" && DECEMBER_DATA[day]) raw = DECEMBER_DATA[day];
  return raw ? normalizeDayDataImages(raw) : null;
}

function getRequestOrigin(req: express.Request): string {
  if (process.env.PUBLIC_SITE_URL) return process.env.PUBLIC_SITE_URL.replace(/\/+$/, "");
  const proto = req.headers["x-forwarded-proto"]?.toString().split(",")[0] || req.protocol || "https";
  const rawHost = req.headers["x-forwarded-host"]?.toString().split(",")[0]?.trim() || req.get("host") || "";
  if (
    rawHost &&
    !/^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(rawHost) &&
    !/\.run\.app$/i.test(rawHost)
  ) {
    return `${proto}://${rawHost}`;
  }
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/+$/, "");
  return `${proto}://${rawHost || `localhost:${PORT}`}`;
}

function buildNoscriptHtml(dayData: DayData | null, title: string, description: string): string {
  const safeHeading = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const eventsHtml = (dayData?.events || [])
    .slice(0, 6)
    .map((e) => `<li><strong>${escapeHtmlAttr(e.year)}</strong>: ${escapeHtmlAttr(cleanPlainText(e.text))}</li>`)
    .join("");
  const birthsHtml = (dayData?.birthdays || [])
    .slice(0, 5)
    .map((b) => `<li>${escapeHtmlAttr(b.name)}${b.year ? ` (${escapeHtmlAttr(b.year)})` : ""}</li>`)
    .join("");

  const availableNavLinks = Object.keys(DECEMBER_DATA)
    .sort((a, b) => Number(a) - Number(b))
    .map((d) => `<a href="/december/${d}">December ${d}</a>`)
    .join(" | ");

  return `<noscript><main><h1>${safeHeading}</h1><p>${safeDesc}</p>${
    eventsHtml ? `<section><h2>Major Historical Events</h2><ul>${eventsHtml}</ul></section>` : ""
  }${
    birthsHtml ? `<section><h2>Famous Birthdays</h2><ul>${birthsHtml}</ul></section>` : ""
  }<nav><a href="/">Today in History</a> | ${availableNavLinks} | <a href="/about">About Us</a> | <a href="/contact">Contact Us</a> | <a href="/privacy-policy">Privacy Policy</a> | <a href="/terms-of-use">Terms of Use</a> | <a href="/disclaimer">Disclaimer</a></nav></main></noscript>`;
}

function buildArticleNoscriptHtml(
  article: ArticleContent,
  month: string,
  day: string
): string {
  const safeTitle = escapeHtmlAttr(article.title);
  const introParagraphs = (article.introduction || "")
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((p) => `<p>${escapeHtmlAttr(p)}</p>`)
    .join("");
  const sectionsHtml = (article.sections || [])
    .map(
      (s) =>
        `<section><h2>${escapeHtmlAttr(s.heading)}</h2>${(s.content || [])
          .map((p) => `<p>${escapeHtmlAttr(p)}</p>`)
          .join("")}</section>`
    )
    .join("");
  const conclusionHtml = article.conclusion
    ? `<p>${escapeHtmlAttr(article.conclusion)}</p>`
    : "";
  const faqsHtml = (article.faqs || []).length
    ? `<section><h2>Frequently Asked Questions</h2>${(article.faqs || [])
        .map(
          (f) =>
            `<div><h3>${escapeHtmlAttr(f.question)}</h3><p>${escapeHtmlAttr(f.answer)}</p></div>`
        )
        .join("")}</section>`
    : "";

  return `<noscript><main><article><h1>${safeTitle}</h1>${introParagraphs}${sectionsHtml}${conclusionHtml}${faqsHtml}</article><nav><a href="/">Today in History</a> | <a href="${buildDayPath(month, day)}">${escapeHtmlAttr(month)} ${escapeHtmlAttr(day)} in History</a> | <a href="/about">About Us</a> | <a href="/contact">Contact Us</a></nav></main></noscript>`;
}

function injectRouteMetadata(
  html: string,
  reqPath: string,
  origin: string
): { html: string; statusCode: number } {
  const parsed = parseRoute(reqPath);
  let statusCode = 200;
  let robotsDirective =
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  let ogType = "website";
  let title = "Today in History: Events & Birthdays | On This Day Archive";
  let description =
    "What happened today in history? Explore major historical events, famous birthdays, notable deaths, inventions, and milestones in film, music, and sports.";
  let keywords =
    "today in history, this day in history, on this day, on this day in history, on this day archive, what happened today, what happened today in history, historical events today, famous birthdays today, who died today";
  let canonicalPath = reqPath === "/" ? "/" : reqPath.replace(/\/+$/, "") || "/";
  let imageUrl =
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Rosa_Parks_being_fingerprinted_by_Deputy_Sheriff_D.H._Lackey_after_being_arrested_on_February_22%2C_1956%2C_during_the_Montgomery_bus_boycott.jpg/500px-Rosa_Parks_being_fingerprinted_by_Deputy_Sheriff_D.H._Lackey_after_being_arrested_on_February_22%2C_1956%2C_during_the_Montgomery_bus_boycott.jpg";
  let imageAlt = "Today in History: Events & Birthdays | On This Day Archive";
  let articleMetaTags = "";
  let dayDataForNoscript: DayData | null = null;
  let customNoscriptBlock: string | null = null;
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
    customNoscriptBlock = `<noscript><main><h1>Page Not Found</h1><p>${escapeHtmlAttr(description)}</p><nav><a href="/">Today in History</a> | <a href="/december/1">December 1</a> | <a href="/december/2">December 2</a> | <a href="/december/3">December 3</a> | <a href="/december/4">December 4</a> | <a href="/december/5">December 5</a></nav></main></noscript>`;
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
    dayDataForNoscript = dayData;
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
        ogArticleParts.push(`<meta property="article:section" content="${escapeHtmlAttr(seo.section)}" />`);
      }
      if (seo.publishedTime) {
        ogArticleParts.push(`<meta property="article:published_time" content="${escapeHtmlAttr(seo.publishedTime)}" />`);
      }
      if (seo.modifiedTime) {
        ogArticleParts.push(`<meta property="article:modified_time" content="${escapeHtmlAttr(seo.modifiedTime)}" />`);
      }
      if (seo.tags) {
        for (const tag of seo.tags.slice(0, 6)) {
          ogArticleParts.push(`<meta property="article:tag" content="${escapeHtmlAttr(tag)}" />`);
        }
      }
      articleMetaTags = ogArticleParts.join("\n    ");
      jsonLdObj = seo.jsonLd;
      customNoscriptBlock = buildArticleNoscriptHtml(entry.article, parsed.month, parsed.day);
    } else {
      statusCode = 404;
      robotsDirective = "noindex, follow";
      title = "Article Not Found (404) | On This Day Archive";
      description =
        "The requested historical article could not be found. Browse verified daily history events on On This Day Archive.";
      imageAlt = title;
      canonicalPath = reqPath;
      customNoscriptBlock = `<noscript><main><h1>Article Not Found</h1><p>${escapeHtmlAttr(description)}</p><nav><a href="/">Today in History</a> | <a href="${buildDayPath(parsed.month, parsed.day)}">${escapeHtmlAttr(parsed.month)} ${escapeHtmlAttr(parsed.day)}</a></nav></main></noscript>`;
    }
  } else {
    initialMonth = parsed.month;
    initialDay = parsed.day;
    const dayData = getServerDayData(parsed.month, parsed.day);
    dayDataForNoscript = dayData;
    const lastmod = getSingleDayLastmod(parsed.month, parsed.day);
    const seo = buildDaySeoPayload(dayData, parsed.month, parsed.day, origin, {
      isHome: parsed.type === "home",
      archiveCategory: parsed.type === "archive" ? parsed.category : undefined,
      lastmod,
    });
    title = seo.title;
    description = seo.description;
    keywords = seo.keywords;
    if (seo.imageUrl) imageUrl = seo.imageUrl;
    if (seo.imageAlt) imageAlt = seo.imageAlt;
    jsonLdObj = seo.jsonLd;

    if (parsed.type === "archive") {
      canonicalPath = buildArchivePath(parsed.month, parsed.day, parsed.category);
    } else if (parsed.type === "home") {
      canonicalPath = "/";
    } else {
      canonicalPath = buildDayPath(parsed.month, parsed.day);
    }
  }

  const canonicalUrl = `${origin}${canonicalPath}`;
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const safeKeywords = escapeHtmlAttr(keywords);
  const safeRobots = escapeHtmlAttr(robotsDirective);
  const safeOgType = escapeHtmlAttr(ogType);
  const safeUrl = escapeHtmlAttr(canonicalUrl);
  const safeImg = escapeHtmlAttr(imageUrl);
  const safeImgAlt = escapeHtmlAttr(imageAlt);
  const safeJsonLd = JSON.stringify(jsonLdObj).replace(/<\/script/gi, "<\\/script");
  const noscriptBlock =
    customNoscriptBlock || buildNoscriptHtml(dayDataForNoscript, title, description);

  const preloadTag =
    dayDataForNoscript && imageUrl && statusCode === 200
      ? `<link rel="preload" as="image" href="${safeImg}" fetchpriority="high" referrerpolicy="no-referrer" />`
      : "";

  const initialDataScript =
    dayDataForNoscript && parsed.type !== "legal" && parsed.type !== "not-found"
      ? `<script>window.__INITIAL_DAY_DATA__=${JSON.stringify({
          month: initialMonth,
          day: initialDay,
          data: dayDataForNoscript,
        })
          .replace(/</g, "\\u003c")
          .replace(/>/g, "\\u003e")
          .replace(/&/g, "\\u0026")
          .replace(/\u2028/g, "\\u2028")
          .replace(/\u2029/g, "\\u2029")};</script>`
      : "";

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
    .replace("<!--SSR_ARTICLE_META-->", articleMetaTags)
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${safeImg}" />`)
    .replace(/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image:alt" content="${safeImgAlt}" />`)
    .replace(
      /<script\s+id="dynamic-ld-json"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="dynamic-ld-json" type="application/ld+json">${safeJsonLd}</script>`
    )
    .replace("<!--SSR_PRELOAD_IMAGE-->", preloadTag)
    .replace(/<noscript>[\s\S]*?<\/noscript>|<!--SSR_NOSCRIPT_PLACEHOLDER-->/i, noscriptBlock)
    .replace("<!--SSR_INITIAL_DATA-->", initialDataScript);

  return { html: injectedHtml, statusCode };
}

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/googleaea12a3029a49fff.html", (req, res) => {
  res.type("text/html").send("google-site-verification: googleaea12a3029a49fff.html");
});

function getDayLastmodMap(month: string, map: Record<string, DayData>, fallback: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const day of Object.keys(map)) {
    try {
      const stat = statSync(path.join(process.cwd(), "data", month, `${day}.ts`));
      result[day] = stat.mtime.toISOString().slice(0, 10);
    } catch {
      result[day] = fallback;
    }
  }
  return result;
}

function getNormalizedSitemapDatasets(): { datasets: SitemapMonthDataset[]; latestLastmod: string } {
  const todayIso = new Date().toISOString().slice(0, 10);
  const normalizedDec: Record<string, DayData> = {};
  for (const [day, raw] of Object.entries(DECEMBER_DATA)) {
    normalizedDec[day] = normalizeDayDataImages(raw);
  }
  const decLastmods = getDayLastmodMap("December", normalizedDec, todayIso);
  const latestLastmod = Object.values(decLastmods).sort().pop() || todayIso;
  return {
    datasets: [{ month: "December", map: normalizedDec, lastmodByDay: decLastmods }],
    latestLastmod,
  };
}

app.get("/robots.txt", (req, res) => {
  const origin = getRequestOrigin(req);
  res.set("Content-Type", "text/plain; charset=utf-8").send(buildRobotsTxt(origin));
});

app.get("/rss.xml", (req, res) => {
  const origin = getRequestOrigin(req);
  const { datasets, latestLastmod } = getNormalizedSitemapDatasets();
  res
    .set("Content-Type", "application/rss+xml; charset=utf-8")
    .set("Cache-Control", "public, max-age=3600")
    .send(buildRssXml(origin, datasets, latestLastmod));
});

app.get("/atom.xml", (req, res) => {
  const origin = getRequestOrigin(req);
  const { datasets, latestLastmod } = getNormalizedSitemapDatasets();
  res
    .set("Content-Type", "application/atom+xml; charset=utf-8")
    .set("Cache-Control", "public, max-age=3600")
    .send(buildAtomXml(origin, datasets, latestLastmod));
});

app.get("/sitemap.xml", (req, res) => {
  const origin = getRequestOrigin(req);
  const { latestLastmod } = getNormalizedSitemapDatasets();
  res
    .set("Content-Type", "application/xml; charset=utf-8")
    .set("Cache-Control", "public, max-age=3600")
    .send(buildSitemapIndexXml(origin, latestLastmod));
});

app.get("/sitemap-core.xml", (req, res) => {
  const origin = getRequestOrigin(req);
  const { latestLastmod } = getNormalizedSitemapDatasets();
  res
    .set("Content-Type", "application/xml; charset=utf-8")
    .set("Cache-Control", "public, max-age=3600")
    .send(buildCoreSitemapXml(origin, latestLastmod));
});

app.get("/sitemap-days.xml", (req, res) => {
  const origin = getRequestOrigin(req);
  const { datasets, latestLastmod } = getNormalizedSitemapDatasets();
  res
    .set("Content-Type", "application/xml; charset=utf-8")
    .set("Cache-Control", "public, max-age=3600")
    .send(buildDaysSitemapXml(origin, datasets, latestLastmod));
});

app.get("/sitemap-articles.xml", (req, res) => {
  const origin = getRequestOrigin(req);
  const { datasets, latestLastmod } = getNormalizedSitemapDatasets();
  res
    .set("Content-Type", "application/xml; charset=utf-8")
    .set("Cache-Control", "public, max-age=3600")
    .send(buildArticlesSitemapXml(origin, datasets, latestLastmod));
});

const SAVED_ARTICLES_FILE = path.join(process.cwd(), "data", "saved_articles.json");

async function getSavedArticles(): Promise<SavedArticle[]> {
  try {
    if (!existsSync(SAVED_ARTICLES_FILE)) {
      await fs.mkdir(path.dirname(SAVED_ARTICLES_FILE), { recursive: true });
      await fs.writeFile(SAVED_ARTICLES_FILE, JSON.stringify([]));
      return [];
    }
    const data = await fs.readFile(SAVED_ARTICLES_FILE, "utf-8");
    return JSON.parse(data) as SavedArticle[];
  } catch (err) {
    console.error("Error reading saved articles file:", err);
    return [];
  }
}

async function saveSavedArticles(articles: SavedArticle[]): Promise<boolean> {
  try {
    await fs.mkdir(path.dirname(SAVED_ARTICLES_FILE), { recursive: true });
    await fs.writeFile(SAVED_ARTICLES_FILE, JSON.stringify(articles, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing saved articles file:", err);
    return false;
  }
}

app.get("/api/saved-articles", async (req, res) => {
  const articles = await getSavedArticles();
  res.json(articles);
});

app.post("/api/saved-articles", async (req, res) => {
  try {
    const article = req.body as SavedArticle;
    if (!article.title) {
      res.status(400).json({ error: "Article title is required" });
      return;
    }

    const articles = await getSavedArticles();
    const existingIndex = articles.findIndex(a => a.title === article.title && a.year === article.year);

    if (existingIndex !== -1) {
      articles[existingIndex] = {
        ...articles[existingIndex],
        ...article,
        savedAt: new Date().toISOString()
      };
    } else {
      const newArticle: SavedArticle = {
        ...article,
        id: article.id || Math.random().toString(36).substring(2, 9) + Date.now().toString(36),
        savedAt: new Date().toISOString()
      };
      articles.push(newArticle);
    }

    const success = await saveSavedArticles(articles);
    if (success) {
      res.json({ success: true, articles });
    } else {
      res.status(500).json({ error: "Failed to save article in database" });
    }
  } catch (err) {
    console.error("Error in POST /api/saved-articles:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.delete("/api/saved-articles", async (req, res) => {
  try {
    const { title, year } = req.query;
    if (!title) {
      res.status(400).json({ error: "Article title is required to delete" });
      return;
    }

    let articles = await getSavedArticles();
    const titleStr = title as string;
    const yearStr = year as string;

    articles = articles.filter(a => !(a.title === titleStr && (!yearStr || a.year === yearStr)));

    const success = await saveSavedArticles(articles);
    if (success) {
      res.json({ success: true, articles });
    } else {
      res.status(500).json({ error: "Failed to delete article" });
    }
  } catch (err) {
    console.error("Error in DELETE /api/saved-articles:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/history", (req, res) => {
  const { month, day } = req.query;
  if (!month || !day) {
    res.status(400).json({ error: "Missing month or day query parameter." });
    return;
  }

  const monthStr = month as string;
  const dayStr = day as string;

  if (monthStr === "December" && DECEMBER_DATA[dayStr]) {
    res.json(DECEMBER_DATA[dayStr]);
    return;
  }

  res.status(404).json({
    ...DEFAULT_HISTORY_DATA,
    date: `${monthStr} ${dayStr}`,
    headline: `${monthStr} ${dayStr} Historical Archive`,
  });
});

app.get("/api/more-events", (req, res) => {
  res.json([]);
});

app.post("/api/full-article", (req, res) => {
  try {
    const { eventText, year, month, day, existingArticle } = req.body;
    if (!eventText || !year || !month || !day) {
      res.status(400).json({ error: "Missing required post parameters in request body." });
      return;
    }

    if (existingArticle && existingArticle.sections && existingArticle.sections.length >= 2) {
      res.json(existingArticle as ArticleContent);
      return;
    }

    const fallback = generateHighQualityFallbackArticle({ text: eventText, year }, month, day);
    res.json(ensureArticleWordCount(fallback, { text: eventText, year }, month, day));
  } catch (err) {
    console.error("Error resolving local article:", err);
    res.status(500).json({ error: "Failed to resolve article." });
  }
});

// Setup dev vs production build paths and Vite middlewares
async function startServer() {

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    app.use(async (req, res, next) => {
      const isPageRequest =
        req.method === "GET" &&
        !req.path.startsWith("/api") &&
        !req.path.startsWith("/@") &&
        !req.path.includes(".") &&
        (req.headers.accept || "").includes("text/html");

      if (!isPageRequest) {
        next();
        return;
      }

      try {
        const rawTemplate = await fs.readFile(path.join(process.cwd(), "index.html"), "utf-8");
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const { html: withMeta, statusCode } = injectRouteMetadata(
          transformed,
          req.path,
          getRequestOrigin(req)
        );
        res.status(statusCode).set({ "Content-Type": "text/html; charset=utf-8" }).end(withMeta);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", async (req, res) => {
      try {
        const html = await fs.readFile(path.join(distPath, "index.html"), "utf-8");
        const { html: withMeta, statusCode } = injectRouteMetadata(
          html,
          req.path,
          getRequestOrigin(req)
        );
        res.status(statusCode).set({ "Content-Type": "text/html; charset=utf-8" }).send(withMeta);
      } catch {
        res.sendFile(path.join(distPath, "index.html"));
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
