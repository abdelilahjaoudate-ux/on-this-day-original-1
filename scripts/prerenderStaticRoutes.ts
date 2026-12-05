import fs from "fs/promises";
import path from "path";
import { DECEMBER_DATA } from "../constants";
import {
  buildDayPath,
  buildArchivePath,
  buildArticlePath,
  buildLegalPath,
  LegalPageSlug,
} from "../services/router";
import { collectDayArticleEntries } from "../services/articleLookup";
import { injectRouteMetadata } from "../services/ssrHtml";

const ARCHIVE_CATEGORIES = [
  "General",
  "First Time Ever",
  "War",
  "Film & TV",
  "Crimes",
  "Music",
  "Sport",
];

const LEGAL_PAGES: LegalPageSlug[] = [
  "about",
  "contact",
  "privacy-policy",
  "terms-of-use",
  "disclaimer",
];

async function writeRouteHtml(distDir: string, routePath: string, html: string) {
  let outFile: string;
  if (routePath === "/") {
    outFile = path.join(distDir, "index.html");
  } else if (routePath === "/404") {
    outFile = path.join(distDir, "404.html");
  } else {
    const cleaned = routePath.replace(/^\/+|\/+$/g, "");
    outFile = path.join(distDir, `${cleaned}.html`);
  }
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, html, "utf-8");
}

async function main() {
  const origin = (process.env.PUBLIC_SITE_URL || "https://onthisdayarchive.com").replace(/\/+$/, "");
  const distDir = path.join(process.cwd(), "dist");
  const templatePath = path.join(distDir, "index.html");
  const templateHtml = await fs.readFile(templatePath, "utf-8");

  let renderedCount = 0;

  // 1. Home page (/)
  {
    const { html } = injectRouteMetadata(templateHtml, "/", origin, {
      compactArticlePayload: true,
    });
    await writeRouteHtml(distDir, "/", html);
    renderedCount++;
  }

  // 2. Custom 404 page (/404.html for Cloudflare Pages real 404 status)
  {
    const { html } = injectRouteMetadata(templateHtml, "/not-found-404", origin, {
      compactArticlePayload: true,
    });
    await writeRouteHtml(distDir, "/404", html);
    renderedCount++;
  }

  // 3. Legal pages
  for (const page of LEGAL_PAGES) {
    const routePath = buildLegalPath(page);
    const { html } = injectRouteMetadata(templateHtml, routePath, origin, {
      compactArticlePayload: true,
    });
    await writeRouteHtml(distDir, routePath, html);
    renderedCount++;
  }

  // 4. Day pages, archive category pages, and all article pages
  const sortedDays = Object.keys(DECEMBER_DATA).sort((a, b) => Number(a) - Number(b));
  for (const day of sortedDays) {
    const dayData = DECEMBER_DATA[day];
    if (!dayData) continue;

    // Day page: /december/:day -> dist/december/:day.html
    const dayPath = buildDayPath("December", day);
    {
      const { html } = injectRouteMetadata(templateHtml, dayPath, origin, {
        compactArticlePayload: true,
      });
      await writeRouteHtml(distDir, dayPath, html);
      renderedCount++;
    }

    // Archive category pages: /december/:day/:category -> dist/december/:day/:category.html
    for (const category of ARCHIVE_CATEGORIES) {
      const catPath = buildArchivePath("December", day, category);
      const { html } = injectRouteMetadata(templateHtml, catPath, origin, {
        compactArticlePayload: true,
      });
      await writeRouteHtml(distDir, catPath, html);
      renderedCount++;
    }

    // Individual article pages: /december/:day/article/:slug -> dist/december/:day/article/:slug.html
    const articles = collectDayArticleEntries(dayData);
    for (const entry of articles) {
      const articlePath = buildArticlePath("December", day, entry.slug);
      const { html } = injectRouteMetadata(templateHtml, articlePath, origin, {
        compactArticlePayload: true,
      });
      await writeRouteHtml(distDir, articlePath, html);
      renderedCount++;
    }
  }

  console.log(`Prerendered ${renderedCount} static HTML pages into ${distDir} for ${origin}.`);
}

main().catch((err) => {
  console.error("Failed to prerender static routes:", err);
  process.exit(1);
});
