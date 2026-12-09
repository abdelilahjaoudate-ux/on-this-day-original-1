import React, { useEffect, useLayoutEffect, useRef } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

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
    .replace(/\btext-(?:start|left|right|center|justify)\b/g, '')
    .replace(/\[text-align-last:[^\]]+\]/g, '')
    .replace(/\[text-justify:[^\]]+\]/g, '')
    .replace(/\[text-wrap:[^\]]+\]/g, '')
    .replace(/\[letter-spacing:[^\]]+\]/g, '')
    .replace(/\[word-spacing:[^\]]+\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

const measureLineWidths = (el: HTMLElement): number[] => {
  if (typeof document === 'undefined') return [];
  const range = document.createRange();
  range.selectNodeContents(el);
  const rawRects = Array.from(range.getClientRects()).filter(
    (r) => r.width >= 1 && r.height >= 1
  );
  if (rawRects.length === 0) return [];

  const lines: { midY: number; left: number; right: number }[] = [];
  for (const r of rawRects) {
    const midY = (r.top + r.bottom) / 2;
    const threshold = Math.max(6, r.height * 0.55);
    const existing = lines.find((l) => Math.abs(l.midY - midY) < threshold);
    if (existing) {
      existing.left = Math.min(existing.left, r.left);
      existing.right = Math.max(existing.right, r.right);
    } else {
      lines.push({ midY, left: r.left, right: r.right });
    }
  }
  return lines.map((l) => l.right - l.left);
};

const isReadMoreOnOwnLine = (el: HTMLElement): boolean => {
  if (typeof document === 'undefined') return false;
  const readMoreEl = el.querySelector<HTMLElement>('[data-read-more="true"]');
  const textSpanEl = el.querySelector<HTMLElement>('[data-row-text="true"]');
  if (!readMoreEl || !textSpanEl || !textSpanEl.textContent?.trim()) return false;

  const r = document.createRange();
  r.selectNodeContents(textSpanEl);
  const textRects = Array.from(r.getClientRects()).filter(
    (rect) => rect.width >= 1 && rect.height >= 1
  );
  if (textRects.length === 0) return false;

  const lastTextRect = textRects[textRects.length - 1];
  const rmRect = readMoreEl.getBoundingClientRect();
  if (rmRect.width < 1 || rmRect.height < 1) return false;

  const lastTextMidY = (lastTextRect.top + lastTextRect.bottom) / 2;
  const rmMidY = (rmRect.top + rmRect.bottom) / 2;
  return Math.abs(lastTextMidY - rmMidY) > Math.max(6, rmRect.height * 0.55);
};

const clearBalanceStyles = (el: HTMLElement, yearEl?: HTMLElement | null): void => {
  el.style.paddingInlineEnd = '';
  el.style.fontSize = '';
  el.style.textAlign = '';
  el.style.textWrap = '';
  el.style.hyphens = '';
  (el.style as CSSStyleDeclaration & { hyphenateLimitChars?: string }).hyphenateLimitChars = '';
  if (yearEl) {
    yearEl.style.fontSize = '';
  }
};

const balanceParagraphLines = (el: HTMLElement | null, mobileJustifyOnly = false): void => {
  if (!el || typeof window === 'undefined') return;

  const yearEl = el.querySelector<HTMLElement>('[data-year-badge="true"]');
  clearBalanceStyles(el, yearEl);

  const totalWidth = el.getBoundingClientRect().width;
  if (totalWidth < 120) return;

  const computed = window.getComputedStyle(el);
  const basePx = parseFloat(computed.fontSize);
  if (!basePx || isNaN(basePx)) return;

  const baseYearPx = yearEl ? parseFloat(window.getComputedStyle(yearEl).fontSize) : 0;
  const hasReadMore = !!el.querySelector('[data-read-more="true"]');

  // Desktop (>=768px) for event rows: keep natural start alignment, only rescue if Read More sits alone.
  if (mobileJustifyOnly && window.innerWidth >= 768) {
    if (!hasReadMore || !isReadMoreOnOwnLine(el)) {
      return;
    }

    const desktopDeltas = [-0.35, 0.35, -0.7, 0.7, -1.05, 1.05, -1.4, -1.75];
    for (const d of desktopDeltas) {
      const candidatePx = basePx + d;
      for (const wrapMode of ['pretty', 'wrap'] as const) {
        el.style.fontSize = `${candidatePx.toFixed(2)}px`;
        el.style.textWrap = wrapMode;
        if (yearEl && baseYearPx > 0) {
          yearEl.style.fontSize = `${(baseYearPx * (candidatePx / basePx)).toFixed(2)}px`;
        }
        if (!isReadMoreOnOwnLine(el)) {
          return;
        }
      }
    }

    // Fallback on desktop: gently wrap the final word down onto the last line with Read More
    el.style.fontSize = '';
    el.style.textWrap = 'wrap';
    if (yearEl) yearEl.style.fontSize = '';
    const maxDesktopPad = Math.min(220, Math.round(totalWidth * 0.28));
    for (let pad = 28; pad <= maxDesktopPad; pad += 28) {
      el.style.paddingInlineEnd = `${pad}px`;
      if (!isReadMoreOnOwnLine(el)) {
        return;
      }
    }
    el.style.paddingInlineEnd = '';
    el.style.textWrap = '';
    return;
  }

  const isRtl =
    computed.direction === 'rtl' || /[\u0600-\u06FF\u0590-\u05FF]/.test(el.textContent || '');

  // Evaluate natural (unjustified) line widths to bound how much extra space
  // text-align: justify would add between words on each non-final line.
  const evaluateCandidate = (
    fontPx: number,
    wrapMode: 'pretty' | 'wrap',
    hyphenMode: 'none' | 'auto',
    padEnd = 0
  ) => {
    const isScaled = Math.abs(fontPx - basePx) > 0.05;
    el.style.fontSize = isScaled ? `${fontPx.toFixed(2)}px` : '';
    if (yearEl && baseYearPx > 0) {
      yearEl.style.fontSize = isScaled
        ? `${(baseYearPx * (fontPx / basePx)).toFixed(2)}px`
        : '';
    }
    el.style.paddingInlineEnd = padEnd > 0 ? `${padEnd}px` : '';
    el.style.textAlign = 'start';
    el.style.textWrap = wrapMode;
    el.style.hyphens = hyphenMode;
    if (hyphenMode === 'auto') {
      (el.style as CSSStyleDeclaration & { hyphenateLimitChars?: string }).hyphenateLimitChars = '9 4 4';
    } else {
      (el.style as CSSStyleDeclaration & { hyphenateLimitChars?: string }).hyphenateLimitChars = '';
    }

    const effectiveWidth = Math.max(80, totalWidth - padEnd);
    const widths = measureLineWidths(el);
    const count = widths.length;
    const readMoreAlone = hasReadMore ? isReadMoreOnOwnLine(el) : false;

    if (count <= 1) {
      return { count, worstExtraSpace: 0, lastRatio: 1, readMoreAlone, fontPx, wrapMode, hyphenMode, padEnd };
    }

    let worstExtraSpace = 0;
    const avgWordSpan = Math.max(36, fontPx * 3.5);
    for (let i = 0; i < count - 1; i++) {
      const slack = Math.max(0, effectiveWidth - widths[i]);
      const estSpaces = Math.max(1, Math.round(widths[i] / avgWordSpan) - 1);
      const extraPerSpace = slack / estSpaces;
      if (extraPerSpace > worstExtraSpace) {
        worstExtraSpace = extraPerSpace;
      }
    }

    const lastRatio = widths[count - 1] / effectiveWidth;
    return { count, worstExtraSpace, lastRatio, readMoreAlone, fontPx, wrapMode, hyphenMode, padEnd };
  };

  const minPx = Math.max(12.8, basePx - 1.7);
  const maxPx = basePx + 1.05;
  const rawDeltas = [0, -0.35, 0.35, -0.7, 0.7, -1.05, 1.05, -1.4, -1.7];
  const fontCandidates = Array.from(
    new Set(rawDeltas.map((d) => Number(Math.min(maxPx, Math.max(minPx, basePx + d)).toFixed(2))))
  );

  let best: ReturnType<typeof evaluateCandidate> | null = null;
  let bestScore = Infinity;

  const scoreCandidate = (res: ReturnType<typeof evaluateCandidate>) => {
    const readMorePenalty = res.readMoreAlone ? 1000 : 0;
    const gapPenalty = res.worstExtraSpace > 7 ? res.worstExtraSpace * 4 : res.worstExtraSpace;
    const orphanPenalty = res.lastRatio < 0.24 ? 7 : 0;
    const shrinkPenalty = Math.abs(basePx - res.fontPx) * 1.4;
    const hyphenPenalty = res.hyphenMode === 'auto' ? 4.5 : 0;
    const wrapPenalty = res.wrapMode === 'wrap' ? 0.5 : 0;
    const padPenalty = res.padEnd * 0.35;
    return readMorePenalty + gapPenalty + orphanPenalty + shrinkPenalty + hyphenPenalty + wrapPenalty + padPenalty;
  };

  // Pass 1: No hyphenation — try tiny font adjustments + wrap/pretty modes
  for (const fontPx of fontCandidates) {
    for (const wrapMode of ['pretty', 'wrap'] as const) {
      const res = evaluateCandidate(fontPx, wrapMode, 'none');
      const score = scoreCandidate(res);
      if (score < bestScore) {
        bestScore = score;
        best = res;
      }
      if (
        !res.readMoreAlone &&
        res.worstExtraSpace <= 5.8 &&
        res.lastRatio >= 0.25 &&
        Math.abs(basePx - fontPx) <= 0.85
      ) {
        break;
      }
    }
    if (best && !best.readMoreAlone && best.worstExtraSpace <= 5.8 && best.lastRatio >= 0.25) {
      break;
    }
  }

  // Pass 2: If even after micro-sizing a line still stretches > 7.5px per space (LTR only)
  // or Read More is still stranded alone, allow 9+ letter soft hyphenation.
  if (!isRtl && (!best || best.readMoreAlone || best.worstExtraSpace > 7.5)) {
    for (const fontPx of fontCandidates) {
      for (const wrapMode of ['pretty', 'wrap'] as const) {
        const res = evaluateCandidate(fontPx, wrapMode, 'auto');
        const score = scoreCandidate(res);
        if (score < bestScore) {
          bestScore = score;
          best = res;
        }
      }
    }
  }

  // Pass 3: Guaranteed Read More non-orphan fallback if Read More was still alone on its own line
  if (hasReadMore && (!best || best.readMoreAlone)) {
    const maxMobilePad = Math.min(140, Math.round(totalWidth * 0.36));
    for (let pad = 16; pad <= maxMobilePad; pad += 16) {
      for (const wrapMode of ['wrap', 'pretty'] as const) {
        const res = evaluateCandidate(basePx, wrapMode, !isRtl ? 'auto' : 'none', pad);
        const score = scoreCandidate(res);
        if (score < bestScore) {
          bestScore = score;
          best = res;
        }
      }
      if (best && !best.readMoreAlone) break;
    }
  }

  if (!best) return;

  const finalScaled = Math.abs(best.fontPx - basePx) > 0.05;
  el.style.fontSize = finalScaled ? `${best.fontPx.toFixed(2)}px` : '';
  if (yearEl && baseYearPx > 0) {
    yearEl.style.fontSize = finalScaled
      ? `${(baseYearPx * (best.fontPx / basePx)).toFixed(2)}px`
      : '';
  }
  el.style.paddingInlineEnd = best.padEnd > 0 ? `${best.padEnd}px` : '';
  el.style.textWrap = best.wrapMode;
  el.style.hyphens = best.hyphenMode;
  if (best.hyphenMode === 'auto') {
    (el.style as CSSStyleDeclaration & { hyphenateLimitChars?: string }).hyphenateLimitChars = '9 4 4';
  } else {
    (el.style as CSSStyleDeclaration & { hyphenateLimitChars?: string }).hyphenateLimitChars = '';
  }
  el.style.textAlign = 'justify';
  if (hasReadMore && isReadMoreOnOwnLine(el)) {
    el.style.textWrap = 'wrap';
    if (isReadMoreOnOwnLine(el)) {
      const maxFallbackPad = Math.min(140, Math.round(totalWidth * 0.36));
      for (let pad = Math.max(16, best.padEnd + 16); pad <= maxFallbackPad; pad += 16) {
        el.style.paddingInlineEnd = `${pad}px`;
        if (!isReadMoreOnOwnLine(el)) break;
      }
    }
  }
};

const useBalancedJustification = (
  ref: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  mobileJustifyOnly: boolean,
  depsKey: string
) => {
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!enabled) {
      const yearEl = el.querySelector<HTMLElement>('[data-year-badge="true"]');
      clearBalanceStyles(el, yearEl);
      return;
    }

    let rafId = 0;
    let lastWidth = Math.round(el.getBoundingClientRect().width);
    let cancelled = false;

    const runBalance = () => {
      if (cancelled) return;
      balanceParagraphLines(el, mobileJustifyOnly);
    };

    runBalance();

    if (typeof document !== 'undefined' && 'fonts' in document && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(runBalance);
        }
      }).catch(() => {});
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        const nextWidth = Math.round(el.getBoundingClientRect().width);
        if (Math.abs(nextWidth - lastWidth) >= 2) {
          lastWidth = nextWidth;
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(runBalance);
        }
      });
      resizeObserver.observe(el);
    }

    let mutationObserver: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(() => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(runBalance);
      });
      mutationObserver.observe(el, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [enabled, mobileJustifyOnly, depsKey]);
};

/**
 * Renders sidebar/card paragraphs as a single continuous text node (never split per word)
 * so machine translation (e.g., Google Translate to Arabic) translates complete sentences
 * in proper grammatical order without scrambling words or breaking RTL letter connections,
 * while preventing excessive word spacing under justification.
 */
export const SmartSidebarParagraph: React.FC<{
  text: string;
  yearPrefix?: string;
  prefixClassName?: string;
  className?: string;
  balanceLines?: boolean;
}> = ({ text, yearPrefix, prefixClassName = '', className = '', balanceLines = false }) => {
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');
  const safeClass = stripConflictingJustification(className);
  const pRef = useRef<HTMLParagraphElement | null>(null);

  useBalancedJustification(pRef, balanceLines, false, `${cleanText}|${yearPrefix || ''}`);

  return (
    <p
      ref={pRef}
      dir="auto"
      className={`${safeClass} ${
        balanceLines
          ? 'text-justify [text-justify:inter-word] [text-wrap:pretty] hyphens-none'
          : 'text-start [text-wrap:pretty] hyphens-none'
      }`}
    >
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
 * Ensures Read More never sits alone on its own line, and on mobile (<768px) uses
 * anti-overspacing justified alignment to fill all available card width cleanly.
 */
export const SmartEventRowWithReadMore: React.FC<{
  year: string;
  text: string;
  onReadMore?: () => void;
  readMoreHref?: string;
}> = ({ year, text, onReadMore, readMoreHref }) => {
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');
  const rowRef = useRef<HTMLDivElement | null>(null);

  useBalancedJustification(rowRef, true, true, `${year}|${cleanText}|${onReadMore ? 1 : 0}`);

  const readMoreClassName =
    'inline-flex items-center justify-center align-middle whitespace-nowrap ms-1 font-sans font-black uppercase bg-[#ffffff] dark:bg-[#21262d] text-[#0099ff] dark:text-[#0099ff] border border-gray-200 dark:border-gray-700 hover:border-[#0099ff] dark:hover:border-[#0099ff] active:translate-y-0.5 rounded-sm shadow-sm text-[10.5px] px-2 py-0.5 tracking-tight md:text-[15px] md:px-3.5 md:py-1 md:tracking-wide leading-none transition-all cursor-pointer select-none no-underline';

  return (
    <div
      ref={rowRef}
      dir="auto"
      className="w-full max-w-none text-[15px] md:text-[21px] leading-[1.55] md:leading-relaxed text-[#222] dark:text-gray-300 max-md:text-justify max-md:[text-justify:inter-word] md:text-start [text-wrap:pretty] hyphens-none"
    >
      <span
        dir="ltr"
        data-year-badge="true"
        className="font-bold text-[16.5px] md:text-[24px] text-[#0099ff] me-1.5 md:me-2.5 inline-block"
      >
        {year}
      </span>
      <span data-row-text="true">{cleanText}</span>
      {onReadMore && (
        <>
          {' '}
          {readMoreHref ? (
            <a
              href={readMoreHref}
              data-read-more="true"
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
              data-read-more="true"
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
