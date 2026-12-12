import React, { useState, useEffect } from 'react';
import { HistoricalPerson, FunFact, HistoricalEvent } from '../types';
import { FAMOUS_FIGURES_IMAGES, GLOBAL_IMAGE_CACHE } from '../services/sharedConstants';
import { getPersonImageSources, normalizePortraitUrl, PORTRAIT_THUMB_WIDTH } from '../services/imageUtils';
import { PersonPlaceholder } from './PersonPlaceholder';
import { SmartSidebarParagraph } from '../services/textFit';
import { buildArticlePath } from '../services/router';

interface SidebarProps {
  birthdays: HistoricalPerson[];
  celebrities: HistoricalPerson[];
  deaths: HistoricalPerson[];
  militaryHistory?: HistoricalEvent[];
  funFact?: FunFact;
  historicalFact?: FunFact;
  day: string;
  month: string;
  hideDidYouKnow?: boolean;
  didYouKnow?: { text: string; year?: string };
  recordsBroken?: HistoricalEvent[];
  historicalRecords?: HistoricalEvent[];
  inventionArchive?: HistoricalEvent[];
  onEventClick?: (event: HistoricalEvent) => void;
}

const parseLifeSpan = (text: string, fallbackDeathYear: string): string => {
  if (!text) return fallbackDeathYear || "";
  const parenMatch = text.match(/\(([^)]+)\)/);
  if (parenMatch) {
    const parenContent = parenMatch[1];
    const years = parenContent ? parenContent.match(/\b\d{3,4}\s*(?:BC|BCE|AD)?\b/gi) : null;
    if (years && years.length >= 2) {
      return `${years[0]} - ${years[1]}`;
    } else if (years && years.length === 1) {
      const birth = years[0];
      if (birth !== fallbackDeathYear) {
         return `${birth} - ${fallbackDeathYear}`;
      }
    }
  }
  
  const allYears = text.match(/\b\d{3,4}\s*(?:BC|BCE|AD)?\b/gi);
  if (allYears && allYears.length >= 2) {
     const uniqueYears = Array.from(new Set(allYears));
     const sorted = uniqueYears.map(y => parseInt(y)).filter(v => !isNaN(v) && v > 100);
     const targetDeath = parseInt(fallbackDeathYear);
     if (!isNaN(targetDeath)) {
        const potentialBirth = sorted.find(y => y < targetDeath && targetDeath - y < 110 && targetDeath - y > 15);
        if (potentialBirth) {
           return `${potentialBirth} - ${fallbackDeathYear}`;
        }
     }
  }

  return fallbackDeathYear || "";
};

const SidebarPersonItem: React.FC<{ 
    person: HistoricalPerson; 
    isCelebrity?: boolean;
    isDeath?: boolean;
    isPriority?: boolean;
    href?: string;
    onClick?: () => void;
}> = ({ person, isCelebrity, isDeath, isPriority, href, onClick }) => {
  if (!person) return null;
  const { rawSrc, optimizedSrc } = getPersonImageSources(person, GLOBAL_IMAGE_CACHE, FAMOUS_FIGURES_IMAGES);
  const [imgSrc, setImgSrc] = useState<string | null>(optimizedSrc);
  const [triedRawFallback, setTriedRawFallback] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [lifeSpan, setLifeSpan] = useState<string | null>(() => {
    if (person.year && String(person.year).match(/\d{3,4}\s*[-–—]\s*\d{3,4}/)) {
      return String(person.year);
    }
    const description = person.description || "";
    const localMatch = description.match(/(\d{3,4})\s*[-–—]\s*(\d{3,4})/);
    if (localMatch) {
      return `${localMatch[1]} - ${localMatch[2]}`;
    }
    return null;
  });

  useEffect(() => {
    const { optimizedSrc: currentOptimized } = getPersonImageSources(person, GLOBAL_IMAGE_CACHE, FAMOUS_FIGURES_IMAGES);
    setImgError(false);
    setTriedRawFallback(false);
    setImgSrc(currentOptimized);

    const hasLifespan = !!(
      (person.year && String(person.year).match(/\d{3,4}\s*[-–—]\s*\d{3,4}/)) ||
      (person.description && person.description.match(/(\d{3,4})\s*[-–—]\s*(\d{3,4})/))
    );
    if (currentOptimized && (!isDeath || hasLifespan)) {
      return;
    }

    let isMounted = true;
    const fetchWiki = async () => {
      try {
        const cleanName = person.name.split('(')[0].trim();
        const res = await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages|extracts&exintro=true&explaintext=true&titles=${encodeURIComponent(cleanName)}&pithumbsize=${PORTRAIT_THUMB_WIDTH}&redirects=1&origin=*`);
        const data = await res.json();
        if (data.query?.pages && isMounted) {
          const pageData: any = Object.values(data.query.pages)[0];
          if (pageData?.pageid) {
            if (!currentOptimized && pageData?.thumbnail?.source) {
              const url = normalizePortraitUrl(pageData.thumbnail.source, PORTRAIT_THUMB_WIDTH) || pageData.thumbnail.source;
              GLOBAL_IMAGE_CACHE[person.name] = url;
              setImgSrc(url);
            }
            if (isDeath && pageData?.extract) {
              const parsed = parseLifeSpan(pageData.extract, person.year);
              setLifeSpan(parsed);
            }
          }
        }
      } catch (e) {}
    };
    fetchWiki();
    return () => { isMounted = false; };
  }, [person.name, person.imageUrl, isDeath, person.year, person.description]);

  const getSubtitle = () => {
    if (isDeath) {
        return lifeSpan || person.year; 
    }
    
    if (String(person.year).toLowerCase().includes('birthday')) {
        return String(person.year).toUpperCase();
    }

    const birthYear = parseInt(person.year);
    if (isNaN(birthYear)) return person.year || "";
    const age = new Date().getFullYear() - birthYear;
    
    if (isCelebrity) {
        const getOrdinal = (n: number) => {
            const s = ["th", "st", "nd", "rd"];
            const v = n % 100;
            return n + (s[(v - 20) % 10] || s[v] || s[0]);
        };
        return age > 115 ? person.year : `${getOrdinal(age).toUpperCase()} BIRTHDAY`;
    }
    
    return String(person.year);
  };

  const formatName = (rawName: string) => {
    if (!rawName) return "";
    if (rawName === rawName.toUpperCase() && rawName.length > 3) {
      return rawName
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());
    }
    return rawName;
  };

  const cardContent = (
    <>
      <div className={`w-full aspect-[2.7/4] overflow-hidden mb-2.5 shadow-md rounded-sm border bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 relative`}>
        {imgSrc && !imgError ? (
          <img 
            src={imgSrc} 
            alt={person.name}
            loading="eager"
            decoding="async"
            fetchPriority={isPriority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            onError={() => { 
               if (!triedRawFallback && rawSrc && rawSrc !== imgSrc) {
                 setTriedRawFallback(true);
                 setImgSrc(rawSrc);
               } else {
                 setImgError(true);
               }
            }}
          />
        ) : (
          <PersonPlaceholder name={person.name} />
        )}
      </div>
      <div className="px-0.5">
        <h4 className="font-sans font-bold line-clamp-2 min-h-[34px] flex items-center justify-center tracking-normal leading-[1.22] antialiased transition-colors text-[#0099ff] dark:text-[#38b6ff] text-[13px] md:text-[14px] group-hover:underline">
            {formatName(person.name)}
        </h4>
        <p className={`font-sans font-black tracking-tight uppercase leading-tight mt-0.5 ${
          isDeath 
            ? 'text-[12px] md:text-[14px] text-red-600 dark:text-red-400 font-extrabold' 
            : 'text-[#111] dark:text-gray-300 text-[10.5px] md:text-[11.5px]'
        }`}>
            {getSubtitle()}
        </p>
      </div>
    </>
  );

  const wrapperClass = `flex flex-col group ${onClick || href ? 'cursor-pointer hover:scale-[1.01] hover:opacity-95' : 'cursor-default'} w-full mb-4 text-center transition-all no-underline`;

  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        className={wrapperClass}
      >
        {cardContent}
      </a>
    );
  }

  return (
    <div onClick={onClick} className={wrapperClass}>
      {cardContent}
    </div>
  );
};

const SidebarCard: React.FC<{ 
  title: string; 
  icon: React.ReactNode; 
  iconColor: string;
  children: React.ReactNode;
  subtitle?: string;
  iconScale?: string;
  variant?: 'default' | 'records' | 'war' | 'invention';
}> = ({ title, icon, iconColor, children, subtitle, iconScale = "scale-110", variant = 'default' }) => {  if (variant === 'invention' || variant === 'records') {
    const isRecords = variant === 'records';

    return (
      <div className="bg-white dark:bg-[#15191e] border border-gray-200 dark:border-white/5 rounded-md overflow-hidden mb-6 shadow-sm dark:shadow-2xl transition-colors duration-300">
        <div className={`px-3 py-4 border-b relative ${
          isRecords 
            ? 'bg-amber-50/40 dark:bg-[#161208] border-gray-200 dark:border-white/5' 
            : 'bg-emerald-50/30 dark:bg-[#0a120e] border-gray-200 dark:border-white/5'
        }`}>
          <div className="flex items-start gap-3">
             <div className="flex flex-col items-center justify-center pt-0.5">
                {isRecords ? (
                   <div className="text-amber-500 dark:text-[#fbbf24]">
                      {icon || <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24"><path d="M18 2H6c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 13.9V17H8v2h8v-2h-3v-3.1c2.42-.36 4.34-2.31 4.61-4.74 2.38-.38 4.39-2.41 4.39-4.94V4c0-1.1-.9-2-2-2z"/></svg>}
                   </div>
                ) : (
                   <div className="flex flex-col gap-1 mt-1 opacity-60">
                      <div className="w-1 h-1 bg-emerald-600 dark:bg-[#10b981] rounded-full"></div>
                      <div className="w-1 h-1 bg-emerald-600 dark:bg-[#10b981] rounded-full translate-x-1"></div>
                   </div>
                )}
             </div>
             <div className="flex flex-col w-full text-left">
                <h3 className={`font-black uppercase leading-[1.15] mb-1.5 drop-shadow-sm ${
                  isRecords 
                    ? 'text-[15px] min-[370px]:text-[16.5px] md:text-[18px] tracking-[-0.02em] text-amber-700 dark:text-[#fbbf24]' 
                    : 'text-[20px] tracking-tight text-emerald-700 dark:text-[#10b981]'
                }`}>
                  {title}
                </h3>
                {subtitle && (
                   <span className={`text-[11px] font-black uppercase tracking-[0.1em] ${
                     isRecords 
                       ? 'text-amber-600 dark:text-[#d97706]' 
                       : 'text-emerald-600 dark:text-[#10b981]/80'
                   }`}>
                     {subtitle}
                   </span>
                )}
             </div>
          </div>
        </div>
        <div className={`${isRecords ? 'px-0 py-0 w-full' : 'px-3 py-3 w-full'}`}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white dark:bg-[#161b22] border ${
      variant === 'war' ? 'border-red-900/20 shadow-lg' :
      'border-gray-200 dark:border-gray-800 shadow-sm'
    } rounded-md overflow-hidden mb-6`}>
      <div className={`px-4 py-3 ${
        variant === 'war' ? 'bg-[#fef2f2] dark:bg-[#1a1212]' :
        'bg-[#f8f9fa] dark:bg-[#0d1117]'
      } border-b border-[#eee] dark:border-gray-800 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div style={{ color: iconColor }} className={`flex items-center justify-center ${iconScale} drop-shadow-sm`}>
            {icon}
          </div>
          <div className="flex flex-col">
              <h3 className={`text-[15px] md:text-[17px] font-black ${
                variant === 'war' ? 'text-red-900 dark:text-red-400' :
                'text-[#1a1a1a] dark:text-gray-100'
              } uppercase tracking-tighter leading-tight`}>
                  {title}
              </h3>
              {subtitle && <span className={`text-[9px] md:text-[10px] font-bold ${
                variant === 'war' ? 'text-red-700/60 dark:text-red-500/60' :
                'text-gray-500 dark:text-gray-400'
              } uppercase tracking-widest mt-0.5`}>{subtitle}</span>}
          </div>
        </div>
      </div>
      <div className={`px-1 ${variant === 'war' ? 'py-5' : 'py-4'}`}>
        {children}
      </div>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ birthdays, celebrities, deaths, militaryHistory, funFact, historicalFact, day, month, hideDidYouKnow, didYouKnow, recordsBroken, historicalRecords, inventionArchive, onEventClick }) => {
  const topBirthdays = (birthdays || []).filter(Boolean).slice(0, 6);
  const topCelebrities = (celebrities || []).filter(Boolean).slice(0, 6);
  const topDeaths = (deaths || []).filter(Boolean).slice(0, 6);
  const topRecords = (recordsBroken || historicalRecords || []).filter(Boolean).slice(0, 5);
  const inventions = (inventionArchive || []).filter(Boolean).slice(0, 6);
  
  const archiveEvents = (militaryHistory || []).slice(4, 8);
  const activeFact = historicalFact || funFact || didYouKnow;

  return (
    <div className="w-full flex flex-col pt-4 max-w-full overflow-hidden px-1">
      
      {topBirthdays.length > 0 && (
        <SidebarCard 
          title={`${month} ${day} Famous Birthdays`} 
          iconColor="#111827" 
          subtitle="Historical Giants"
          icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12,6a2,2,0,1,0-2-2A2,2,0,0,0,12,6Zm5,3H7V21a1,1,0,0,0,1,1H16a1,1,0,0,0,1-1ZM9,11h2v2H9Zm4,0h2v2H13Zm-4,4h2v2H9Zm4,0h2v2H13ZM7,8a1,1,0,0,1,1-1H16a1,1,0,0,1,1,1Z" /></svg>}
        >
          <div className="grid grid-cols-3 gap-2">
            {topBirthdays.map((p, i) => (
              <SidebarPersonItem 
                key={`birth-${p.name}-${i}`} 
                person={p} 
                isPriority={true}
                href={p.article?.urlSlug ? buildArticlePath(month, day, p.article.urlSlug) : undefined}
                onClick={onEventClick && p.article?.urlSlug ? () => onEventClick({
                  year: p.year,
                  title: `${p.name} - Biography and Achievements`,
                  text: `${p.name}, born on ${month} ${day}, ${p.year}. Description: ${p.description || "A prominent historical figure whose contributions left a significant mark on the era."}`,
                  article: p.article
                }) : undefined}
              />
            ))}
          </div>
        </SidebarCard>
      )}

      {!hideDidYouKnow && activeFact?.text && (
        <div className="bg-[#111827] dark:bg-[#111827] border border-gray-800 dark:border-gray-800 rounded-xl overflow-hidden mb-6 py-5 px-3 shadow-xl text-left transition-colors duration-300">
          <div className="flex items-center gap-3.5 mb-3.5 w-full">
            <div className="relative w-9 h-9 shrink-0 flex items-center justify-center p-[2px] rounded-full bg-gradient-to-tr from-[#10b981] via-[#0ea5e9] to-[#8b5cf6]">
              <div className="w-full h-full bg-[#111827] dark:bg-[#111827] rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <circle cx="12" cy="17" r="1.5" fill="#facc15" stroke="#facc15" strokeWidth="1" />
                </svg>
              </div>
            </div>
            <h3 className="text-[17px] md:text-[18px] font-black tracking-wide text-white uppercase font-sans">
              DID YOU KNOW?
            </h3>
          </div>
          
          <div className="w-full">
            <SmartSidebarParagraph
              text={activeFact.text}
              balanceLines={true}
              className="w-full max-w-none text-[14.5px] md:text-[15px] text-gray-200 font-bold leading-normal antialiased select-text text-justify [text-justify:inter-word] [text-wrap:pretty] hyphens-none"
            />
          </div>
          
          <div className="border-t border-gray-800/80 mt-3 pt-2.5 w-full" dir="auto">
            <span className="inline-flex flex-wrap items-center gap-x-1.5 text-[14px] md:text-[15.5px] font-black text-[#0099ff] dark:text-[#38bcf8] uppercase tracking-[0.05em]">
              <span>{month}</span>
              <span dir="ltr" translate="no" className="notranslate">{day}</span>
              {activeFact.year && (
                <>
                  <span aria-hidden="true" translate="no" className="notranslate opacity-70">•</span>
                  <span dir="ltr" translate="no" className="notranslate">{activeFact.year}</span>
                </>
              )}
            </span>
          </div>
        </div>
      )}

      {topCelebrities.length > 0 && (
        <SidebarCard 
          title={`${month} ${day} Celebrity Birthdays`} 
          iconColor="#0ea5e9" 
          subtitle="Born Today"
          iconScale="scale-[1.8]"
          icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>}
        >
          <div className="grid grid-cols-3 gap-2">
            {topCelebrities.map((p, i) => (
              <SidebarPersonItem 
                key={`celeb-${p.name}-${i}`} 
                person={p} 
                isCelebrity={true} 
                href={p.article?.urlSlug ? buildArticlePath(month, day, p.article.urlSlug) : undefined}
                onClick={onEventClick && p.article?.urlSlug ? () => onEventClick({
                  year: p.year,
                  title: `${p.name} - Celebrity Spotlight`,
                  text: `${p.name}, born on ${month} ${day}, ${p.year}. Description: ${p.description || "A recognized individual who achieved notable public acclaim and success in their field."}`,
                  article: p.article
                }) : undefined}
              />
            ))}
          </div>
        </SidebarCard>
      )}

      {topRecords.length > 0 && (
        <SidebarCard 
          title={`RECORDS BROKEN ${month.toUpperCase()} ${day}`} 
          subtitle="GLOBAL MILESTONES & PEAKS"
          iconColor="#fbbf24" 
          variant="records"
          icon={<svg className="w-8 h-8 fill-current drop-shadow-md pb-0.5" viewBox="0 0 24 24"><path d="M21,4H17V3a1,1,0,0,0-1-1H8A1,1,0,0,0,7,3V4H3A1,1,0,0,0,2,5V8a4.99,4.99,0,0,0,4.72,4.96A6.983,6.983,0,0,0,11,16.92V19H9a1,1,0,0,0,0,2h6a1,1,0,0,0,0-2H13V16.92a6.983,6.983,0,0,0,4.28-3.96A4.99,4.99,0,0,0,22,8V5A1,1,0,0,0,21,4ZM4,8V6H7v4H5.21A2.969,2.969,0,0,1,4,8ZM18.79,10H17V6h3V8A2.969,2.969,0,0,1,18.79,10Z"/></svg>}
        >
          <div className="flex flex-col w-full">
             {topRecords.map((record, i) => (
               <div 
                  key={`record-${i}`} 
                  className="relative flex flex-col justify-center items-stretch bg-slate-50/50 dark:bg-[#1f2937]/50 py-3 px-3 border-b border-gray-100 dark:border-white/5 last:border-b-0 text-left w-full"
               >
                  <div className="w-[4px] bg-amber-500 dark:bg-[#fbbf24] shrink-0 absolute left-0 top-0 bottom-0"></div>
                  <div className="w-full pl-1 text-left">
                    <SmartSidebarParagraph
                      yearPrefix={`${record.year}:`}
                      prefixClassName="text-sky-600 dark:text-[#38bcf8] me-1 font-black"
                      text={record.text}
                      className="w-full max-w-none text-[14px] text-gray-800 dark:text-[#f8fafc] font-bold leading-[1.45] antialiased text-start [text-wrap:pretty] hyphens-none"
                    />
                  </div>
               </div>
             ))}
          </div>
        </SidebarCard>
      )}

      {topDeaths.length > 0 && (
        <SidebarCard 
          title={`${month} ${day} Famous Deaths`} 
          iconColor="#4b5563" 
          subtitle="In Memory"
          icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 11h-2v6h6v-2h-4z"/></svg>}
        >
          <div className="grid grid-cols-3 gap-2">
            {topDeaths.map((p, i) => (
              <SidebarPersonItem 
                key={`death-${p.name}-${i}`} 
                person={p} 
                isDeath={true} 
                href={p.article?.urlSlug ? buildArticlePath(month, day, p.article.urlSlug) : undefined}
                onClick={onEventClick && p.article?.urlSlug ? () => onEventClick({
                  year: p.year,
                  title: `${p.name} - Memorial and Legacy`,
                  text: `${p.name} passed away on ${month} ${day}, ${p.year}. Life achievements: ${p.description || "A highly respected and influential historical figure whose passing marked the end of an extraordinary life story."}`,
                  article: p.article
                }) : undefined}
              />
            ))}
          </div>
        </SidebarCard>
      )}

      {inventions.length > 0 && (
        <SidebarCard 
          title={`INVENTION ${month.toUpperCase()} ${day}`} 
          iconColor="#10b981" 
          subtitle="TECH MILESTONES"
          variant="invention"
          icon={null}
        >
          <div className="flex flex-col text-left w-full">
             {inventions.map((inv, i) => (
               <div 
                  key={`inv-${i}`} 
                  className="border-b border-gray-150 dark:border-white/5 last:border-0 py-3 first:pt-0 last:pb-0 text-left w-full"
               >
                  <SmartSidebarParagraph
                    yearPrefix={`${inv.year}:`}
                    prefixClassName="text-sky-600 dark:text-[#38bcf8] font-black me-1"
                    text={inv.text}
                    className="w-full max-w-none text-[14px] text-gray-800 dark:text-white font-bold leading-[1.45] antialiased text-start [text-wrap:pretty] hyphens-none"
                  />
               </div>
             ))}
          </div>
        </SidebarCard>
      )}
    </div>
  );
};

export default Sidebar;