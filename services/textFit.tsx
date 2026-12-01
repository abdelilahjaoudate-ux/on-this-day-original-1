import React, { useEffect, useRef } from 'react';

/**
 * Formats text to prevent orphan last words:
 * - Replaces the space between the last two words with a non-breaking space (\u00A0).
 * - If the very last word is short (4 characters or fewer, e.g. "it.", "day.", "out.", "war."),
 *   binds the last THREE words together with non-breaking spaces (\u00A0) and flags for micro-tightening.
 */
export function formatAntiOrphanText(rawText: string): { formatted: string; hasShortLastWord: boolean } {
  if (!rawText) return { formatted: '', hasShortLastWord: false };
  const trimmed = rawText.trim().replace(/\s+/g, ' ');
  const words = trimmed.split(' ');
  if (words.length < 2) {
    return { formatted: trimmed, hasShortLastWord: false };
  }

  const lastWord = words[words.length - 1];
  const isShortLast = lastWord.length <= 4;

  if (isShortLast && words.length >= 3) {
    const head = words.slice(0, -3).join(' ');
    const tail = `${words[words.length - 3]}\u00A0${words[words.length - 2]}\u00A0${lastWord}`;
    return {
      formatted: head ? `${head} ${tail}` : tail,
      hasShortLastWord: true,
    };
  }

  const head = words.slice(0, -2).join(' ');
  const tail = `${words[words.length - 2]}\u00A0${lastWord}`;
  return {
    formatted: head ? `${head} ${tail}` : tail,
    hasShortLastWord: isShortLast,
  };
}

/**
 * Splits text so the last 2 (or 3 if short) words stay bound together,
 * returning [leadingPart, boundTailPart] for components that append an inline button after the last word.
 */
export function splitAntiOrphanTail(rawText: string): {
  leadingText: string;
  boundTail: string;
  hasShortLastWord: boolean;
} {
  if (!rawText) return { leadingText: '', boundTail: '', hasShortLastWord: false };
  const trimmed = rawText.trim().replace(/\s+/g, ' ');
  const words = trimmed.split(' ');
  if (words.length === 1) {
    return { leadingText: '', boundTail: words[0], hasShortLastWord: words[0].length <= 4 };
  }

  const lastWord = words[words.length - 1];
  const isShortLast = lastWord.length <= 4;

  if (isShortLast && words.length >= 3) {
    return {
      leadingText: words.slice(0, -3).join(' '),
      boundTail: `${words[words.length - 3]}\u00A0${words[words.length - 2]}\u00A0${lastWord}`,
      hasShortLastWord: true,
    };
  }

  return {
    leadingText: words.slice(0, -2).join(' '),
    boundTail: `${words[words.length - 2]}\u00A0${lastWord}`,
    hasShortLastWord: isShortLast,
  };
}

interface SpacingCandidate {
  ls: number;
  ws: number;
  penalty: number;
}

const SPACING_CANDIDATES: SpacingCandidate[] = [
  { ls: -0.25, ws: -0.5, penalty: 0 },
  { ls: -0.30, ws: -0.65, penalty: 0.001 },
  { ls: -0.35, ws: -0.80, penalty: 0.002 },
  { ls: -0.40, ws: -0.95, penalty: 0.003 },
  { ls: -0.45, ws: -1.10, penalty: 0.004 },
  { ls: -0.50, ws: -1.25, penalty: 0.005 },
  { ls: -0.55, ws: -1.40, penalty: 0.006 },
  { ls: -0.60, ws: -1.55, penalty: 0.007 },
  { ls: -0.65, ws: -1.70, penalty: 0.008 },
  { ls: -0.70, ws: -1.85, penalty: 0.009 },
  { ls: -0.75, ws: -2.00, penalty: 0.010 },
  { ls: -0.18, ws: -0.35, penalty: 0.002 },
  { ls: -0.10, ws: -0.20, penalty: 0.004 },
  { ls: -0.02, ws: -0.05, penalty: 0.006 },
  { ls: 0.06, ws: 0.10, penalty: 0.008 },
  { ls: 0.14, ws: 0.25, penalty: 0.010 },
  { ls: 0.22, ws: 0.40, penalty: 0.012 },
];

interface VisualLineGroup {
  top: number;
  right: number;
  words: HTMLSpanElement[];
  charCount: number;
}

function groupWordElementsByLine(
  container: HTMLElement,
  wordElements: (HTMLSpanElement | null)[],
  tailElement?: HTMLElement | null
): { lines: VisualLineGroup[]; containerLeft: number; containerWidth: number; tailSameLine: boolean } {
  const prevAlign = container.style.textAlign;
  container.style.textAlign = 'left';

  const cRect = container.getBoundingClientRect();
  const lines: VisualLineGroup[] = [];

  for (const el of wordElements) {
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const chars = (el.textContent || '').length;

    const existing = lines.find((l) => Math.abs(l.top - r.top) <= 6);
    if (existing) {
      existing.right = Math.max(existing.right, r.right);
      existing.words.push(el);
      existing.charCount += chars;
    } else {
      lines.push({
        top: r.top,
        right: r.right,
        words: [el],
        charCount: chars,
      });
    }
  }

  lines.sort((a, b) => a.top - b.top);

  let tailSameLine = true;
  if (tailElement && lines.length > 0) {
    const tailRect = tailElement.getBoundingClientRect();
    const lastLine = lines[lines.length - 1];
    if (tailRect.width > 0 && tailRect.height > 0) {
      const lastWordEl = lastLine.words[lastLine.words.length - 1];
      const lastWordRect = lastWordEl ? lastWordEl.getBoundingClientRect() : null;
      const refCenterY = lastWordRect
        ? lastWordRect.top + lastWordRect.height / 2
        : lastLine.top;
      const tailCenterY = tailRect.top + tailRect.height / 2;
      tailSameLine = Math.abs(tailCenterY - refCenterY) <= 14;
      if (tailSameLine) {
        lastLine.right = Math.max(lastLine.right, tailRect.right);
      }
    }
  }

  container.style.textAlign = prevAlign;

  return {
    lines,
    containerLeft: cRect.left,
    containerWidth: cRect.width,
    tailSameLine,
  };
}

function applyPerLineMicroFill(
  container: HTMLElement,
  wordElements: (HTMLSpanElement | null)[],
  baseLs: number
): void {
  const { lines, containerLeft, containerWidth } = groupWordElementsByLine(
    container,
    wordElements
  );
  if (lines.length <= 1 || containerWidth <= 0) return;

  for (let i = 0; i < lines.length - 1; i++) {
    const line = lines[i];
    const naturalWidth = Math.max(0, line.right - containerLeft);
    const ratio = naturalWidth / containerWidth;

    // If this specific non-last line is naturally underfilled (< 91.5%),
    // distribute part of the shortfall into the characters on this line
    // so CSS text-align: justify never creates wide gaps between words.
    if (ratio < 0.915 && line.charCount > 4 && line.words.length > 1) {
      const targetWidth = 0.935 * containerWidth;
      const deficitPx = Math.max(0, targetWidth - naturalWidth);
      const maxExtra = Math.max(0.75, 0.85 - baseLs);
      let extraLs = Math.min(maxExtra, deficitPx / line.charCount);

      const firstWord = line.words[0];
      const lastWord = line.words[line.words.length - 1];

      for (const w of line.words) {
        w.style.letterSpacing = `${(baseLs + extraLs).toFixed(2)}px`;
      }

      // Verify the last word on this line did not wrap to the next line
      const firstTop = firstWord.getBoundingClientRect().top;
      const lastTop = lastWord.getBoundingClientRect().top;
      if (Math.abs(lastTop - firstTop) > 6) {
        extraLs = extraLs * 0.45;
        for (const w of line.words) {
          w.style.letterSpacing = `${(baseLs + extraLs).toFixed(2)}px`;
        }
        if (
          Math.abs(
            lastWord.getBoundingClientRect().top -
              firstWord.getBoundingClientRect().top
          ) > 6
        ) {
          for (const w of line.words) {
            w.style.letterSpacing = '';
          }
        }
      }
    }
  }
}

function fitWordSpansInContainer(
  container: HTMLElement | null,
  wordElements: (HTMLSpanElement | null)[],
  tailElement?: HTMLElement | null
): void {
  if (!container) return;

  for (const el of wordElements) {
    if (el) el.style.letterSpacing = '';
  }

  container.style.letterSpacing = '-0.25px';
  container.style.wordSpacing = '-0.5px';

  const measureCurrent = () => {
    const { lines, containerLeft, containerWidth, tailSameLine } = groupWordElementsByLine(
      container,
      wordElements,
      tailElement
    );
    if (lines.length <= 1 || containerWidth <= 0) {
      return {
        minNonLastRatio: 1,
        lastLineRatio: 1,
        lastLineWordCount: lines[0]?.words.length ?? 0,
        lineCount: lines.length,
        tailSameLine,
      };
    }
    let minNonLastRatio = 1;
    for (let i = 0; i < lines.length - 1; i++) {
      const w = Math.max(0, lines[i].right - containerLeft);
      const r = w / containerWidth;
      if (r < minNonLastRatio) minNonLastRatio = r;
    }
    const lastLine = lines[lines.length - 1];
    const lastW = Math.max(0, lastLine.right - containerLeft);
    return {
      minNonLastRatio,
      lastLineRatio: lastW / containerWidth,
      lastLineWordCount: lastLine.words.length,
      lineCount: lines.length,
      tailSameLine,
    };
  };

  const scoreMeasure = (m: ReturnType<typeof measureCurrent>, penalty: number) => {
    const orphanPenalty =
      (m.lastLineRatio < 0.14 ? 0.08 : 0) +
      (tailElement && m.lastLineWordCount <= 1 ? 0.04 : 0) +
      (!m.tailSameLine ? 1.0 : 0) +
      (m.lastLineRatio > 1.005 ? 0.5 : 0);
    return m.minNonLastRatio - orphanPenalty - penalty;
  };

  const base = measureCurrent();
  if (base.lineCount <= 1 && base.tailSameLine && base.lastLineRatio <= 1.005) return;

  let bestCandidate = SPACING_CANDIDATES[0];
  let bestScore = scoreMeasure(base, 0);

  if (
    !(
      base.minNonLastRatio >= 0.915 &&
      base.lastLineRatio >= 0.15 &&
      base.lastLineRatio <= 1.005 &&
      base.tailSameLine &&
      (!tailElement || base.lastLineWordCount > 1)
    )
  ) {
    for (let i = 1; i < SPACING_CANDIDATES.length; i++) {
      const candidate = SPACING_CANDIDATES[i];
      container.style.letterSpacing = `${candidate.ls}px`;
      container.style.wordSpacing = `${candidate.ws}px`;

      const m = measureCurrent();
      const score = scoreMeasure(m, candidate.penalty);

      if (score > bestScore) {
        bestScore = score;
        bestCandidate = candidate;
      }

      if (
        m.minNonLastRatio >= 0.92 &&
        m.lastLineRatio >= 0.16 &&
        m.lastLineRatio <= 1.005 &&
        m.tailSameLine &&
        (!tailElement || m.lastLineWordCount > 1)
      ) {
        break;
      }
    }
  }

  container.style.letterSpacing = `${bestCandidate.ls}px`;
  container.style.wordSpacing = `${bestCandidate.ws}px`;

  // Stage 2: For any individual non-last line that is still < 91.5% natural width
  // (e.g. right before a long word like "Massachusetts", "Eindhoven,", or "defenders,"),
  // apply subtle per-line character-spacing fill so word gaps never stretch wide.
  applyPerLineMicroFill(container, wordElements, bestCandidate.ls);
}

export function applySmartAutoFitParagraph(element: HTMLElement | null): void {
  if (!element) return;
}

function observeWidthResize(
  element: HTMLElement,
  onResize: () => void
): () => void {
  let cancelled = false;
  let rafId: number | null = null;
  let lastWidth = Math.round(element.getBoundingClientRect().width);

  const scheduleRun = () => {
    if (cancelled) return;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      if (!cancelled) onResize();
    });
  };

  let ro: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver((entries) => {
      const nextWidth = Math.round(
        entries[0]?.contentRect?.width ?? element.getBoundingClientRect().width
      );
      if (nextWidth === lastWidth) return;
      lastWidth = nextWidth;
      scheduleRun();
    });
    ro.observe(element);
  }

  const handleWindowResize = () => {
    const nextWidth = Math.round(element.getBoundingClientRect().width);
    if (nextWidth === lastWidth) return;
    lastWidth = nextWidth;
    scheduleRun();
  };

  window.addEventListener('resize', handleWindowResize);
  return () => {
    cancelled = true;
    if (rafId !== null) cancelAnimationFrame(rafId);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', handleWindowResize);
  };
}

/**
 * Reusable React component for sidebar/card justified paragraphs that eliminates
 * wide inter-word gaps caused by long words wrapping to the next line.
 */
export const SmartSidebarParagraph: React.FC<{
  text: string;
  yearPrefix?: string;
  prefixClassName?: string;
  className?: string;
}> = ({ text, yearPrefix, prefixClassName = '', className = '' }) => {
  const pRef = useRef<HTMLParagraphElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');
  const words = cleanText ? cleanText.split(' ') : [];
  wordRefs.current.length = (yearPrefix ? 1 : 0) + words.length;

  useEffect(() => {
    const pEl = pRef.current;
    if (!pEl) return;

    const runFit = () => fitWordSpansInContainer(pEl, wordRefs.current);
    runFit();

    let cancelled = false;
    if (typeof document !== 'undefined' && (document as any).fonts?.ready) {
      (document as any).fonts.ready
        .then(() => {
          if (!cancelled) requestAnimationFrame(() => !cancelled && runFit());
        })
        .catch(() => {});
    }

    const cleanupResize = observeWidthResize(pEl, runFit);
    return () => {
      cancelled = true;
      cleanupResize();
    };
  }, [cleanText, yearPrefix]);

  return (
    <p ref={pRef} className={className}>
      {yearPrefix && (
        <>
          <span
            ref={(el) => {
              wordRefs.current[0] = el;
            }}
            className={prefixClassName}
          >
            {yearPrefix}
          </span>{' '}
        </>
      )}
      {words.map((word, idx) => {
        const refIdx = yearPrefix ? idx + 1 : idx;
        return (
          <React.Fragment key={idx}>
            <span
              ref={(el) => {
                wordRefs.current[refIdx] = el;
              }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </p>
  );
};

/**
 * Ensures every line is flush left & right (equal length) without stretching
 * characters or changing font size.
 */
export const SmartEventRowWithReadMore: React.FC<{
  year: string;
  text: string;
  onReadMore?: () => void;
}> = ({ year, text, onReadMore }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const cleanText = (text || '').trim().replace(/\s+/g, ' ');
  const words = cleanText ? cleanText.split(' ') : [];
  wordRefs.current.length = 1 + words.length;

  useEffect(() => {
    const runFit = () => {
      if (!containerRef.current) return;
      fitWordSpansInContainer(containerRef.current, wordRefs.current, buttonRef.current);
    };

    runFit();

    const containerEl = containerRef.current;
    if (!containerEl) return;

    let cancelled = false;
    if (typeof document !== 'undefined' && (document as any).fonts?.ready) {
      (document as any).fonts.ready
        .then(() => {
          if (!cancelled) requestAnimationFrame(() => !cancelled && runFit());
        })
        .catch(() => {});
    }

    const cleanupResize = observeWidthResize(containerEl, runFit);
    return () => {
      cancelled = true;
      cleanupResize();
    };
  }, [year, cleanText, Boolean(onReadMore)]);

  const hasInlineButton = Boolean(onReadMore && words.length > 0);
  const leadingWords = hasInlineButton ? words.slice(0, -1) : words;
  const lastWord = hasInlineButton ? words[words.length - 1] : '';

  return (
    <div
      ref={containerRef}
      className="w-full max-w-none text-[15px] md:text-[21px] leading-[1.48] md:leading-relaxed text-[#222] dark:text-gray-300 text-justify [text-align-last:left] [text-justify:inter-character] [letter-spacing:-0.25px] [word-spacing:-0.5px] hyphens-none"
    >
      <span
        ref={(el) => {
          wordRefs.current[0] = el;
        }}
        className="font-bold text-[16.5px] md:text-[24px] text-[#0099ff] mr-1.5 md:mr-2.5 inline"
      >
        {year}
      </span>
      {leadingWords.map((word, idx) => (
        <React.Fragment key={idx}>
          <span
            ref={(el) => {
              wordRefs.current[idx + 1] = el;
            }}
          >
            {word}
          </span>
          {idx < leadingWords.length - 1 || hasInlineButton ? ' ' : ''}
        </React.Fragment>
      ))}
      {hasInlineButton && onReadMore && (
        <span className="whitespace-nowrap inline">
          <span
            ref={(el) => {
              wordRefs.current[words.length] = el;
            }}
          >
            {lastWord}
          </span>
          <button
            ref={buttonRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onReadMore();
            }}
            className="inline-flex items-center justify-center align-middle whitespace-nowrap ml-1 font-sans font-black uppercase bg-[#ffffff] dark:bg-[#21262d] text-[#0099ff] dark:text-[#0099ff] border border-gray-200 dark:border-gray-700 hover:border-[#0099ff] dark:hover:border-[#0099ff] active:translate-y-0.5 rounded-sm shadow-sm text-[10.5px] px-2 py-0.5 tracking-tight md:text-[15px] md:px-3.5 md:py-1 md:tracking-wide leading-none transition-all cursor-pointer [word-spacing:normal] select-none"
          >
            Read More ›
          </button>
        </span>
      )}
    </div>
  );
};

/**
 * Renders full article paragraphs (inside Read More view) with the exact same
 * font family, font size, line height, and flush left/right justified block
 * alignment as the main event list, without altering font size.
 */
export const SmartArticleParagraph: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const pRef = useRef<HTMLParagraphElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');
  const words = cleanText ? cleanText.split(' ') : [];
  wordRefs.current.length = words.length;

  useEffect(() => {
    const pEl = pRef.current;
    if (!pEl) return;

    const runFit = () => fitWordSpansInContainer(pEl, wordRefs.current);
    runFit();

    let cancelled = false;
    if (typeof document !== 'undefined' && (document as any).fonts?.ready) {
      (document as any).fonts.ready
        .then(() => {
          if (!cancelled) requestAnimationFrame(() => !cancelled && runFit());
        })
        .catch(() => {});
    }

    const cleanupResize = observeWidthResize(pEl, runFit);
    return () => {
      cancelled = true;
      cleanupResize();
    };
  }, [cleanText]);

  return (
    <p
      ref={pRef}
      className={`w-full max-w-none font-sans text-[15px] md:text-[21px] leading-[1.48] md:leading-relaxed text-[#222] dark:text-gray-300 text-justify [text-align-last:left] [text-justify:inter-character] [letter-spacing:-0.25px] [word-spacing:-0.5px] hyphens-none selection:bg-[#0099ff]/20 ${className}`}
    >
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <span
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </p>
  );
};

/**
 * Smart heading component for article main title (h1) and section titles (h2)
 * so multi-line headings fill lines evenly without awkward gaps or stretched letters.
 */
export const SmartArticleHeading: React.FC<{
  text: string;
  level?: 'h1' | 'h2';
  className?: string;
}> = ({ text, level = 'h1', className = '' }) => {
  const hRef = useRef<HTMLHeadingElement | null>(null);
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const cleanText = (text || '').trim().replace(/\s+/g, ' ');

  useEffect(() => {
    const hEl = hRef.current;
    const spanEl = spanRef.current;
    if (!hEl || !spanEl) return;

    const getMetrics = () => {
      const cRect = hEl.getBoundingClientRect();
      const rects = Array.from<DOMRect>(spanEl.getClientRects()).filter((r) => r.width > 2 && r.height > 2);
      if (rects.length === 0 || cRect.width <= 0) return { lineCount: 1, minR: 1 };

      const lineGroups: { top: number; maxRight: number }[] = [];
      for (const r of rects) {
        const existing = lineGroups.find((g) => Math.abs(g.top - r.top) < 8);
        if (existing) {
          if (r.right > existing.maxRight) existing.maxRight = r.right;
        } else {
          lineGroups.push({ top: r.top, maxRight: r.right });
        }
      }
      lineGroups.sort((a, b) => a.top - b.top);

      if (lineGroups.length < 2) return { lineCount: 1, minR: 1 };

      let minR = 1;
      for (let i = 0; i < lineGroups.length - 1; i++) {
        const r = (lineGroups[i].maxRight - cRect.left) / cRect.width;
        if (r < minR) minR = r;
      }
      return { lineCount: lineGroups.length, minR };
    };

    const fitHeading = () => {
      hEl.style.letterSpacing = '';
      hEl.style.fontSize = '';

      const isMobile = window.innerWidth < 768;

      if (level === 'h1' && !isMobile) {
        return;
      }

      const targetRatio = level === 'h2' ? 0.92 : 0.90;
      const base = getMetrics();
      if (base.lineCount === 1 || base.minR >= targetRatio) return;

      const steps =
        level === 'h1'
          ? [
              { fs: '23px', ls: '-0.15px' },
              { fs: '22.5px', ls: '-0.2px' },
              { fs: '22px', ls: '-0.2px' },
              { fs: '21.5px', ls: '-0.25px' },
              { fs: '21px', ls: '-0.25px' },
              { fs: '20.5px', ls: '-0.3px' },
              { fs: '20px', ls: '-0.3px' },
            ]
          : isMobile
          ? [
              { fs: '16.5px', ls: '-0.15px' },
              { fs: '16px', ls: '-0.2px' },
              { fs: '15.5px', ls: '-0.25px' },
              { fs: '15px', ls: '-0.3px' },
              { fs: '14.5px', ls: '-0.3px' },
              { fs: '14px', ls: '-0.35px' },
            ]
          : [
              { fs: '25px', ls: '-0.15px' },
              { fs: '24px', ls: '-0.2px' },
              { fs: '22.5px', ls: '-0.25px' },
            ];

      let bestStep = { fs: '', ls: '' };
      let bestMinR = base.minR;

      for (const step of steps) {
        hEl.style.fontSize = step.fs;
        hEl.style.letterSpacing = step.ls;
        const m = getMetrics();
        if (m.lineCount === 1 || m.minR >= targetRatio) return;
        if (m.minR > bestMinR) {
          bestMinR = m.minR;
          bestStep = step;
        }
      }

      hEl.style.fontSize = bestStep.fs;
      hEl.style.letterSpacing = bestStep.ls;
    };

    fitHeading();

    let cancelled = false;
    if (typeof document !== 'undefined' && (document as any).fonts?.ready) {
      (document as any).fonts.ready
        .then(() => {
          if (!cancelled) requestAnimationFrame(() => !cancelled && fitHeading());
        })
        .catch(() => {});
    }

    const cleanupResize = observeWidthResize(hEl, fitHeading);
    return () => {
      cancelled = true;
      cleanupResize();
    };
  }, [cleanText, level]);

  if (level === 'h2') {
    return (
      <h2
        ref={hRef}
        className={`w-full font-sans text-[17px] md:text-[26px] font-bold md:font-extrabold leading-[1.3] text-[#0099ff] dark:text-[#38b6ff] normal-case text-left hyphens-none ${className}`}
      >
        <span ref={spanRef}>{cleanText}</span>
      </h2>
    );
  }

  const colonIndex = cleanText.indexOf(': ');
  const hasColonSplit = colonIndex > 0 && colonIndex < cleanText.length - 2;
  const headline = hasColonSplit ? cleanText.slice(0, colonIndex).trim() : cleanText;
  const subtitle = hasColonSplit ? cleanText.slice(colonIndex + 2).trim() : '';

  return (
    <h1
      ref={hRef}
      className={`w-full text-left font-sans text-[24px] md:text-[32px] font-bold leading-[1.25] tracking-[-0.01em] text-[#1a1a1a] dark:text-white antialiased ${className}`}
    >
      <span ref={spanRef}>
        <span className="inline md:block">
          {headline}
          {subtitle && <span className="md:hidden">: </span>}
        </span>
        {subtitle && (
          <span className="inline md:block md:mt-1">{subtitle}</span>
        )}
      </span>
    </h1>
  );
};
