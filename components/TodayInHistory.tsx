
import React from 'react';
import { HistoricalEvent } from '../types';
import { SmartEventRowWithReadMore } from '../services/textFit';
import FeaturedEventImage from './FeaturedEventImage';
import { extractFeaturedImageFromEvent } from '../services/reportParser';
import { buildArticlePath } from '../services/router';

interface TodayInHistoryProps {
  day: string;
  month: string;
  events: HistoricalEvent[];
  moreEvents?: HistoricalEvent[];
  isLoadingMore?: boolean;
  onReadMore: (e: HistoricalEvent) => void;
  onMoreClick?: () => void;
}

const TodayInHistory: React.FC<TodayInHistoryProps> = ({ 
  day, 
  month, 
  events, 
  moreEvents = [], 
  isLoadingMore = false, 
  onReadMore, 
  onMoreClick 
}) => {
  const shortMonth = month.substring(0, 3);
  
  const renderEvent = (event: HistoricalEvent, index: number, isFirst: boolean) => {
    const parsed = extractFeaturedImageFromEvent(event);
    const shouldRenderFeaturedImage = isFirst && parsed.hasExplicitImage;
    const spacingClass = isFirst
      ? shouldRenderFeaturedImage
        ? 'pt-0 pb-2.5 md:pb-3'
        : 'pt-0 pb-3.5 md:pb-7'
      : 'py-3.5 md:py-7';
    return (
      <div
        key={`${event.year}-${index}`}
        className={`border-b border-[#eee] dark:border-gray-800 last:border-0 ${spacingClass} w-full`}
      >
        <SmartEventRowWithReadMore
          year={event.year}
          text={parsed.cleanText}
          onReadMore={() => onReadMore(event)}
          readMoreHref={event.article?.urlSlug ? buildArticlePath(month, day, event.article.urlSlug) : undefined}
        />
        {shouldRenderFeaturedImage && (
          <FeaturedEventImage
            event={event}
            onClick={() => onReadMore(event)}
          />
        )}
      </div>
    );
  };

  return (
    <div className="mb-10 bg-white dark:bg-[#161b22] border border-[#eee] dark:border-gray-800 shadow-sm rounded-sm overflow-hidden" style={{ borderTop: '4px solid #0099ff' }}>
      
      {/* Header Section */}
      <div 
        className="flex items-stretch h-[85px] bg-[#f0f0f0] dark:bg-[#1a1f26] border-b border-[#eee] dark:border-gray-800 transition-colors"
      >
        <div className="flex flex-col items-center justify-center w-[100px] bg-[#0099ff] relative shrink-0">
          <span className="text-white text-[11px] font-black uppercase tracking-[0.15em] mt-1 opacity-95">{shortMonth}</span>
          <span className="text-white text-[40px] font-black leading-none mb-1">{day}</span>
          <div className="absolute -bottom-1 left-0 right-0 h-1.5 bg-[#0088ee] clip-path-notch"></div>
        </div>

        <div className="flex-grow flex items-center px-4 md:px-8 justify-between">
          <div className="flex items-center gap-3.5 md:gap-5">
            <div className="w-6 h-6 rounded-full border-[4px] border-[#0099ff] flex items-center justify-center bg-white dark:bg-[#1c2128] shadow-sm">
              <div className="w-2 h-2 rounded-full bg-[#0099ff]"></div>
            </div>
            <div className="flex flex-col">
                <h2 className="text-[#111] dark:text-gray-100 font-black text-[20px] md:text-[26px] uppercase tracking-tighter leading-none pt-1">
                  Today In History
                </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-[#0099ff] font-black text-[15px] md:text-[17px] uppercase tracking-widest pt-0.5 hidden sm:block">
              {month} {day}
            </div>
          </div>
        </div>
      </div>

      {/* Events Timeline Section */}
      <div className="w-full px-2.5 md:px-5 py-4 md:py-5">
           <div className="flex flex-col text-left w-full">
               {(events || []).map((event, index) => renderEvent(event, index, index === 0))}
           </div>
      </div>

      <style>{`
        .clip-path-notch {
          clip-path: polygon(0 0, 100% 0, 50% 100%);
        }
      `}</style>
    </div>
  );
};

export default TodayInHistory;
