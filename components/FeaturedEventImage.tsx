import React, { useState, useEffect, useRef, useCallback } from 'react';
import { HistoricalEvent } from '../types';
import { extractFeaturedImageFromEvent } from '../services/reportParser';
import { FEATURED_THUMB_WIDTH, normalizeFeaturedEventUrl } from '../services/imageUtils';

interface FeaturedEventImageProps {
  event: HistoricalEvent;
  onClick?: () => void;
}

const resolveWikimediaFilePath = (url: string): string | null => {
  const match = url.match(/upload\.wikimedia\.org\/wikipedia\/(?:commons|en)\/(?:thumb\/)?[a-f0-9]\/[a-f0-9]{2}\/([^/?#]+)/i);
  if (match && match[1]) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${match[1]}?width=500`;
  }
  const specialMatch = url.match(/commons\.wikimedia\.org\/wiki\/Special:FilePath\/([^/?#]+)$/i);
  if (specialMatch && specialMatch[1]) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${specialMatch[1]}?width=500`;
  }
  return null;
};

const extractWikipediaTitle = (wikiUrl: string | null): string | null => {
  if (!wikiUrl) return null;
  const match = wikiUrl.match(/wikipedia\.org\/wiki\/([^?#\s]+)/i);
  return match?.[1] ? match[1].trim() : null;
};

const FeaturedEventImage: React.FC<FeaturedEventImageProps> = ({ event, onClick }) => {
  const parsed = extractFeaturedImageFromEvent(event);
  const optimizedUrl = normalizeFeaturedEventUrl(parsed.imageUrl, FEATURED_THUMB_WIDTH);
  const [currentSrc, setCurrentSrc] = useState<string | null>(optimizedUrl);
  const [triedRawFallback, setTriedRawFallback] = useState<boolean>(false);
  const [triedFilePath, setTriedFilePath] = useState<boolean>(false);
  const [triedWikiPage, setTriedWikiPage] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const fitCaptionToSingleLine = useCallback(() => {
    const container = containerRef.current;
    const badge = badgeRef.current;
    if (!container || !badge) return;

    const baseSize = window.innerWidth >= 768 ? 20 : window.innerWidth >= 640 ? 17 : 14;
    badge.style.fontSize = `${baseSize}px`;

    const availableWidth = container.clientWidth - 16;
    if (availableWidth <= 40) return;

    if (badge.scrollWidth > availableWidth) {
      let scaled = Math.max(9, Math.floor((baseSize * availableWidth) / badge.scrollWidth));
      badge.style.fontSize = `${scaled}px`;
      while (badge.scrollWidth > availableWidth && scaled > 9) {
        scaled -= 0.5;
        badge.style.fontSize = `${scaled}px`;
      }
    }
  }, []);

  useEffect(() => {
    setCurrentSrc(normalizeFeaturedEventUrl(parsed.imageUrl, FEATURED_THUMB_WIDTH));
    setTriedRawFallback(false);
    setTriedFilePath(false);
    setTriedWikiPage(false);
    setImgError(false);
    setIsLoaded(false);
  }, [parsed.imageUrl, parsed.wikipediaPage]);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
      fitCaptionToSingleLine();
    }
  }, [currentSrc, fitCaptionToSingleLine]);

  useEffect(() => {
    fitCaptionToSingleLine();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', fitCaptionToSingleLine);
      return () => window.removeEventListener('resize', fitCaptionToSingleLine);
    }

    let rafId: number | null = null;
    let lastWidth = Math.round(container.getBoundingClientRect().width);
    const observer = new ResizeObserver((entries) => {
      const nextWidth = Math.round(
        entries[0]?.contentRect?.width ?? container.getBoundingClientRect().width
      );
      if (nextWidth === lastWidth) return;
      lastWidth = nextWidth;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        fitCaptionToSingleLine();
      });
    });
    observer.observe(container);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [fitCaptionToSingleLine, parsed.captionTitle, currentSrc]);

  if (!parsed.hasExplicitImage || !currentSrc || imgError) {
    return null;
  }

  const handleImageError = async () => {
    if (!triedRawFallback && parsed.imageUrl && parsed.imageUrl !== currentSrc) {
      setTriedRawFallback(true);
      setCurrentSrc(parsed.imageUrl);
      return;
    }

    if (!triedFilePath && currentSrc) {
      const filePathUrl = resolveWikimediaFilePath(currentSrc);
      if (filePathUrl && filePathUrl !== currentSrc) {
        setTriedFilePath(true);
        setCurrentSrc(filePathUrl);
        return;
      }
    }

    if (!triedWikiPage && parsed.wikipediaPage) {
      setTriedWikiPage(true);
      const wikiTitle = extractWikipediaTitle(parsed.wikipediaPage);
      if (wikiTitle) {
        try {
          const resp = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiTitle}`);
          if (resp.ok) {
            const data = await resp.json();
            const wikiImg = data?.originalimage?.source || data?.thumbnail?.source;
            if (wikiImg && wikiImg !== currentSrc) {
              setCurrentSrc(wikiImg);
              return;
            }
          }
        } catch {
          // Ignore network error and fall through to hide broken image
        }
      }
    }

    setImgError(true);
  };

  return (
    <div className="w-full text-left leading-none mt-2.5 md:mt-3.5 mb-0">
      <div
        ref={containerRef}
        onClick={onClick}
        style={{
          display: 'inline-block',
          verticalAlign: 'bottom',
          position: 'relative',
          maxWidth: '100%',
          borderRadius: '4px',
          overflow: 'hidden',
        }}
        className={`border border-gray-200 dark:border-gray-800 shadow-sm group/featured transition-colors ${
          !isLoaded ? 'min-w-[260px] sm:min-w-[380px] min-h-[200px] sm:min-h-[260px] bg-gray-100 dark:bg-[#1f242c]' : ''
        } ${
          onClick ? 'cursor-pointer' : ''
        }`}
      >
        <img
          ref={imgRef}
          src={currentSrc}
          alt={parsed.captionTitle}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          onLoad={() => {
            setIsLoaded(true);
            fitCaptionToSingleLine();
          }}
          onError={handleImageError}
          style={{
            display: 'block',
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
          }}
          className="max-w-full md:max-w-[660px] max-h-[260px] sm:max-h-[320px] md:max-h-[380px]"
        />

        {/* Single-Line Top-Left Caption Banner */}
        <div
          ref={badgeRef}
          className="absolute top-1.5 left-2 z-10 max-w-[calc(100%-16px)] whitespace-nowrap bg-black px-2.5 py-1 rounded-none text-white font-bold leading-tight tracking-tight shadow-md pointer-events-none select-none"
        >
          {parsed.captionTitle}
        </div>
      </div>
    </div>
  );
};

export default FeaturedEventImage;
