
import React, { useState, useEffect } from 'react';
import { HistoricalPerson } from '../types';
import { FAMOUS_FIGURES_IMAGES, GLOBAL_IMAGE_CACHE } from '../services/sharedConstants';
import { getPersonImageSources } from '../services/imageUtils';
import { PersonPlaceholder } from './PersonPlaceholder';

interface FamousDeathsProps {
  items: HistoricalPerson[];
  date: string;
}

const DeathCard: React.FC<{ person: HistoricalPerson }> = ({ person }) => {
  if (!person) return null;
  const { rawSrc, optimizedSrc } = getPersonImageSources(person, GLOBAL_IMAGE_CACHE, FAMOUS_FIGURES_IMAGES);
  const [imgSrc, setImgSrc] = useState<string | null>(optimizedSrc);
  const [triedRawFallback, setTriedRawFallback] = useState(false);
  const [imgError, setImgError] = useState(false);
  
  useEffect(() => {
    const { optimizedSrc: nextSrc } = getPersonImageSources(person, GLOBAL_IMAGE_CACHE, FAMOUS_FIGURES_IMAGES);
    setImgError(false);
    setTriedRawFallback(false);
    setImgSrc(nextSrc);
  }, [person.name, person.imageUrl]);

  return (
    <div className="flex flex-col group cursor-default">
      <div className="w-full aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-[#0d1117] mb-3 border border-gray-200 dark:border-gray-800 grayscale hover:grayscale-0 transition-all duration-700 relative">
        {imgSrc && !imgError ? (
          <img 
              src={imgSrc} 
              alt={person.name} 
              className="w-full h-full object-cover object-top" 
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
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
        <h4 className="text-[14px] font-black text-gray-800 dark:text-gray-100 uppercase tracking-tight mb-0.5">{person.name}</h4>
        <p className="text-[12px] font-bold text-[#666] dark:text-gray-400">{person.year}</p>
      </div>
    </div>
  );
};

const FamousDeaths: React.FC<FamousDeathsProps> = ({ items, date }) => {
  const filteredItems = (items || []).filter(Boolean);
  if (filteredItems.length === 0) return null;
  return (
    <section className="mb-16 mt-8">
      <div className="flex items-center gap-4 border-b-2 border-gray-900 dark:border-gray-700 pb-4 mb-8">
         <div className="w-2 h-8 bg-gray-400 dark:bg-gray-600"></div>
         <h2 className="text-[22px] md:text-[28px] font-black text-gray-900 dark:text-white uppercase tracking-tighter">
            {date} Famous Deaths
         </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {filteredItems.slice(0, 6).map((item, idx) => <DeathCard key={idx} person={item} />)}
      </div>
    </section>
  );
};

export default FamousDeaths;
