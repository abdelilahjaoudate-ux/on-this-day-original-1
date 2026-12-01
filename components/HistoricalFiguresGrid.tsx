
import React, { useState, useEffect } from 'react';
import { HistoricalPerson } from '../types';
import { FAMOUS_FIGURES_IMAGES, GLOBAL_IMAGE_CACHE } from '../constants';
import { PersonPlaceholder } from './PersonPlaceholder';

interface FigureProps {
  person: { name: string; year: string; description?: string; imageUrl?: string };
  onClick?: () => void;
}

const FigureCard: React.FC<FigureProps> = ({ person, onClick }) => {
  if (!person) return null;
  const cleanName = person.name.split('(')[0].trim();
  const getInitialSrc = () => person.imageUrl || GLOBAL_IMAGE_CACHE[person.name] || FAMOUS_FIGURES_IMAGES[person.name] || GLOBAL_IMAGE_CACHE[cleanName] || FAMOUS_FIGURES_IMAGES[cleanName] || null;
  const [imgSrc, setImgSrc] = useState<string | null>(getInitialSrc());
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    setImgSrc(getInitialSrc());
  }, [person.name, person.imageUrl]);

  return (
    <div onClick={onClick} className="flex flex-col group cursor-pointer hover:scale-[1.01] transition-transform">
      <div className="w-full aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 mb-3 shadow-sm group-hover:shadow-md transition-shadow relative rounded-sm">
        {imgSrc && !imgError ? (
          <img 
            src={imgSrc} 
            alt={person.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => { 
               setImgError(true);
            }}
          />
        ) : (
          <PersonPlaceholder name={person.name} />
        )}
      </div>
      <div className="text-center">
        <p className="text-[13px] md:text-[14px] font-bold text-gray-900 dark:text-gray-100 line-clamp-1 mb-0.5 group-hover:underline">{person.name}</p>
        <span className="text-[10px] font-medium text-[#0099ff] dark:text-[#38b6ff] font-bold">{person.year}</span>
      </div>
    </div>
  );
};

const HistoricalFiguresGrid: React.FC<{ items?: HistoricalPerson[]; date: string; onReadMore?: (person: HistoricalPerson) => void }> = ({ items, date, onReadMore }) => {
  const displayItems = (items || []).filter(Boolean).slice(0, 6);
  
  if (displayItems.length === 0) return null;

  return (
    <section className="mb-16 mt-12">
      <div className="flex items-center gap-4 border-b-2 border-gray-900 dark:border-gray-700 pb-4 mb-8">
         <div className="w-2 h-8 bg-[#38b6ff]"></div>
         <h2 className="text-[22px] md:text-[28px] font-black text-gray-900 dark:text-white uppercase tracking-tighter">
            {date} Famous Birthdays
         </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {displayItems.map((figure, idx) => (
          <FigureCard 
            key={idx} 
            person={figure} 
            onClick={onReadMore ? () => onReadMore(figure) : undefined}
          />
        ))}
      </div>
    </section>
  );
};

export default HistoricalFiguresGrid;
