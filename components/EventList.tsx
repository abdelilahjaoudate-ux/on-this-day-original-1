
import React, { useState, useEffect } from 'react';
import { HistoricalEvent, HistoricalPerson } from '../types';
import { FAMOUS_FIGURES_IMAGES, GLOBAL_IMAGE_CACHE } from '../constants';
import { PersonPlaceholder } from './PersonPlaceholder';

interface EventListProps {
  title: string;
  items: (HistoricalEvent | HistoricalPerson)[];
  type: 'event' | 'birthday' | 'death';
}

const PersonCard: React.FC<{ person: HistoricalPerson }> = ({ person }) => {
  const cleanName = person.name.split('(')[0].trim();
  const getInitialSrc = () => person.imageUrl || GLOBAL_IMAGE_CACHE[person.name] || FAMOUS_FIGURES_IMAGES[person.name] || GLOBAL_IMAGE_CACHE[cleanName] || FAMOUS_FIGURES_IMAGES[cleanName] || null;
  const [imgSrc, setImgSrc] = useState<string | null>(getInitialSrc());
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    setImgSrc(getInitialSrc());
  }, [person.name, person.imageUrl]);

  return (
      <div className="flex flex-col w-full group">
        <div className="w-full aspect-[3/4] overflow-hidden relative bg-[#f0f0f0] mb-3 border border-gray-200 shadow-sm">
            {imgSrc && !imgError ? (
                <img 
                    src={imgSrc} 
                    alt={person.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500"
                    onError={() => { 
                       setImgError(true);
                    }}
                />
            ) : (
                <PersonPlaceholder name={person.name} />
            )}
        </div>
        <div className="text-center px-1">
            <h3 className="text-[14px] font-bold text-[#0099ff] leading-tight mb-1 group-hover:underline">
                {person.name}
            </h3>
            <p className="text-[13px] font-black text-black tracking-tight dark:text-gray-400">
                {person.year}
            </p>
        </div>
    </div>
  );
};

const EventList: React.FC<EventListProps> = ({ title, items, type }) => {
  const isGrid = type === 'birthday' || type === 'death';
  const displayItems = items || [];

  return (
    <section className="mb-12">
      <div className="border-b-[2px] border-[#333] pb-3 mb-6">
        <h2 className="text-[20px] md:text-[26px] font-black text-[#333] dark:text-gray-100 uppercase tracking-tighter leading-none">
          {title}
        </h2>
      </div>
      
      {isGrid ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8">
            {displayItems.map((item, index) => (
                <PersonCard 
                    key={index} 
                    person={item as HistoricalPerson} 
                />
            ))}
        </div>
      ) : (
        <ul className="list-none p-0">
            {displayItems.map((item, index) => {
            const evt = item as HistoricalEvent;
            return (
                <li key={index} className="block mb-6 pb-5 border-b border-[#f1f1f1] dark:border-gray-800">
                    <div className="text-[19px] md:text-[21px] leading-relaxed text-[#222] dark:text-gray-300">
                        <span className="font-bold text-[22px] md:text-[24px] text-[#0099ff] mr-3 inline">
                            {evt.year}
                        </span>
                        {evt.text}
                    </div>
                </li>
            );
            })}
        </ul>
      )}
    </section>
  );
};

export default EventList;
