// Added React to the imports to resolve namespace errors for React.FC and React.ReactNode
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import TodayInHistory from './components/TodayInHistory';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import LegalPages from './components/LegalPages';
import FunFactBanner from './components/FunFactBanner';
import WeddingsAndDivorces from './components/WeddingsAndDivorces';
import FamousDeaths from './components/FamousDeaths';
import QuotesFromTheGreats from './components/QuotesFromTheGreats';
import { DayData, HistoricalEvent, ArticleContent } from './types';
import { fetchHistoryData, fetchFullArticle, fetchMoreEvents, saveToPersistentCache, getFromPersistentCache } from './services/geminiService';
import { DEFAULT_HISTORY_DATA, getOrderedAvailableDates } from "./services/sharedConstants";
import { getInitialWindowDayData, loadDayDataAsync } from "./services/dayDataLoader";
import { parseRoute, buildDayPath, buildArchivePath, buildArticlePath, buildLegalPath, getTodayRouteDate, LegalPageSlug } from './services/router';
import { buildDaySeoPayload, buildArticleSeoPayload, extractDayFeaturedImage } from './services/seo';
import { findArticleEntryBySlug } from './services/articleLookup';
import { generateHighQualityFallbackArticle, ensureArticleWordCount, getWordCount } from './services/articleGenerator';
import { SmartEventRowWithReadMore, SmartArticleParagraph, SmartArticleHeading } from './services/textFit';
import { extractFeaturedImageFromEvent } from './services/reportParser';

const App: React.FC = () => {
  const todayDefault = getTodayRouteDate();
  const initialRoute = typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { type: 'home' as const, ...todayDefault };
  const initialMonth = (initialRoute.type === 'legal' || initialRoute.type === 'not-found') ? todayDefault.month : initialRoute.month;
  const initialDay = (initialRoute.type === 'legal' || initialRoute.type === 'not-found') ? todayDefault.day : initialRoute.day;
  const initialLoadedDay = getInitialWindowDayData(initialMonth, initialDay);
  const initialArticleMatch =
    initialRoute.type === 'article' && initialLoadedDay
      ? findArticleEntryBySlug(initialLoadedDay, initialRoute.slug)
      : null;
  const initialNotFound =
    initialRoute.type === 'not-found' ||
    Boolean(initialRoute.type === 'article' && initialLoadedDay && !initialArticleMatch);

  const [currentDay, setCurrentDay] = useState<string>(initialDay);
  const [currentMonth, setCurrentMonth] = useState<string>(initialMonth);
  const [data, setData] = useState<DayData>(() => initialLoadedDay || DEFAULT_HISTORY_DATA);
  const [moreEvents, setMoreEvents] = useState<HistoricalEvent[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>(initialRoute.type === 'archive' ? initialRoute.category : "General");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [activeArticle, setActiveArticle] = useState<ArticleContent | null>(
    initialArticleMatch ? initialArticleMatch.article : null
  );
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageSlug | null>(initialRoute.type === 'legal' ? initialRoute.page : null);
  const [isShowingMore, setIsShowingMore] = useState<boolean>(initialRoute.type === 'archive');
  const [isNotFound, setIsNotFound] = useState<boolean>(initialNotFound);
  const pendingArchiveCategoryRef = useRef<string | null>(initialRoute.type === 'archive' ? initialRoute.category : null);
  const pendingArticleSlugRef = useRef<string | null>(
    initialRoute.type === 'article' && !initialLoadedDay ? initialRoute.slug : null
  );
  
  // Ref to store scroll position and previous view state
  const scrollPositionRef = useRef<number>(0);
  const savedViewStateRef = useRef<{ isShowingMore: boolean; activeCategory: string; moreEvents: HistoricalEvent[]; scrollY: number } | null>(null);

  const syncUrl = (path: string, replace: boolean = false) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname === path) return;
    if (replace) {
      window.history.replaceState({}, '', path);
    } else {
      window.history.pushState({}, '', path);
    }
  };



  useEffect(() => {
    try {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } catch (e) {
      console.warn("Storage access not available:", e);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const debounceTimerRef = useRef<number | null>(null);
  const prefetchTimerRef = useRef<number | null>(null);

  const setMetaTag = (selector: string, attrName: string, attrValue: string, content: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  const setCanonicalUrl = (url: string) => {
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  };

  const setJsonLd = (jsonLd: Record<string, unknown>) => {
    let script = document.getElementById('dynamic-ld-json') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'dynamic-ld-json';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  };

  // Helper to update Document Metadata for SEO
  const updateMetaTags = (
    title: string,
    description: string,
    imageUrl?: string,
    jsonLd?: Record<string, unknown>,
    options?: {
      robots?: string;
      ogType?: string;
      keywords?: string;
      imageAlt?: string;
      publishedTime?: string;
      modifiedTime?: string;
      section?: string;
      tags?: string[];
    }
  ) => {
    const cleanPath = typeof window !== 'undefined' ? (window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '') || '/') : '/';
    const canonicalUrl = typeof window !== 'undefined' ? window.location.origin + cleanPath : '/';
    const robotsValue = options?.robots || 'index, follow, max-image-preview:none, max-snippet:-1, max-video-preview:-1';
    const ogTypeValue = options?.ogType || 'website';

    document.title = title;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    if (options?.keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', options.keywords);
    }
    setMetaTag('meta[name="robots"]', 'name', 'robots', robotsValue);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogTypeValue);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    if (imageUrl) {
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
      setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
    }
    const altText = options?.imageAlt || title;
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', altText);
    setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', altText);

    // Clean previous dynamic article:* meta tags before applying current route's article metadata
    document
      .querySelectorAll(
        'meta[property="article:section"], meta[property="article:published_time"], meta[property="article:modified_time"], meta[property="article:tag"]'
      )
      .forEach((node) => node.remove());

    if (ogTypeValue === 'article') {
      if (options?.section) {
        setMetaTag('meta[property="article:section"]', 'property', 'article:section', options.section);
      }
      if (options?.publishedTime) {
        setMetaTag('meta[property="article:published_time"]', 'property', 'article:published_time', options.publishedTime);
      }
      if (options?.modifiedTime) {
        setMetaTag('meta[property="article:modified_time"]', 'property', 'article:modified_time', options.modifiedTime);
      }
      if (options?.tags && options.tags.length > 0) {
        options.tags.slice(0, 6).forEach((tag) => {
          const el = document.createElement('meta');
          el.setAttribute('property', 'article:tag');
          el.setAttribute('content', tag);
          document.head.appendChild(el);
        });
      }
    }

    setCanonicalUrl(canonicalUrl);
    if (jsonLd) {
      setJsonLd(jsonLd);
    }
  };

  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const cleanPath = typeof window !== 'undefined' ? (window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '') || '/') : '/';
    const canonicalUrl = typeof window !== 'undefined' ? window.location.origin + cleanPath : '/';
    const dayImage = extractDayFeaturedImage(data);
    const siteLogoUrl = origin ? `${origin}/logo-512x512.png` : '/logo-512x512.png';

    if (isNotFound) {
      const notFoundTitle = 'Page Not Found (404) | On This Day Archive';
      const notFoundDesc = 'The requested page could not be found. Browse verified daily historical timelines on On This Day Archive.';
      updateMetaTags(
        notFoundTitle,
        notFoundDesc,
        siteLogoUrl,
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: notFoundTitle,
          description: notFoundDesc,
          url: canonicalUrl,
        },
        { robots: 'noindex, follow', ogType: 'website', imageAlt: notFoundTitle }
      );
    } else if (activeLegalPage) {
      const legalTitles: Record<LegalPageSlug, { title: string; desc: string; keywords: string }> = {
        about: {
          title: 'About Us | On This Day Archive',
          desc: 'Learn about On This Day Archive, our editorial standards, historical fact-checking process, and daily timeline project.',
          keywords: 'about on this day archive, editorial standards, historical fact checking, history encyclopedia',
        },
        contact: {
          title: 'Contact Us | On This Day Archive',
          desc: 'Contact the On This Day Archive editorial team with historical date corrections, archival sources, or general inquiries.',
          keywords: 'contact on this day archive, historical corrections, editorial team, history inquiry',
        },
        'privacy-policy': {
          title: 'Privacy Policy | On This Day Archive',
          desc: 'Read the Privacy Policy for On This Day Archive covering cookies, analytics, and third-party Google AdSense advertising.',
          keywords: 'on this day archive privacy policy, cookies, data privacy, advertising disclosure',
        },
        'terms-of-use': {
          title: 'Terms of Use | On This Day Archive',
          desc: 'Review the Terms of Use, intellectual property notices, and educational reference guidelines for On This Day Archive.',
          keywords: 'on this day archive terms of use, educational guidelines, copyright terms',
        },
        disclaimer: {
          title: 'Disclaimer & Image Credits | On This Day Archive',
          desc: 'Read our historical content disclaimer, Wikimedia Commons image licensing disclosures, and copyright attribution process on On This Day Archive.',
          keywords: 'on this day archive disclaimer, wikimedia commons image credits, historical sources',
        }
      };
      const meta = legalTitles[activeLegalPage];
      updateMetaTags(
        meta.title,
        meta.desc,
        siteLogoUrl,
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: meta.title,
          description: meta.desc,
          url: canonicalUrl,
        },
        { keywords: meta.keywords, imageAlt: meta.title }
      );
    } else if (activeArticle) {
      const matchedEntry = activeArticle.urlSlug ? findArticleEntryBySlug(data, activeArticle.urlSlug) : null;
      const articleImg = matchedEntry?.imageUrl || dayImage;
      const seo = buildArticleSeoPayload(activeArticle, currentMonth, currentDay, origin, canonicalUrl, articleImg, {
        category: matchedEntry?.category,
      });
      updateMetaTags(seo.title, seo.description, articleImg, seo.jsonLd, {
        ogType: 'article',
        keywords: seo.keywords,
        imageAlt: seo.imageAlt,
        section: seo.section,
        publishedTime: seo.publishedTime,
        modifiedTime: seo.modifiedTime,
        tags: seo.tags,
      });
    } else if (isShowingMore) {
      const seo = buildDaySeoPayload(data, currentMonth, currentDay, origin, {
        archiveCategory: activeCategory,
      });
      updateMetaTags(seo.title, seo.description, seo.imageUrl, seo.jsonLd, {
        keywords: seo.keywords,
        imageAlt: seo.imageAlt,
      });
    } else if (data) {
      if (
        pendingArticleSlugRef.current ||
        pendingArchiveCategoryRef.current ||
        !data.events ||
        data.events.length === 0
      ) {
        return;
      }
      const isHome = typeof window !== 'undefined' && window.location.pathname === '/';
      const seo = buildDaySeoPayload(data, currentMonth, currentDay, origin, { isHome });
      updateMetaTags(seo.title, seo.description, seo.imageUrl, seo.jsonLd, {
        keywords: seo.keywords,
        imageAlt: seo.imageAlt,
      });
    }
  }, [isNotFound, activeLegalPage, activeArticle, isShowingMore, activeCategory, currentMonth, currentDay, data]);

  // Helper to get category metadata for consistent branding
  const getCategoryMeta = (cat: string) => {
    switch (cat) {
      case "First Time Ever":
        return { color: "#e91e63", icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg> };
      case "War":
        return { color: "#475569", icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5Z"/></svg> };
      case "Film & TV":
        return { color: "#004d98", icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/></svg> };
      case "Crimes":
        return { color: "#ef4444", icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 12c-2.67 0-5-1.33-5-4 0-1.33.67-2.67 2-2.67s2 1.34 3 2.67c1 1.33 1.33 2.67 2 2.67 1.33 0 2 1.34 2 2.67-1 1.33-2.33 4-4 4z"/></svg> };
      case "Music":
        return { color: "#4d7c0f", icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v9.28a4.39 4.39 0 0 0-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/></svg> };
      case "Sport":
        return { 
          color: "#eab308", 
          icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <polygon points="12,7 16.76,10.46 14.94,16 9.06,16 7.24,10.46" fill="currentColor" />
              <path d="M12 7V3 M16.76 10.46l3.82-1.24 M14.94 16l2.56 3.46 M9.06 16l-2.56 3.46 M7.24 10.46l-3.82-1.24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M10 3a9 9 0 0 1 4 0l-2 2.5Z" fill="currentColor" />
              <path d="M20.5 8a9 9 0 0 1 0 5l-2.8-1.5Z" fill="currentColor" />
              <path d="M16 20.3a9 9 0 0 1-4 0.6l1.5-2.8Z" fill="currentColor" />
              <path d="M12 20.9a9 9 0 0 1-4-0.6l2.5-2.2Z" fill="currentColor" />
              <path d="M3.5 13a9 9 0 0 1 0-5l2.8 1.5Z" fill="currentColor" />
            </svg>
          )
        };
      default:
        return { color: "#0099ff", icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg> };
    }
  };

  const prefetchMoreEventsDelayed = (day: string, month: string) => {
    if (prefetchTimerRef.current) window.clearTimeout(prefetchTimerRef.current);
    // Disabled background prefetching to strictly respect API rate limits (5 RPM)
  };

  const resolveEventAndArticle = (evt: HistoricalEvent): HistoricalEvent => {
    if (!evt) return evt;
    if (evt.article) return evt;
    
    // Compile all potential main events for the current day to cross-reference
    const allMainEvents = [
      ...(data.events || []),
      ...(data.firstTimeEver || []),
      ...(data.film || []),
      ...(data.music || []),
      ...(data.sport || []),
      ...(data.crimes || []),
      ...(data.war || []),
      ...(data.moreEvents || []),
      ...(data.moreFirstTimeEver || []),
      ...(data.moreFilm || []),
      ...(data.moreMusic || []),
      ...(data.moreSport || []),
      ...(data.moreCrimes || []),
      ...(data.moreWar || []),
      ...(data.recordsBroken || []),
    ];

    // Normalize string for keyword matching
    const normalize = (s: string) => (s || "").toLowerCase().replace(/[^a-z0-9\s]/gi, '').split(/\s+/).filter(w => w.length > 2);
    const sWords = normalize(evt.text);
    
    let bestEvent: HistoricalEvent | null = null;
    let maxMatches = 0;

    for (const mainEvent of allMainEvents) {
      if (mainEvent.year === evt.year) {
        const mWords = normalize(mainEvent.text + " " + (mainEvent.title || ""));
        const overlap = sWords.filter(w => mWords.includes(w)).length;
        if (overlap > maxMatches) {
          maxMatches = overlap;
          bestEvent = mainEvent;
        }
      }
    }

    if (bestEvent && maxMatches > 0) {
      return {
        ...evt,
        article: bestEvent.article,
        text: bestEvent.text,
        title: bestEvent.title || evt.title
      };
    }

    return evt;
  };

  const backgroundPrecacheArticles = async (eventList: HistoricalEvent[], month: string, day: string) => {
    if (!eventList || eventList.length === 0) return;
    
    // Run pre-caching non-blockingly without hammering browser execution
    for (const rawEvent of eventList) {
      if (!rawEvent || !rawEvent.text || !rawEvent.year) continue;
      
      const event = resolveEventAndArticle(rawEvent);
      const articleSlug = event.text.substring(0, 40).replace(/[^a-z0-9]/gi, '_').toLowerCase();
      const cacheKey = `article_v5_${month}_${day}_${event.year}_${articleSlug}`.toLowerCase();
      
      try {
        const existing = await getFromPersistentCache(cacheKey);
        if (!existing && event.article) {
          await saveToPersistentCache(cacheKey, event.article);
        }
      } catch (err) {
        // Safe to ignore in background prefetching
      }
    }
  };

  useEffect(() => {
    if (!data) return;
    const personEvents = [
      ...(data.birthdays || []).map(p => ({
        year: p.year,
        text: `${p.name}, born on ${currentMonth} ${currentDay}, ${p.year}. Description: ${p.description || "A prominent historical figure whose contributions left a significant mark on the era."}`,
        title: `${p.name} - Biography and Achievements`,
        article: p.article
      })),
      ...(data.celebrities || []).map(p => ({
        year: p.year,
        text: `${p.name}, born on ${currentMonth} ${currentDay}, ${p.year}. Description: ${p.description || "A recognized individual who achieved notable public acclaim and success in their field."}`,
        title: `${p.name} - Celebrity Spotlight`,
        article: p.article
      })),
      ...(data.deaths || []).map(p => ({
        year: p.year,
        text: `${p.name} passed away on ${currentMonth} ${currentDay}, ${p.year}. Life achievements: ${p.description || "A highly respected and influential historical figure whose passing marked the end of an extraordinary life story."}`,
        title: `${p.name} - Memorial and Legacy`,
        article: p.article
      })),
      ...(data.famousDeathsInHistory || []).map(p => ({
        year: p.year,
        text: `${p.name} passed away on ${currentMonth} ${currentDay}, ${p.year}. Life achievements: ${p.description || "A highly respected and influential historical figure whose passing marked the end of an extraordinary life story."}`,
        title: `${p.name} - Memorial and Legacy`,
        article: p.article
      }))
    ];

    const relationshipEvents = [
      ...(data.weddings || []).map(item => ({
        year: item.year,
        text: item.text || item.description || "",
        title: item.name ? `The Inside Story of ${item.name} (${item.year})` : `Historic Wedding: ${item.text || item.description || ""}`,
        article: item.article
      })),
      ...(data.divorces || []).map(item => ({
        year: item.year,
        text: item.text || item.description || "",
        title: item.name ? `Historic Divorce of ${item.name} (${item.year})` : `Famous Divorce: ${item.text || item.description || ""}`,
        article: item.article
      }))
    ];

    const historicalFiguresEvents: any[] = [];
    if (data.historicalFigures) {
      const hf = data.historicalFigures;
      const subcats = [
        { key: "authors", label: "Historical Authors" },
        { key: "scientists", label: "Historical Scientists" },
        { key: "revolutionaries", label: "Historical Revolutionaries" },
        { key: "kings", label: "Historical Kings" },
        { key: "inventors", label: "Historical Inventors" },
        { key: "notable", label: "Historical Figures" }
      ];
      for (const sc of subcats) {
        const list = (hf as any)[sc.key];
        if (list && Array.isArray(list)) {
          for (const p of list) {
            historicalFiguresEvents.push({
              year: p.year,
              text: `${p.name}, born on ${currentMonth} ${currentDay}, ${p.year}. Description: ${p.description || "A prominent historical figure whose contributions left a significant mark on the era."}`,
              title: `${p.name} - Biography and Achievements`,
              article: p.article
            });
          }
        }
      }
    }

    const allEvents = [
      ...(data.events || []),
      ...(data.firstTimeEver || []),
      ...(data.film || []),
      ...(data.music || []),
      ...(data.sport || []),
      ...(data.crimes || []),
      ...(data.war || []),
      ...(data.moreEvents || []),
      ...(data.moreFirstTimeEver || []),
      ...(data.moreFilm || []),
      ...(data.moreMusic || []),
      ...(data.moreSport || []),
      ...(data.moreCrimes || []),
      ...(data.moreWar || []),
      ...(data.recordsBroken || []),
      ...(data.sidebar?.inventionArchive || []),
      ...(data.sidebar?.historicalRecords || []),
      ...personEvents,
      ...relationshipEvents,
      ...historicalFiguresEvents
    ];
    backgroundPrecacheArticles(allEvents, currentMonth, currentDay);
  }, [data, currentMonth, currentDay]);

  useEffect(() => {
    if (moreEvents && moreEvents.length > 0) {
      backgroundPrecacheArticles(moreEvents, currentMonth, currentDay);
    }
  }, [moreEvents, currentMonth, currentDay]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRoute(window.location.pathname);
      setActiveArticle(null);
      savedViewStateRef.current = null;
      if (parsed.type === 'not-found') {
        setIsNotFound(true);
        setActiveLegalPage(null);
        setIsShowingMore(false);
        pendingArchiveCategoryRef.current = null;
        pendingArticleSlugRef.current = null;
      } else if (parsed.type === 'legal') {
        setIsNotFound(false);
        setActiveLegalPage(parsed.page);
        setIsShowingMore(false);
        pendingArchiveCategoryRef.current = null;
        pendingArticleSlugRef.current = null;
      } else {
        setIsNotFound(false);
        setActiveLegalPage(null);
        setCurrentMonth(parsed.month);
        setCurrentDay(parsed.day);
        if (parsed.type === 'article') {
          pendingArchiveCategoryRef.current = null;
          setIsShowingMore(false);
          if (parsed.month === currentMonth && parsed.day === currentDay && data?.events) {
            const match = findArticleEntryBySlug(data, parsed.slug);
            if (match) {
              setActiveArticle(match.article);
            } else {
              setIsNotFound(true);
            }
            pendingArticleSlugRef.current = null;
          } else {
            pendingArticleSlugRef.current = parsed.slug;
          }
        } else if (parsed.type === 'archive') {
          pendingArticleSlugRef.current = null;
          pendingArchiveCategoryRef.current = parsed.category;
          setActiveCategory(parsed.category);
          setIsShowingMore(true);
        } else {
          pendingArticleSlugRef.current = null;
          pendingArchiveCategoryRef.current = null;
          setIsShowingMore(false);
        }
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentMonth, currentDay, data]);

  useEffect(() => {
    let isCancelled = false;
    const pendingArchive = pendingArchiveCategoryRef.current;
    if (!pendingArchive) {
      setMoreEvents([]); 
      setIsShowingMore(false);
    }

    const applyArchiveIfPending = (dayObj: DayData) => {
      if (!pendingArchive) return;
      pendingArchiveCategoryRef.current = null;
      let list: HistoricalEvent[] = [];
      if (pendingArchive === "General") list = dayObj.moreEvents || [];
      else if (pendingArchive === "First Time Ever") list = dayObj.moreFirstTimeEver || [];
      else if (pendingArchive === "Film & TV") list = dayObj.moreFilm || [];
      else if (pendingArchive === "War") list = dayObj.moreWar || [];
      else if (pendingArchive === "Music") list = dayObj.moreMusic || [];
      else if (pendingArchive === "Sport") list = dayObj.moreSport || [];
      else if (pendingArchive === "Crimes") list = dayObj.moreCrimes || [];
      setActiveCategory(pendingArchive);
      setMoreEvents(list);
      setIsShowingMore(true);
    };

    const applyArticleIfPending = (dayObj: DayData) => {
      const pendingSlug = pendingArticleSlugRef.current;
      if (!pendingSlug) return;
      pendingArticleSlugRef.current = null;
      const entry = findArticleEntryBySlug(dayObj, pendingSlug);
      if (entry) {
        setActiveArticle(entry.article);
        setIsNotFound(false);
      } else {
        setActiveArticle(null);
        setIsNotFound(true);
      }
    };

    const loadData = async () => {
      const ssrData = getInitialWindowDayData(currentMonth, currentDay);
      if (ssrData) {
        setData(ssrData);
        applyArchiveIfPending(ssrData);
        applyArticleIfPending(ssrData);
        setIsLoading(false);
        prefetchMoreEventsDelayed(currentDay, currentMonth);
        const cacheKey = `day_${currentMonth}_${currentDay}`.toLowerCase();
        saveToPersistentCache(cacheKey, ssrData).catch(() => {});
        return;
      }

      const localData = await loadDayDataAsync(currentMonth, currentDay);
      if (isCancelled) return;
      if (localData) {
        setData(localData);
        applyArchiveIfPending(localData);
        applyArticleIfPending(localData);
        setIsLoading(false);
        prefetchMoreEventsDelayed(currentDay, currentMonth);
        
        // Ensure preloaded local data is saved to the persistent database cache as well!
        const cacheKey = `day_${currentMonth}_${currentDay}`.toLowerCase();
        saveToPersistentCache(cacheKey, localData).catch(() => {});
        return;
      }

      if (debounceTimerRef.current) window.clearTimeout(debounceTimerRef.current);
      setIsLoading(true);
      
      debounceTimerRef.current = window.setTimeout(async () => {
        try {
          const historyData = await fetchHistoryData(currentDay, currentMonth);
          if (!isCancelled) {
            const finalData = { ...DEFAULT_HISTORY_DATA, ...historyData };
            setData(finalData);
            applyArchiveIfPending(finalData);
            applyArticleIfPending(finalData);
            setIsLoading(false);
            prefetchMoreEventsDelayed(currentDay, currentMonth);
          }
        } catch (err: any) {
          if (!isCancelled) {
            setIsLoading(false);
            if (!data || !data.events || data.events.length === 0) {
              const today = getTodayRouteDate();
              const fallback = (await loadDayDataAsync(today.month, today.day)) || (await loadDayDataAsync("December", "1")) || DEFAULT_HISTORY_DATA;
              if (!isCancelled) {
                setData(fallback);
                setCurrentDay(today.day);
                setCurrentMonth(today.month);
              }
            }
          }
        }
      }, 600);
    };
    loadData();
    return () => { isCancelled = true; };
  }, [currentDay, currentMonth]);

  const handleSearch = (day: string, month: string, query?: string) => {
    const nextDay = day || currentDay;
    const nextMonth = month || currentMonth;
    setCurrentDay(nextDay);
    setCurrentMonth(nextMonth);
    setActiveArticle(null);
    setActiveLegalPage(null);
    setIsNotFound(false);
    setIsShowingMore(false);
    pendingArchiveCategoryRef.current = null;
    pendingArticleSlugRef.current = null;
    syncUrl(buildDayPath(nextMonth, nextDay));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleHomeClick = () => {
    const today = getTodayRouteDate();
    setActiveArticle(null);
    setActiveLegalPage(null);
    setIsNotFound(false);
    setIsShowingMore(false);
    pendingArchiveCategoryRef.current = null;
    pendingArticleSlugRef.current = null;
    setCurrentMonth(today.month);
    setCurrentDay(today.day);
    syncUrl('/');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigateLegal = (page: LegalPageSlug) => {
    setActiveArticle(null);
    setIsNotFound(false);
    setIsShowingMore(false);
    pendingArchiveCategoryRef.current = null;
    pendingArticleSlugRef.current = null;
    setActiveLegalPage(page);
    syncUrl(buildLegalPath(page));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReadMore = async (rawEvent: HistoricalEvent, eventCategory?: string) => {
    // Save current view state (including archive status and scroll position) before opening article
    savedViewStateRef.current = {
      isShowingMore,
      activeCategory,
      moreEvents,
      scrollY: window.scrollY
    };
    scrollPositionRef.current = window.scrollY;
    setIsNotFound(false);

    const event = resolveEventAndArticle(rawEvent);

    const articleSlug = event.text.substring(0, 40).replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const cacheKey = `article_v5_${currentMonth}_${currentDay}_${event.year}_${articleSlug}`.toLowerCase();

    // Fast path: if the event already has a complete multi-section curated article, display it immediately
    if (event.article && event.article.sections && event.article.sections.length >= 2) {
      setActiveArticle(event.article);
      if (event.article.urlSlug) {
        const matched = findArticleEntryBySlug(data, event.article.urlSlug);
        if (matched) {
          syncUrl(buildArticlePath(currentMonth, currentDay, matched.slug));
        }
      }
      window.scrollTo(0, 0);
      saveToPersistentCache(cacheKey, event.article).catch(() => {});
      return;
    }

    setIsLoading(true);

    // 1. Query the persistent cache database (IndexedDB) first to see if we have it fully saved
    let cached = null;
    try {
      cached = await getFromPersistentCache(cacheKey);
      if (cached && (getWordCount(cached) >= 1150 || (cached.sections && cached.sections.length >= 2))) {
        setActiveArticle(cached);
        window.scrollTo(0, 0);
        setIsLoading(false);
        return;
      }
    } catch (e) {
      console.error("Local persistent cache fetch failed in handleReadMore", e);
    }

    // 2. Resolve curated/offline or fallback article locally
    try {
      const article = await fetchFullArticle(event.text, event.year, currentMonth, currentDay, event.article || cached);
      const expandedArticle = ensureArticleWordCount(article, event, currentMonth, currentDay);

      await saveToPersistentCache(cacheKey, expandedArticle).catch(() => {});

      setActiveArticle(expandedArticle);
      window.scrollTo(0, 0);
    } catch {
      if (cached) {
        const curatedArticle = ensureArticleWordCount(cached, event, currentMonth, currentDay);
        setActiveArticle(curatedArticle);
      } else if (event.article) {
        // Use the existing authentic, curated article (no template padding)
        const curatedArticle = ensureArticleWordCount(event.article, event, currentMonth, currentDay);
        setActiveArticle(curatedArticle);
        await saveToPersistentCache(cacheKey, curatedArticle).catch(() => {});
      } else {
        // Generate high quality direct, non-templated fallback
        const seoFallback = generateHighQualityFallbackArticle(event, currentMonth, currentDay);
        setActiveArticle(seoFallback);
        await saveToPersistentCache(cacheKey, seoFallback).catch(() => {});
      }
      window.scrollTo(0, 0);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadMore = async (category: string = "General") => {
    setActiveCategory(category);
    
    // Save current scroll position
    scrollPositionRef.current = window.scrollY;

    // Determine currently visible events to avoid duplication
    let visibleEvents: HistoricalEvent[] = [];
    if (category === "General") visibleEvents = data.events || [];
    else if (category === "First Time Ever") visibleEvents = data.firstTimeEver || [];
    else if (category === "Film & TV") visibleEvents = data.film || [];
    else if (category === "War") visibleEvents = data.war || [];
    else if (category === "Music") visibleEvents = data.music || [];
    else if (category === "Sport") visibleEvents = data.sport || [];
    else if (category === "Crimes") visibleEvents = data.crimes || [];

    const filterDuplicates = (list: HistoricalEvent[]) => {
      return list.filter(item => !visibleEvents.some(v => v.year === item.year && v.text === item.text));
    };

    // 1. Check if we have this data locally in our current data object
    let localMoreData: HistoricalEvent[] | undefined = undefined;
    if (category === "General") localMoreData = data.moreEvents;
    else if (category === "First Time Ever") localMoreData = data.moreFirstTimeEver;
    else if (category === "Film & TV") localMoreData = data.moreFilm;
    else if (category === "War") localMoreData = data.moreWar;
    else if (category === "Music") localMoreData = data.moreMusic;
    else if (category === "Sport") localMoreData = data.moreSport;
    else if (category === "Crimes") localMoreData = data.moreCrimes;

    if (localMoreData && localMoreData.length > 0) {
      const filtered = filterDuplicates(localMoreData);
      setMoreEvents(filtered.length > 0 ? filtered : localMoreData);
      setIsShowingMore(true);
      syncUrl(buildArchivePath(currentMonth, currentDay, category));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 2. Check Database (Persistent Cache) for "Direct Appearance"
    const cacheKey = `more_events_${category.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_')}_${currentMonth}_${currentDay}`.toLowerCase();
    const cachedData = await getFromPersistentCache(cacheKey);
    
    if (cachedData && Array.isArray(cachedData) && cachedData.length > 0) {
      const filtered = filterDuplicates(cachedData);
      setMoreEvents(filtered.length > 0 ? filtered : cachedData);
      setIsShowingMore(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return; 
    }

    // 3. Not found locally or in cache, proceed to fetch via API or fall back to available category events
    setMoreEvents([]);
    setIsLoadingMore(true);
    try {
      const extra = await fetchMoreEvents(currentDay, currentMonth, category);
      const filtered = filterDuplicates(extra);
      if (filtered.length > 0) {
        setMoreEvents(filtered);
      } else if (extra && extra.length > 0) {
        setMoreEvents(extra);
      } else if (visibleEvents.length > 0) {
        setMoreEvents(visibleEvents);
      } else {
        setMoreEvents(data.events || []);
      }
      setIsShowingMore(true);
      syncUrl(buildArchivePath(currentMonth, currentDay, category));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Manual fetch failed", err);
      setMoreEvents(visibleEvents.length > 0 ? visibleEvents : (data.events || []));
      setIsShowingMore(true);
      syncUrl(buildArchivePath(currentMonth, currentDay, category));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsLoadingMore(false);
    }
  };

  // Helper function to return to previous view (Archive or Homepage) and restore scroll position
  const handleBackToMain = () => {
    const savedState = savedViewStateRef.current;
    setIsNotFound(false);
    
    if (savedState && savedState.isShowingMore) {
      // Return to Archive view!
      setIsShowingMore(true);
      setActiveCategory(savedState.activeCategory);
      setMoreEvents(savedState.moreEvents);
      setActiveArticle(null);
      setActiveLegalPage(null);
      savedViewStateRef.current = null;
      syncUrl(buildArchivePath(currentMonth, currentDay, savedState.activeCategory));
      
      setTimeout(() => {
        window.scrollTo({ top: savedState.scrollY, behavior: 'instant' });
      }, 0);
    } else {
      // Return to Homepage timeline view!
      const savedPos = savedState ? savedState.scrollY : scrollPositionRef.current;
      setActiveArticle(null);
      setActiveLegalPage(null);
      setIsShowingMore(false);
      savedViewStateRef.current = null;
      syncUrl(buildDayPath(currentMonth, currentDay));
      
      setTimeout(() => {
        window.scrollTo({ top: savedPos, behavior: 'instant' });
      }, 0);
    }
  };

  const handleBackToHomepage = () => {
    savedViewStateRef.current = null;
    setActiveArticle(null);
    setActiveLegalPage(null);
    setIsNotFound(false);
    setIsShowingMore(false);
    syncUrl(buildDayPath(currentMonth, currentDay));
    setTimeout(() => {
      window.scrollTo({ top: scrollPositionRef.current || 0, behavior: 'instant' });
    }, 0);
  };

  const handleCategoryClick = (categoryCode: string) => {
    setActiveArticle(null);
    setActiveLegalPage(null);
    setIsNotFound(false);
    setIsShowingMore(false);
    syncUrl(buildDayPath(currentMonth, currentDay));
    setTimeout(() => {
      const element = document.getElementById(`section-${categoryCode}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
          const yOffset = -160; 
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 50);
      }
    }, 100);
  };

  const orderedDates = getOrderedAvailableDates();
  const currentDateIdx = orderedDates.findIndex(
    (d) => d.month === currentMonth && d.day === String(currentDay)
  );
  const prevTarget = currentDateIdx > 0 ? orderedDates[currentDateIdx - 1] : null;
  const nextTarget =
    currentDateIdx !== -1 && currentDateIdx < orderedDates.length - 1
      ? orderedDates[currentDateIdx + 1]
      : null;

  const prevLabel = prevTarget
    ? `${prevTarget.month.substring(0, 3).toUpperCase()} ${prevTarget.day}`
    : '';
  const nextLabel = nextTarget
    ? `${nextTarget.month.substring(0, 3).toUpperCase()} ${nextTarget.day}`
    : '';

  const navigateDay = (direction: 'next' | 'prev') => {
    const target = direction === 'next' ? nextTarget : prevTarget;
    if (!target) return;
    handleSearch(target.day, target.month);
  };

  const shortMonth = currentMonth.substring(0, 3);
  const dateStr = `${shortMonth} ${currentDay}`;

  const renderEventItem = (event: HistoricalEvent, index: number) => {
    const parsed = extractFeaturedImageFromEvent(event);
    return (
      <div
        key={`${event.year}-${index}`}
        className="border-b border-[#eee] dark:border-gray-800 last:border-0 py-3.5 md:py-7 first:pt-0 w-full"
      >
        <SmartEventRowWithReadMore
          year={event.year}
          text={parsed.cleanText}
        />
      </div>
    );
  };

  if (isNotFound) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0d1117] font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col">
        <Header onSearch={handleSearch} isLoading={isLoading} onCategoryClick={handleCategoryClick} onHomeClick={handleHomeClick} day={currentDay} month={currentMonth} />
        <main className="flex-grow max-w-[900px] mx-auto w-full px-4 md:px-6 py-14 md:py-20">
          <div className="bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 rounded-sm shadow-sm p-8 md:p-12 text-center space-y-6">
            <div className="text-[52px] md:text-[68px] font-black tracking-tighter text-[#0099ff] leading-none">404</div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
              Historical Page Not Found
            </h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto leading-relaxed">
              The page or archive link you requested could not be found. Explore our verified daily timelines below or return to the homepage.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                onClick={handleHomeClick}
                className="bg-[#0099ff] hover:bg-[#007acc] text-white font-black uppercase tracking-wider text-[13px] px-6 py-3 rounded-sm transition-colors"
              >
                Go to Today in History
              </button>
              {orderedDates.map((d) => (
                <a
                  key={`${d.month}-${d.day}`}
                  href={buildDayPath(d.month, d.day)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSearch(d.day, d.month);
                  }}
                  className="bg-gray-100 dark:bg-[#21262d] hover:border-[#0099ff] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-bold text-[13px] px-4 py-3 rounded-sm transition-colors"
                >
                  {d.month} {d.day}
                </a>
              ))}
            </div>
          </div>
        </main>
        <Footer onNavigateLegal={handleNavigateLegal} />
      </div>
    );
  }

  if (activeLegalPage) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0d1117] font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Header onSearch={handleSearch} isLoading={isLoading} onCategoryClick={handleCategoryClick} onHomeClick={handleHomeClick} day={currentDay} month={currentMonth} />
        <main>
          <LegalPages page={activeLegalPage} onBack={handleBackToHomepage} onNavigateLegal={handleNavigateLegal} />
        </main>
        <Footer onNavigateLegal={handleNavigateLegal} />
      </div>
    );
  }

  if (activeArticle) {
    // Fix: word count calculation to handle optional introduction, sections, and conclusion
    const introText = activeArticle.introduction || (activeArticle.paragraphs && activeArticle.paragraphs[0]) || "";
    const sectionsText = activeArticle.sections 
      ? activeArticle.sections.map(s => s.heading + " " + s.content.join(" ")).join(" ") 
      : (activeArticle.paragraphs ? activeArticle.paragraphs.slice(1).join(" ") : "");
    const conclusionText = activeArticle.conclusion || "";
    
    const fullContentText = (introText + " " + sectionsText + " " + conclusionText).trim();
    const wordCount = fullContentText ? fullContentText.split(/\s+/).length : 0;
    const readingTime = Math.ceil(wordCount / 200);

    return (
      <div className="min-h-screen bg-white dark:bg-[#0d1117] font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Header onSearch={handleSearch} isLoading={isLoading} onCategoryClick={handleCategoryClick} onHomeClick={handleHomeClick} day={currentDay} month={currentMonth} />
        <div className="w-full bg-[#f8f9fa] dark:bg-[#161b22] border-b border-gray-200 dark:border-gray-800 sticky top-[68px] z-[60] shadow-sm print:hidden">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
            <button onClick={handleBackToMain} className="group flex items-center gap-3 bg-white dark:bg-[#21262d] border border-gray-300 dark:border-gray-700 hover:border-[#0099ff] px-5 py-2 rounded-sm transition-all shadow-sm">
              <span className="text-gray-400 group-hover:text-[#0099ff] transition-colors">❮</span>
              <span className="text-[#333] dark:text-gray-300 group-hover:text-[#0099ff] font-bold text-[14px] uppercase tracking-wider pt-0.5">
                {savedViewStateRef.current?.isShowingMore ? 'Back to Archive' : 'Back to Timeline'}
              </span>
            </button>
          </div>
        </div>
        <main className="max-w-[1400px] mx-auto px-3.5 md:px-6 py-5 md:py-10">
          <div className="w-full lg:pr-4 xl:pr-28">
            <article className="font-sans w-full max-w-[950px] mx-auto">
              <header className="mb-5 md:mb-9 border-b-[4px] md:border-b-[5px] border-[#0099ff] dark:border-[#38b6ff] pb-3.5 md:pb-5">
                <SmartArticleHeading text={activeArticle.title} level="h1" />
              </header>

              <div className="space-y-6 md:space-y-10">
                {activeArticle.introduction && (
                  <div className="space-y-4 md:space-y-6">
                    {activeArticle.introduction.split(/\n\s*\n/).filter(Boolean).map((p, idx) => (
                      <SmartArticleParagraph key={idx} text={p} />
                    ))}
                  </div>
                )}

                {/* Subheadings and Sections */}
                {activeArticle.sections ? (
                  activeArticle.sections.map((section, sIdx) => (
                    <section key={sIdx} className="space-y-3.5 md:space-y-5 group">
                      <div className="flex items-baseline gap-3 border-b border-gray-100 dark:border-gray-800 pb-2 md:pb-3">
                        <SmartArticleHeading text={section.heading} level="h2" />
                      </div>
                      <div className="space-y-4 md:space-y-6">
                        {section.content.map((p, pIdx) => (
                          <SmartArticleParagraph key={pIdx} text={p} />
                        ))}
                      </div>
                    </section>
                  ))
                ) : (
                  /* Legacy Fallback */
                  <div className="space-y-5 md:space-y-7">
                    {(activeArticle.paragraphs || []).slice(1).map((p, i) => (
                      <SmartArticleParagraph key={i} text={p} />
                    ))}
                  </div>
                )}

                {/* Conclusion Footer */}
                {/* Fix: only show conclusion footer if a structured conclusion exists */}
                {activeArticle.conclusion && (
                <footer className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-gray-100 dark:border-gray-800">
                   <SmartArticleParagraph text={activeArticle.conclusion} />
                </footer>
                )}

                <div className="mt-10 md:mt-16 flex justify-center">
                    <button onClick={handleBackToMain} className="bg-[#1a1a1a] dark:bg-[#21262d] text-white border border-gray-300 dark:border-gray-700 hover:border-[#0099ff] px-8 md:px-10 py-3.5 md:py-4 font-black uppercase tracking-widest text-[13px] md:text-[14px] transition-all">End of Archive Report</button>
                </div>
              </div>
            </article>
          </div>
        </main>
        <Footer onNavigateLegal={handleNavigateLegal} />
      </div>
    );
  }

  if (isShowingMore) {
    const meta = getCategoryMeta(activeCategory);
    return (
      <div className="min-h-screen bg-white dark:bg-[#0d1117] font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
        <Header onSearch={handleSearch} isLoading={isLoading} onCategoryClick={handleCategoryClick} onHomeClick={handleHomeClick} day={currentDay} month={currentMonth} />
        {/* ARCHIVE NAVIGATION HEADER */}
        <div className="w-full bg-[#23292f] dark:bg-[#23292f] shadow-sm h-[54px] flex items-center border-b border-[#191d22] sticky top-[68px] z-40">
          <div className="max-w-[1400px] mx-auto w-full px-4 flex items-center gap-4">
            <button 
              onClick={handleBackToHomepage} 
              className="text-white bg-white/10 px-5 py-1.5 rounded-[3px] hover:bg-white/20 transition-all font-black text-[14px] md:text-[16px] uppercase tracking-widest border border-white/20 flex items-center gap-2.5 active:scale-95 shadow-sm"
            >
              <span className="text-base md:text-lg">❮</span> Back to main
            </button>
            <div className="text-white font-black text-base md:text-[18px] uppercase tracking-widest flex-grow text-center hidden sm:block">
              {currentMonth} {currentDay} Archive
            </div>
            {/* RESERVED AD SPACE ON RIGHT */}
            <div className="w-[300px] hidden lg:block"></div>
          </div>
        </div>
        <main className="w-full px-4 md:px-8 py-10">
          {/* UPDATED GRID TO OPTIMIZE FOR TITLES AND GOOGLE ADS (300PX) */}
          <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
            <div className="min-w-0">
               {/* CATEGORY SPECIFIC ARCHIVE HEADER */}
               <div className="flex items-stretch h-[85px] mb-8 shadow-sm">
                <div className="flex flex-col items-center justify-center w-[100px] relative shrink-0" style={{ backgroundColor: meta.color }}>
                  <span className="text-white text-[11px] font-black uppercase tracking-[0.15em] mt-1 opacity-95">{shortMonth}</span>
                  <span className="text-white text-[40px] font-black leading-none mb-1">{currentDay}</span>
                  <div className="absolute -bottom-1 left-0 right-0 h-1.5 clip-path-notch" style={{ backgroundColor: meta.color, filter: 'brightness(0.9)' }}></div>
                </div>
                <div className="flex-grow bg-[#f4f4f4] dark:bg-[#111] border-t border-b border-gray-200 dark:border-gray-800 flex items-center px-8 justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-6 h-6 rounded-full border-[4px] flex items-center justify-center bg-white dark:bg-[#1c2128] shadow-sm" style={{ borderColor: meta.color }}>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.color }}></div>
                    </div>
                    <h2 className="text-[#111] dark:text-gray-100 font-black text-[20px] md:text-[26px] uppercase tracking-tighter leading-none">
                        {activeCategory} Archives
                    </h2>
                  </div>
                  <div className="font-black text-[15px] md:text-[17px] uppercase tracking-widest pt-0.5 hidden sm:block" style={{ color: meta.color }}>
                    {currentMonth} {currentDay}
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-transparent">
                  {moreEvents.length > 0 ? moreEvents.map((event, idx) => renderEventItem(event, idx)) : (
                    <div className="py-20 text-center text-gray-400 font-bold uppercase tracking-widest animate-pulse">Loading Unique Archive Content...</div>
                  )}
              </div>
              <div className="mt-12 text-center">
                 <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="bg-gray-100 dark:bg-[#21262d] text-gray-500 dark:text-gray-400 font-black px-8 py-3 rounded-sm uppercase tracking-widest hover:bg-gray-200 dark:hover:bg-[#30363d] transition-all">↑ Back to Top</button>
              </div>
            </div>
            {/* CLEAN AD SPACE HOLDER */}
            <aside className="hidden lg:block pt-0">
               <div className="sticky top-24 w-full h-[600px] flex flex-col items-center justify-start border-l border-gray-50 dark:border-gray-800 pl-4">
                  {/* GOOGLE ADS SPACE (300px Wide) */}
                  <div className="w-[300px] h-[250px] bg-gray-50/20 dark:bg-[#0d1117]/20 rounded-sm flex items-center justify-center mb-8">
                     <span className="text-[10px] text-gray-300 dark:text-gray-700 font-bold uppercase tracking-widest italic">ADVERTISEMENT</span>
                  </div>
               </div>
            </aside>
          </div>
        </main>
        <Footer onNavigateLegal={handleNavigateLegal} />
        <style>{`.clip-path-notch { clip-path: polygon(0 0, 100% 0, 50% 100%); }`}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0d1117] font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <Header onSearch={handleSearch} isLoading={isLoading} headline={data.headline} onCategoryClick={handleCategoryClick} onHomeClick={handleHomeClick} day={currentDay} month={currentMonth} />
      
      <div className="w-full bg-[#23292f] dark:bg-[#23292f] shadow-md h-[48px] md:h-[54px] flex items-center border-b border-black/40 sticky top-[68px] z-40">
        <div className="max-w-[1400px] mx-auto w-full px-3 sm:px-4 flex justify-between sm:justify-center items-center gap-2 sm:gap-5 md:gap-8">
          {prevTarget ? (
            <a
              href={buildDayPath(prevTarget.month, prevTarget.day)}
              onClick={(e) => {
                e.preventDefault();
                navigateDay('prev');
              }}
              className="flex items-center justify-center gap-1.5 md:gap-2 h-[32px] md:h-[34px] min-w-[82px] sm:min-w-[94px] px-2.5 md:px-4 bg-[#191e23] hover:bg-[#2b323b] border border-white/30 hover:border-white/75 text-white rounded-[4px] transition-all font-black text-[12px] sm:text-[13.5px] md:text-[15px] leading-none uppercase tracking-wider whitespace-nowrap shrink-0 active:scale-95 shadow-sm decoration-none"
            >
              <span className="text-[#38b6ff] text-[10.5px] md:text-[12px] font-extrabold leading-none">❮</span>
              <span className="text-white font-black leading-none whitespace-nowrap">{prevLabel}</span>
            </a>
          ) : (
            <div aria-hidden="true" className="min-w-[82px] sm:min-w-[94px] h-[32px] md:h-[34px] shrink-0" />
          )}
          <div className="text-white font-black text-[15.5px] sm:text-[17.5px] md:text-[19.5px] leading-none uppercase tracking-wider md:tracking-widest px-1.5 md:px-2 whitespace-nowrap text-center truncate">
            {currentMonth} {currentDay}
          </div>
          {nextTarget ? (
            <a
              href={buildDayPath(nextTarget.month, nextTarget.day)}
              onClick={(e) => {
                e.preventDefault();
                navigateDay('next');
              }}
              className="flex items-center justify-center gap-1.5 md:gap-2 h-[32px] md:h-[34px] min-w-[82px] sm:min-w-[94px] px-2.5 md:px-4 bg-[#191e23] hover:bg-[#2b323b] border border-white/30 hover:border-white/75 text-white rounded-[4px] transition-all font-black text-[12px] sm:text-[13.5px] md:text-[15px] leading-none uppercase tracking-wider whitespace-nowrap shrink-0 active:scale-95 shadow-sm decoration-none"
            >
              <span className="text-white font-black leading-none whitespace-nowrap">{nextLabel}</span>
              <span className="text-[#38b6ff] text-[10.5px] md:text-[12px] font-extrabold leading-none">❯</span>
            </a>
          ) : (
            <div aria-hidden="true" className="min-w-[82px] sm:min-w-[94px] h-[32px] md:h-[34px] shrink-0" />
          )}
        </div>
      </div>

      <main className={`w-full px-2.5 md:px-8 py-6 md:py-10 transition-opacity duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
        <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">
          <div className="min-w-0">


            <div id="section-history">
              <TodayInHistory 
                onReadMore={(e) => handleReadMore(e, "General")} 
                day={currentDay} month={currentMonth} 
                events={data.events || []} moreEvents={[]} 
              />
            </div>
            
            <div id="section-firsts">
              <CultureSection 
                month={currentMonth} day={currentDay}
                onReadMore={(e) => handleReadMore(e, "First Time Ever")}
                title={`${dateStr} First Time Ever`} color={getCategoryMeta("First Time Ever").color} 
                events={data.firstTimeEver || []} icon={getCategoryMeta("First Time Ever").icon} 
              />
            </div>
            
            <div className="mt-8 space-y-10">
              {(data.war || []).length > 0 && 
                <div id="section-war">
                  <CultureSection 
                    month={currentMonth} day={currentDay}
                    onReadMore={(e) => handleReadMore(e, "War")}
                    title={`${dateStr} in War`} color={getCategoryMeta("War").color} 
                    events={data.war!} icon={getCategoryMeta("War").icon} 
                  />
                </div>}

              {(data.film || []).length > 0 && 
                <div id="section-film">
                  <CultureSection 
                    month={currentMonth} day={currentDay}
                    onReadMore={(e) => handleReadMore(e, "Film & TV")}
                    title={`${dateStr} in Film & TV`} color={getCategoryMeta("Film & TV").color} 
                    events={data.film} icon={getCategoryMeta("Film & TV").icon} 
                  />
                </div>}
              
              {(data.crimes || []).length > 0 && 
                <div id="section-crimes">
                  <CultureSection 
                    month={currentMonth} day={currentDay}
                    onReadMore={(e) => handleReadMore(e, "Crimes")}
                    title={`${dateStr} Crimes & Thefts`} color={getCategoryMeta("Crimes").color} 
                    events={data.crimes!} icon={getCategoryMeta("Crimes").icon} 
                  />
                </div>}
              
              {(data.music || []).length > 0 && 
                <div id="section-music">
                  <CultureSection 
                    month={currentMonth} day={currentDay}
                    onReadMore={(e) => handleReadMore(e, "Music")}
                    title={`${dateStr} in Music`} color={getCategoryMeta("Music").color} 
                    events={data.music} icon={getCategoryMeta("Music").icon} 
                  />
                </div>}

              {(data.sport || []).length > 0 && 
                <div id="section-sport">
                  <CultureSection 
                    month={currentMonth} day={currentDay}
                    onReadMore={(e) => handleReadMore(e, "Sport")}
                    title={`${dateStr} in Sport`} color={getCategoryMeta("Sport").color} 
                    events={data.sport} icon={getCategoryMeta("Sport").icon} 
                  />
                </div>}
            </div>

            {data.didYouKnow?.text && <FunFactBanner text={data.didYouKnow.text} date={`${currentMonth} ${currentDay}`} year={data.didYouKnow.year || ""} variant="did-you-know" />}
            {!isDesktop && (
              <div className="block lg:hidden mt-8"><Sidebar {...data} {...data.sidebar} day={currentDay} month={currentMonth} hideDidYouKnow={true} militaryHistory={data.war} onEventClick={handleReadMore} /></div>
            )}
            {data.funFact?.text && <FunFactBanner text={data.funFact.text} date={`${currentMonth} ${currentDay}`} year={data.funFact.year} variant="fun-fact" />}
            {true && <QuotesFromTheGreats month={currentMonth} day={currentDay} dayQuote={data?.quote} dayQuotes={data?.quotes} />}
            <WeddingsAndDivorces weddings={data.weddings || []} divorces={data.divorces || []} />
          </div>
          {isDesktop && (
            <aside className="hidden lg:block pt-0 pl-4 border-l border-gray-100 dark:border-gray-800">
              <Sidebar {...data} {...data.sidebar} day={currentDay} month={currentMonth} militaryHistory={data.war} onEventClick={handleReadMore} />
            </aside>
          )}
        </div>
      </main>
      <Footer onNavigateLegal={handleNavigateLegal} />
    </div>
  );
};

const CultureSection: React.FC<{ month: string; day: string; title: string; events: HistoricalEvent[]; color: string; icon: React.ReactNode; onReadMore: (e: HistoricalEvent) => void; }> = ({ month, day, title, events, color, icon, onReadMore }) => {
  return (
    <div className="bg-white dark:bg-[#161b22] border border-[#eee] dark:border-gray-800 shadow-sm rounded-sm overflow-hidden mb-8" style={{ borderTopColor: color, borderTopWidth: '4px' }}>
      <div className="bg-[#f0f0f0] dark:bg-[#1a1f26] border-b border-[#eee] dark:border-gray-800 px-3.5 md:px-5 py-3 flex items-center justify-between transition-colors">
        <div className="flex items-center gap-3">
          <div style={{ color: color }}>{icon}</div>
          <h3 className="text-[20px] md:text-[26px] font-black uppercase tracking-tighter pt-1 text-[#1a1a1a] dark:text-gray-100">{title}</h3>
        </div>
      </div>
      <div className="px-2.5 py-3.5 md:p-5 space-y-3 md:space-y-4 w-full">
        {(events || []).slice(0, 6).map((event, idx) => {
            const parsed = extractFeaturedImageFromEvent(event);
            return (
              <div
                key={idx}
                className="pb-3 border-b border-gray-50 dark:border-gray-800 last:border-0 w-full"
              >
                <SmartEventRowWithReadMore
                  year={event.year}
                  text={parsed.cleanText}
                  onReadMore={() => onReadMore(event)}
                  readMoreHref={event.article?.urlSlug ? buildArticlePath(month, day, event.article.urlSlug) : undefined}
                />
              </div>
            );
        })}
      </div>
    </div>
  );
};

export default App;