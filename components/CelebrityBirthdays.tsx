
import React, { useState, useEffect } from 'react';
import { HistoricalPerson } from '../types';
import { FAMOUS_FIGURES_IMAGES, GLOBAL_IMAGE_CACHE } from '../services/sharedConstants';
import { getPersonImageSources } from '../services/imageUtils';
import { PersonPlaceholder } from './PersonPlaceholder';

interface CelebrityBirthdaysProps {
  items: HistoricalPerson[];
  onReadMore?: (person: HistoricalPerson) => void;
  month: string;
  day: string;
}

const CelebrityCard: React.FC<{ person: HistoricalPerson; onClick?: () => void }> = ({ person, onClick }) => {
  const { rawSrc, optimizedSrc } = getPersonImageSources(person, GLOBAL_IMAGE_CACHE, FAMOUS_FIGURES_IMAGES);
  const [imgSrc, setImgSrc] = useState<string | null>(optimizedSrc);
  const [triedRawFallback, setTriedRawFallback] = useState(false);
  const [imgError, setImgError] = useState(false);
  const currentYear = new Date().getFullYear();

  const getSubtitle = () => {
    const birthYear = parseInt(person.year);
    if (isNaN(birthYear)) return person.year || "";

    const getOrdinalSuffix = (i: number) => {
        const j = i % 10, k = i % 100;
        if (j === 1 && k !== 11) return "st";
        if (j === 2 && k !== 12) return "nd";
        if (j === 3 && k !== 13) return "rd";
        return "th";
    };

    const description = person.description || "";
    const lifespanMatch = description.match(/(\d{4})\s*[-–—]\s*(\d{4})/);
    const deathYearMatch = description.match(/(?:d\.|died|death|–|—)\s*(\d{4})/i);
    
    if (lifespanMatch) {
        return `${lifespanMatch[1]} - ${lifespanMatch[2]}`;
    } else if (deathYearMatch) {
        return `${birthYear} - ${deathYearMatch[1]}`;
    } else {
        if (currentYear - birthYear > 115) return `${birthYear}`;
        const age = currentYear - birthYear;
        return `${age}${getOrdinalSuffix(age)} Birthday`;
    }
  };

  useEffect(() => {
    const { optimizedSrc: nextSrc } = getPersonImageSources(person, GLOBAL_IMAGE_CACHE, FAMOUS_FIGURES_IMAGES);
    setImgError(false);
    setTriedRawFallback(false);
    setImgSrc(nextSrc);
  }, [person.name, person.imageUrl]);

  return (
      <div onClick={onClick} className="flex flex-col group cursor-pointer w-full hover:scale-[1.01] transition-transform">
        <div className="w-full aspect-[3/4] overflow-hidden relative bg-gray-100 dark:bg-gray-800 mb-3 border border-gray-150 dark:border-gray-700 shadow-sm rounded-sm">
            {imgSrc && !imgError ? (
                <img 
                    src={imgSrc} 
                    alt={person.name}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105"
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
        <div className="text-center px-1">
            <h3 className="text-[15px] font-bold text-[#0099ff] leading-tight mb-1 group-hover:underline uppercase tracking-tight">
                {person.name}
            </h3>
            <p className="text-[14px] font-black text-black tracking-tight dark:text-gray-400">
                {getSubtitle()}
            </p>
        </div>
    </div>
  );
};

const CelebrityBirthdays: React.FC<CelebrityBirthdaysProps> = ({ items, onReadMore, month, day }) => {
  const displayItems = items || [];
  if (displayItems.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between border-b border-black pb-4 mb-6">
        <h2 className="text-[20px] md:text-[26px] font-black text-black uppercase tracking-tighter leading-none">
          Famous Birthdays (Born Today)
        </h2>
        <span className="text-black text-xl font-bold">›</span>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8">
          {displayItems.map((item, index) => (
             <CelebrityCard 
                key={index} 
                person={item} 
                onClick={onReadMore ? () => onReadMore({
                  year: item.year,
                  name: item.name,
                  description: item.description,
                  imageUrl: item.imageUrl,
                  article: item.article
                }) : undefined}
             />
          ))}
      </div>
    </section>
  );
};

export default CelebrityBirthdays;
