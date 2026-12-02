import { DayData, ArticleContent, HistoricalEvent } from "../types";
import { DEFAULT_HISTORY_DATA } from "./sharedConstants";
import { loadDayDataAsync } from "./dayDataLoader";
import { generateHighQualityFallbackArticle, ensureArticleWordCount, getWordCount } from "./articleGenerator";
import { normalizeDayDataImages, normalizeEventsListImages } from "./imageUtils";

const dataCache: Record<string, DayData> = {};

class IndexedDBHelper {
  private dbName = "HistoryArticlesDB";
  private storeName = "articles";
  private version = 1;
  private db: IDBDatabase | null = null;

  private initDB(): Promise<IDBDatabase | null> {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((resolve) => {
      try {
        if (typeof window === 'undefined' || typeof indexedDB === 'undefined' || !window.indexedDB) {
          resolve(null);
          return;
        }
        const request = window.indexedDB.open(this.dbName, this.version);

        request.onupgradeneeded = () => {
          try {
            const db = request.result;
            if (!db.objectStoreNames.contains(this.storeName)) {
              db.createObjectStore(this.storeName);
            }
          } catch (e) {
            console.warn("IndexedDB upgrade failed:", e);
          }
        };

        request.onsuccess = () => {
          this.db = request.result;
          resolve(request.result);
        };

        request.onerror = () => {
          console.warn("IndexedDB open error:", request.error);
          resolve(null);
        };
      } catch (err) {
        console.warn("IndexedDB init exception:", err);
        resolve(null);
      }
    });
  }

  async get(key: string): Promise<any | null> {
    try {
      const db = await this.initDB();
      if (!db) {
        return this.getLocalStorageFallback(key);
      }

      return await new Promise((resolve) => {
        try {
          const transaction = db.transaction(this.storeName, "readonly");
          const store = transaction.objectStore(this.storeName);
          const request = store.get(key);

          request.onsuccess = () => {
            resolve(request.result || null);
          };

          request.onerror = () => {
            console.warn("IndexedDB get request error:", request.error);
            resolve(null);
          };
        } catch (e) {
          console.warn("IndexedDB get transaction exception:", e);
          resolve(null);
        }
      });
    } catch (e) {
      return this.getLocalStorageFallback(key);
    }
  }

  private getLocalStorageFallback(key: string): any | null {
    try {
      const cached = localStorage.getItem(`history_db_v1_${key}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        return parsed.data;
      }
    } catch (err) {
      console.warn("LocalStorage fallback get exception:", err);
    }
    return null;
  }

  async set(key: string, value: any): Promise<void> {
    try {
      const db = await this.initDB();
      if (!db) {
        this.setLocalStorageFallback(key, value);
        return;
      }

      await new Promise<void>((resolve) => {
        try {
          const transaction = db.transaction(this.storeName, "readwrite");
          const store = transaction.objectStore(this.storeName);
          const request = store.put(value, key);

          request.onsuccess = () => {
            resolve();
          };

          request.onerror = () => {
            console.warn("IndexedDB set request error:", request.error);
            resolve();
          };
        } catch (e) {
          console.warn("IndexedDB set transaction exception:", e);
          resolve();
        }
      });
    } catch (e) {
      this.setLocalStorageFallback(key, value);
    }
  }

  private setLocalStorageFallback(key: string, value: any): void {
    try {
      localStorage.setItem(`history_db_v1_${key}`, JSON.stringify({
        timestamp: Date.now(),
        data: value
      }));
    } catch (err) {
      console.warn("LocalStorage fallback set exception:", err);
    }
  }
}

const dbHelper = new IndexedDBHelper();

export const saveToPersistentCache = async (key: string, data: any): Promise<void> => {
  await dbHelper.set(key, data);
};

export const getFromPersistentCache = async (key: string): Promise<any | null> => {
  return await dbHelper.get(key);
};

export const fetchHistoryData = async (day: string, month: string): Promise<DayData> => {
  const cacheKey = `day_${month}_${day}`.toLowerCase();

  if (dataCache[cacheKey]) return dataCache[cacheKey];

  const dynamicDayData = await loadDayDataAsync(month, day);
  if (dynamicDayData) {
    const normalized = normalizeDayDataImages(dynamicDayData);
    dataCache[cacheKey] = normalized;
    await saveToPersistentCache(cacheKey, normalized).catch(() => {});
    return normalized;
  }

  const persistent = await getFromPersistentCache(cacheKey);
  if (persistent) {
    const normalized = normalizeDayDataImages(persistent);
    dataCache[cacheKey] = normalized;
    return normalized;
  }

  return {
    ...DEFAULT_HISTORY_DATA,
    date: `${month} ${day}`,
    headline: `${month} ${day} Historical Archive`,
  };
};

export const fetchMoreEvents = async (day: string, month: string, category: string = "General"): Promise<HistoricalEvent[]> => {
  const normalizedCategory = category.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_');
  const cacheKey = `more_events_${normalizedCategory}_${month}_${day}`.toLowerCase();

  const persistent = await getFromPersistentCache(cacheKey);
  if (persistent) return normalizeEventsListImages(persistent) || [];

  return [];
};

export const fetchFullArticle = async (
  eventText: string,
  year: string,
  month: string,
  day: string,
  existingArticle?: ArticleContent
): Promise<ArticleContent> => {
  const articleSlug = eventText.substring(0, 40).replace(/[^a-z0-9]/gi, '_').toLowerCase();
  const cacheKey = `article_v5_${month}_${day}_${year}_${articleSlug}`.toLowerCase();

  if (existingArticle && existingArticle.sections && existingArticle.sections.length >= 2) {
    await saveToPersistentCache(cacheKey, existingArticle).catch(() => {});
    return existingArticle;
  }

  const cachedArticle = await getFromPersistentCache(cacheKey);
  if (cachedArticle && (getWordCount(cachedArticle) >= 1150 || (cachedArticle.sections && cachedArticle.sections.length >= 2))) {
    return cachedArticle;
  }

  if (existingArticle && getWordCount(existingArticle) >= 1150) {
    await saveToPersistentCache(cacheKey, existingArticle).catch(() => {});
    return existingArticle;
  }

  const hasLocalOfflineDb =
    (month.toLowerCase() === "january" && (day.toString() === "16" || day.toString() === "13")) ||
    (month.toLowerCase() === "august" && day.toString() === "26");

  if (hasLocalOfflineDb) {
    try {
      const response = await fetch(`/api/full-article`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventText, year, month, day, existingArticle })
      });
      if (response.ok) {
        const article = await response.json();
        await saveToPersistentCache(cacheKey, article).catch(() => {});
        return article;
      }
    } catch {
      // Fallback gracefully below if offline DB request is unavailable
    }
  }

  if (existingArticle) {
    const curated = ensureArticleWordCount(existingArticle, { text: eventText, year }, month, day);
    await saveToPersistentCache(cacheKey, curated).catch(() => {});
    return curated;
  }

  const fallback = generateHighQualityFallbackArticle({ text: eventText, year }, month, day);
  await saveToPersistentCache(cacheKey, fallback).catch(() => {});
  return fallback;
};
