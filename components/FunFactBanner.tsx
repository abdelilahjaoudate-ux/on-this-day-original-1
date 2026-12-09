import React from 'react';
import { SmartSidebarParagraph } from '../services/textFit';

interface FunFactBannerProps {
  text: string;
  date: string;
  year?: string;
  variant?: 'did-you-know' | 'fun-fact';
}

const FunFactBanner: React.FC<FunFactBannerProps> = ({ text, date, year, variant = 'did-you-know' }) => {
  const isDidYouKnow = variant === 'did-you-know';
  
  const dateMatch = (date || '').trim().match(/^(.+?)\s+(\d{1,2})$/);
  const monthLabel = dateMatch ? dateMatch[1] : date;
  const dayLabel = dateMatch ? dateMatch[2] : '';

  return (
    <div className="flex flex-col items-center w-full mt-6 mb-6 md:mt-8 md:mb-8 px-0">
      <div className="w-full bg-[#1a1d21] dark:bg-[#161b22] rounded-[10px] p-4 md:p-6 flex flex-col shadow-2xl border border-black/30 relative overflow-hidden group transition-all hover:bg-[#1f2329]">
        
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

        <div className="flex flex-row items-center gap-3 mb-3 w-full">
          <div className="flex-shrink-0">
            {isDidYouKnow ? (
              <div className="w-9 h-9 md:w-10 md:h-10 bg-yellow-500/10 rounded-full flex items-center justify-center border border-yellow-500/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M9.5 10C9.5 8.61929 10.6193 7.5 12 7.5C13.3807 7.5 14.5 8.61929 14.5 10C14.5 11.1046 13.8 12.046 12.75 12.39V14.5H11.25V12.39C10.2 12.046 9.5 11.1046 9.5 10Z" fill="#facc15" stroke="#facc15" strokeWidth="1.5"/>
                  <circle cx="12" cy="18" r="1" fill="#facc15"/>
                </svg>
              </div>
            ) : (
              <div className="w-9 h-9 md:w-10 md:h-10 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="#4ade80" strokeWidth="1" strokeDasharray="3 2"/>
                  <path d="M9 13C9 13 10 15 12 15C14 15 15 13 15 13" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round"/>
                  <circle cx="9.5" cy="10" r="1" fill="#4ade80"/>
                  <circle cx="14.5" cy="10" r="1" fill="#4ade80"/>
                </svg>
              </div>
            )}
          </div>

          <h3 className="text-white text-[17px] md:text-[22px] font-black font-sans uppercase tracking-wide leading-none group-hover:text-white transition-colors">
            {isDidYouKnow ? "Did You Know?" : `Fun Fact About ${date}`}
          </h3>
        </div>
        
        <div className="w-full">
          <SmartSidebarParagraph
            text={text}
            balanceLines={true}
            className="w-full max-w-none text-[#cbd5e1] text-[15px] md:text-[21.5px] leading-[1.55] md:leading-[1.6] font-sans font-bold text-justify [text-justify:inter-word] [text-wrap:pretty] hyphens-none"
          />
        </div>
        
        <div className="pt-3 border-t border-white/10 mt-3.5 w-full text-start" dir="auto">
          <span className="inline-flex flex-wrap items-center gap-x-2 text-[#0099ff] font-black text-[14.5px] md:text-[19.5px] uppercase tracking-[0.05em] leading-none">
            <span>{monthLabel}</span>
            {dayLabel && (
              <span dir="ltr" translate="no" className="notranslate">{dayLabel}</span>
            )}
            {year && (
              <>
                <span aria-hidden="true" translate="no" className="notranslate opacity-70">•</span>
                <span dir="ltr" translate="no" className="notranslate">{year}</span>
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FunFactBanner;