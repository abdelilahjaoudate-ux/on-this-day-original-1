import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { DayData, ArticleContent, SavedArticle } from "./types";
import { ALL_MONTHS_DATA, DEFAULT_HISTORY_DATA } from "./constants";
import { normalizeDayDataImages } from "./services/imageUtils";
import { ensureArticleWordCount, generateHighQualityFallbackArticle } from "./services/articleGenerator";
import { injectRouteMetadata } from "./services/ssrHtml";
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
  const datasets: SitemapMonthDataset[] = [];
  let latestLastmod = "";

  for (const [month, monthMap] of Object.entries(ALL_MONTHS_DATA)) {
    const normalizedMap: Record<string, DayData> = {};
    for (const [day, raw] of Object.entries(monthMap)) {
      normalizedMap[day] = normalizeDayDataImages(raw);
    }
    const lastmodByDay = getDayLastmodMap(month, normalizedMap, todayIso);
    const monthLatest = Object.values(lastmodByDay).sort().pop() || todayIso;
    if (monthLatest > latestLastmod) latestLastmod = monthLatest;
    datasets.push({ month, map: normalizedMap, lastmodByDay });
  }

  return {
    datasets,
    latestLastmod: latestLastmod || todayIso,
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

  const monthKey = Object.keys(ALL_MONTHS_DATA).find(
    (m) => m.toLowerCase() === monthStr.toLowerCase()
  );
  if (monthKey && ALL_MONTHS_DATA[monthKey]?.[dayStr]) {
    res.json(ALL_MONTHS_DATA[monthKey][dayStr]);
    return;
  }

  res.status(404).json({
    ...DEFAULT_HISTORY_DATA,
    date: `${monthStr} ${dayStr}`,
    headline: `${monthStr} ${dayStr} Historical Archive`,
  });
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
    app.use(express.static(distPath, { index: false }));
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
