import React from 'react';

/**
 * Formats text to prevent orphan last words when needed.
 */
export function formatAntiOrphanText(rawText: string): { formatted: string; hasShortLastWord: boolean } {
  if (!rawText) return { formatted: '', hasShortLastWord: false };
  const trimmed = rawText.trim().replace(/\s+/g, ' ');
  return { formatted: trimmed, hasShortLastWord: false };
}

export function splitAntiOrphanTail(rawText: string): {
  leadingText: string;
  boundTail: string;
  hasShortLastWord: boolean;
} {
  if (!rawText) return { leadingText: '', boundTail: '', hasShortLastWord: false };
  const trimmed = rawText.trim().replace(/\s+/g, ' ');
  return { leadingText: '', boundTail: trimmed, hasShortLastWord: false };
}

export function applySmartAutoFitParagraph(_element: HTMLElement | null): void {
  // No-op: native continuous text nodes preserve translation order and cursive RTL ligatures.
}

const stripConflictingJustification = (className: string): string => {
  return className
    .replace(/\btext-justify\b/g, '')
    .replace(/\[text-align-last:[^\]]+\]/g, '')
    .replace(/\[text-justify:[^\]]+\]/g, '')
    .replace(/\[letter-spacing:[^\]]+\]/g, '')
    .replace(/\[word-spacing:[^\]]+\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

/**
 * Renders sidebar/card paragraphs as a single continuous text node (never split per word)
 * so machine translation (e.g., Google Translate to Arabic) translates complete sentences
 * in proper grammatical order without scrambling words or breaking RTL letter connections.
 */
export const SmartSidebarParagraph: React.FC<{
  text: string;
  yearPrefix?: string;
  prefixClassName?: string;
  className?: string;
}> = ({ text, yearPrefix, prefixClassName = '', className = '' }) => {
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');
  const safeClass = stripConflictingJustification(className);

  return (
    <p dir="auto" className={`${safeClass} text-start [text-wrap:pretty] hyphens-none`}>
      {yearPrefix && (
        <>
          <span dir="ltr" className={prefixClassName}>
            {yearPrefix}
          </span>{' '}
        </>
      )}
      <span>{cleanText}</span>
    </p>
  );
};

/**
 * Renders an event row as a continuous text node alongside its year badge and optional Read More button,
 * keeping full sentence integrity for Google Translate and clean LTR/RTL flow.
 */
export const SmartEventRowWithReadMore: React.FC<{
  year: string;
  text: string;
  onReadMore?: () => void;
  readMoreHref?: string;
}> = ({ year, text, onReadMore, readMoreHref }) => {
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');
  const readMoreClassName =
    'inline-flex items-center justify-center align-middle whitespace-nowrap ms-1 font-sans font-black uppercase bg-[#ffffff] dark:bg-[#21262d] text-[#0099ff] dark:text-[#0099ff] border border-gray-200 dark:border-gray-700 hover:border-[#0099ff] dark:hover:border-[#0099ff] active:translate-y-0.5 rounded-sm shadow-sm text-[10.5px] px-2 py-0.5 tracking-tight md:text-[15px] md:px-3.5 md:py-1 md:tracking-wide leading-none transition-all cursor-pointer select-none no-underline';

  return (
    <div
      dir="auto"
      className="w-full max-w-none text-[15px] md:text-[21px] leading-[1.55] md:leading-relaxed text-[#222] dark:text-gray-300 text-start [text-wrap:pretty] hyphens-none"
    >
      <span
        dir="ltr"
        className="font-bold text-[16.5px] md:text-[24px] text-[#0099ff] me-1.5 md:me-2.5 inline-block"
      >
        {year}
      </span>
      <span>{cleanText}</span>
      {onReadMore && (
        <>
          {' '}
          {readMoreHref ? (
            <a
              href={readMoreHref}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onReadMore();
              }}
              className={readMoreClassName}
            >
              Read More ›
            </a>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onReadMore();
              }}
              className={readMoreClassName}
            >
              Read More ›
            </button>
          )}
        </>
      )}
    </div>
  );
};

/**
 * Renders full article paragraphs cleanly with continuous text nodes so Google Translate
 * preserves exact sentence structure and Arabic typography stays properly connected.
 */
export const SmartArticleParagraph: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');

  return (
    <p
      dir="auto"
      className={`w-full max-w-none font-sans text-[15px] md:text-[21px] leading-[1.6] md:leading-relaxed text-[#222] dark:text-gray-300 text-start [text-wrap:pretty] hyphens-none selection:bg-[#0099ff]/20 ${className}`}
    >
      <span>{cleanText}</span>
    </p>
  );
};

/**
 * Heading component for article titles (h1) and section titles (h2) with auto RTL/LTR support.
 */
export const SmartArticleHeading: React.FC<{
  text: string;
  level?: 'h1' | 'h2';
  className?: string;
}> = ({ text, level = 'h1', className = '' }) => {
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');

  if (level === 'h2') {
    return (
      <h2
        dir="auto"
        className={`w-full font-sans text-[17px] md:text-[26px] font-bold md:font-extrabold leading-[1.35] text-[#0099ff] dark:text-[#38b6ff] normal-case text-start hyphens-none ${className}`}
      >
        <span>{cleanText}</span>
      </h2>
    );
  }

  const colonIndex = cleanText.indexOf(': ');
  const hasColonSplit = colonIndex > 0 && colonIndex < cleanText.length - 2;
  const headline = hasColonSplit ? cleanText.slice(0, colonIndex).trim() : cleanText;
  const subtitle = hasColonSplit ? cleanText.slice(colonIndex + 2).trim() : '';

  return (
    <h1
      dir="auto"
      className={`w-full text-start font-sans text-[24px] md:text-[32px] font-bold leading-[1.28] text-[#1a1a1a] dark:text-white antialiased ${className}`}
    >
      <span>{headline}</span>
      {subtitle && (
        <>
          <span className="md:hidden">: </span>
          <span className="inline md:block md:mt-1">{subtitle}</span>
        </>
      )}
    </h1>
  );
};
