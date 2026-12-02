import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { DayData, ArticleContent, SavedArticle } from "./types";
import { JANUARY_DATA, FEBRUARY_DATA, AUGUST_DATA, SEPTEMBER_DATA, OCTOBER_DATA, DECEMBER_DATA, DEFAULT_HISTORY_DATA } from "./constants";
import { parseRoute, buildDayPath, buildArchivePath } from "./services/router";
import { buildDaySeoPayload, cleanPlainText } from "./services/seo";
import { normalizeDayDataImages } from "./services/imageUtils";
import { ensureArticleWordCount, generateHighQualityFallbackArticle } from "./services/articleGenerator";
import fs from "fs/promises";
import { existsSync } from "fs";
import { initializeJanuary16OfflineDb, getJanuary16OfflineArticle } from "./services/january16OfflineDb";
import { initializeJanuary13OfflineDb, getJanuary13OfflineArticle } from "./services/january13OfflineDb";
import { initializeAugust26OfflineDb, getAugust26OfflineArticle } from "./services/august26OfflineDb";

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getServerDayData(month: string, day: string): DayData | null {
  let raw: DayData | null = null;
  if (month === "January" && JANUARY_DATA[day]) raw = JANUARY_DATA[day];
  else if (month === "February" && FEBRUARY_DATA[day]) raw = FEBRUARY_DATA[day];
  else if (month === "August" && AUGUST_DATA[day]) raw = AUGUST_DATA[day];
  else if (month === "September" && SEPTEMBER_DATA[day]) raw = SEPTEMBER_DATA[day];
  else if (month === "October" && OCTOBER_DATA[day]) raw = OCTOBER_DATA[day];
  else if (month === "December" && DECEMBER_DATA[day]) raw = DECEMBER_DATA[day];
  return raw ? normalizeDayDataImages(raw) : null;
}

function getRequestOrigin(req: express.Request): string {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/+$/, "");
  const proto = req.headers["x-forwarded-proto"]?.toString().split(",")[0] || req.protocol || "https";
  const host = req.get("host") || `localhost:${PORT}`;
  return `${proto}://${host}`;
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

  return `<noscript><main><h1>${safeHeading}</h1><p>${safeDesc}</p>${
    eventsHtml ? `<section><h2>Major Historical Events</h2><ul>${eventsHtml}</ul></section>` : ""
  }${
    birthsHtml ? `<section><h2>Famous Birthdays</h2><ul>${birthsHtml}</ul></section>` : ""
  }<nav><a href="/">Today in History</a> | <a href="/december/1">December 1</a> | <a href="/december/2">December 2</a> | <a href="/december/3">December 3</a> | <a href="/december/4">December 4</a> | <a href="/december/5">December 5</a> | <a href="/about">About Us</a> | <a href="/contact">Contact Us</a> | <a href="/privacy-policy">Privacy Policy</a></nav></main></noscript>`;
}

function injectRouteMetadata(html: string, reqPath: string, origin: string): string {
  const parsed = parseRoute(reqPath);
  let title = "On This Day World – Today in History, Events & Birthdays";
  let description =
    "Discover what happened today or any day in history on On This Day World. Explore verified events, film, music, sport, inventions, birthdays, deaths & facts.";
  let canonicalPath = reqPath === "/" ? "/" : reqPath.replace(/\/+$/, "") || "/";
  let imageUrl =
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Rosa_Parks_being_fingerprinted_by_Deputy_Sheriff_D.H._Lackey_after_being_arrested_on_February_22%2C_1956%2C_during_the_Montgomery_bus_boycott.jpg/500px-Rosa_Parks_being_fingerprinted_by_Deputy_Sheriff_D.H._Lackey_after_being_arrested_on_February_22%2C_1956%2C_during_the_Montgomery_bus_boycott.jpg";
  let dayDataForNoscript: DayData | null = null;
  let initialMonth = "December";
  let initialDay = "1";
  let jsonLdObj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "On This Day World",
    url: `${origin}/`,
    description,
  };

  if (parsed.type === "legal") {
    const legalMeta: Record<string, { title: string; desc: string }> = {
      about: {
        title: "About Us | On This Day World",
        desc: "Learn about On This Day World, our editorial standards, historical fact-checking process, and daily archive project.",
      },
      contact: {
        title: "Contact Us | On This Day World",
        desc: "Contact the On This Day World editorial team with historical date corrections, archival sources, or general inquiries.",
      },
      "privacy-policy": {
        title: "Privacy Policy | On This Day World",
        desc: "Read the Privacy Policy for On This Day World covering cookies, analytics, and third-party Google AdSense advertising.",
      },
      "terms-of-use": {
        title: "Terms of Use | On This Day World",
        desc: "Review the Terms of Use, intellectual property notices, and educational reference guidelines for On This Day World.",
      },
      disclaimer: {
        title: "Disclaimer & Image Credits | On This Day World",
        desc: "Read our historical content disclaimer, Wikimedia Commons image licensing disclosures, and copyright attribution process.",
      },
    };
    const meta = legalMeta[parsed.page];
    if (meta) {
      title = meta.title;
      description = meta.desc;
    }
    canonicalPath = `/${parsed.page}`;
    jsonLdObj = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url: `${origin}${canonicalPath}`,
    };
  } else {
    initialMonth = parsed.month;
    initialDay = parsed.day;
    const dayData = getServerDayData(parsed.month, parsed.day);
    dayDataForNoscript = dayData;
    const seo = buildDaySeoPayload(dayData, parsed.month, parsed.day, origin, {
      isHome: parsed.type === "home",
      archiveCategory: parsed.type === "archive" ? parsed.category : undefined,
    });
    title = seo.title;
    description = seo.description;
    if (seo.imageUrl) imageUrl = seo.imageUrl;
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
  const safeUrl = escapeHtmlAttr(canonicalUrl);
  const safeImg = escapeHtmlAttr(imageUrl);
  const safeJsonLd = JSON.stringify(jsonLdObj).replace(/<\/script/gi, "<\\/script");
  const noscriptBlock = buildNoscriptHtml(dayDataForNoscript, title, description);

  const preloadTag =
    dayDataForNoscript && imageUrl
      ? `<link rel="preload" as="image" href="${safeImg}" fetchpriority="high" referrerpolicy="no-referrer" />`
      : "";

  const initialDataScript =
    dayDataForNoscript && parsed.type !== "legal"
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

  return html
    .replace(/<title>.*?<\/title>/is, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${safeUrl}" />`)
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${safeUrl}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${safeImg}" />`)
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${safeImg}" />`)
    .replace(
      /<script\s+id="dynamic-ld-json"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="dynamic-ld-json" type="application/ld+json">${safeJsonLd}</script>`
    )
    .replace("<!--SSR_PRELOAD_IMAGE-->", preloadTag)
    .replace("<!--SSR_NOSCRIPT_PLACEHOLDER-->", noscriptBlock)
    .replace("<!--SSR_INITIAL_DATA-->", initialDataScript);
}

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/robots.txt", (req, res) => {
  const origin = getRequestOrigin(req);
  res.type("text/plain").send(
    `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`
  );
});

app.get("/sitemap.xml", (req, res) => {
  const origin = getRequestOrigin(req);
  const urlEntries: Array<{ loc: string; changefreq: string; priority: string }> = [
    { loc: `${origin}/`, changefreq: "daily", priority: "1.0" },
    { loc: `${origin}/about`, changefreq: "monthly", priority: "0.5" },
    { loc: `${origin}/contact`, changefreq: "monthly", priority: "0.5" },
    { loc: `${origin}/privacy-policy`, changefreq: "monthly", priority: "0.4" },
    { loc: `${origin}/terms-of-use`, changefreq: "monthly", priority: "0.4" },
    { loc: `${origin}/disclaimer`, changefreq: "monthly", priority: "0.4" },
  ];

  const monthDatasets: Array<{ month: string; map: Record<string, DayData> }> = [
    { month: "January", map: JANUARY_DATA },
    { month: "February", map: FEBRUARY_DATA },
    { month: "August", map: AUGUST_DATA },
    { month: "September", map: SEPTEMBER_DATA },
    { month: "October", map: OCTOBER_DATA },
    { month: "December", map: DECEMBER_DATA },
  ];

  for (const { month, map } of monthDatasets) {
    for (const [day, dayData] of Object.entries(map)) {
      if (dayData && dayData.events && dayData.events.length > 0) {
        urlEntries.push({
          loc: `${origin}${buildDayPath(month, day)}`,
          changefreq: "weekly",
          priority: "0.9",
        });
        if (dayData.moreEvents && dayData.moreEvents.length > 0) {
          urlEntries.push({ loc: `${origin}${buildArchivePath(month, day, "General")}`, changefreq: "weekly", priority: "0.7" });
        }
        if (dayData.moreFirstTimeEver && dayData.moreFirstTimeEver.length > 0) {
          urlEntries.push({ loc: `${origin}${buildArchivePath(month, day, "First Time Ever")}`, changefreq: "weekly", priority: "0.7" });
        }
        if (dayData.moreWar && dayData.moreWar.length > 0) {
          urlEntries.push({ loc: `${origin}${buildArchivePath(month, day, "War")}`, changefreq: "weekly", priority: "0.7" });
        }
        if (dayData.moreFilm && dayData.moreFilm.length > 0) {
          urlEntries.push({ loc: `${origin}${buildArchivePath(month, day, "Film & TV")}`, changefreq: "weekly", priority: "0.7" });
        }
        if (dayData.moreCrimes && dayData.moreCrimes.length > 0) {
          urlEntries.push({ loc: `${origin}${buildArchivePath(month, day, "Crimes")}`, changefreq: "weekly", priority: "0.7" });
        }
        if (dayData.moreMusic && dayData.moreMusic.length > 0) {
          urlEntries.push({ loc: `${origin}${buildArchivePath(month, day, "Music")}`, changefreq: "weekly", priority: "0.7" });
        }
        if (dayData.moreSport && dayData.moreSport.length > 0) {
          urlEntries.push({ loc: `${origin}${buildArchivePath(month, day, "Sport")}`, changefreq: "weekly", priority: "0.7" });
        }
      }
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries
    .map(
      (entry) =>
        `  <url><loc>${escapeHtmlAttr(entry.loc)}</loc><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`
    )
    .join("\n")}\n</urlset>`;

  res.type("application/xml").send(xml);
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

  if (monthStr === "January" && JANUARY_DATA[dayStr]) {
    res.json(JANUARY_DATA[dayStr]);
    return;
  }

  if (monthStr === "February" && FEBRUARY_DATA[dayStr]) {
    res.json(FEBRUARY_DATA[dayStr]);
    return;
  }

  if (monthStr === "August" && AUGUST_DATA[dayStr]) {
    res.json(AUGUST_DATA[dayStr]);
    return;
  }

  if (monthStr === "September" && SEPTEMBER_DATA[dayStr]) {
    res.json(SEPTEMBER_DATA[dayStr]);
    return;
  }

  if (monthStr === "October" && OCTOBER_DATA[dayStr]) {
    res.json(OCTOBER_DATA[dayStr]);
    return;
  }

  if (monthStr === "December" && DECEMBER_DATA[dayStr]) {
    res.json(DECEMBER_DATA[dayStr]);
    return;
  }

  res.json({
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

    if (month.toLowerCase() === "january" && day.toString() === "16") {
      const offlineArticle = getJanuary16OfflineArticle(eventText, year);
      if (offlineArticle) {
        res.json(offlineArticle);
        return;
      }
    }

    if (month.toLowerCase() === "january" && day.toString() === "13") {
      const offlineArticle = getJanuary13OfflineArticle(eventText, year);
      if (offlineArticle) {
        res.json(offlineArticle);
        return;
      }
    }

    if (month.toLowerCase() === "august" && day.toString() === "26") {
      const offlineArticle = getAugust26OfflineArticle(eventText, year);
      if (offlineArticle) {
        res.json(offlineArticle);
        return;
      }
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
  await initializeJanuary16OfflineDb().catch(err => console.error("Error in startServer initializing January 16 db:", err));
  await initializeJanuary13OfflineDb().catch(err => console.error("Error in startServer initializing January 13 db:", err));
  await initializeAugust26OfflineDb().catch(err => console.error("Error in startServer initializing August 26 db:", err));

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
        const withMeta = injectRouteMetadata(transformed, req.path, getRequestOrigin(req));
        res.status(200).set({ "Content-Type": "text/html" }).end(withMeta);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get('*all', async (req, res) => {
      try {
        const html = await fs.readFile(path.join(distPath, 'index.html'), 'utf-8');
        const withMeta = injectRouteMetadata(html, req.path, getRequestOrigin(req));
        res.status(200).set({ "Content-Type": "text/html" }).send(withMeta);
      } catch {
        res.sendFile(path.join(distPath, 'index.html'));
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
