
import React from 'react';
import { MONTHS } from '../services/sharedConstants';

interface DateNavigationProps {
  day: string;
  month: string;
}

const DateNavigation: React.FC<DateNavigationProps> = ({ day, month }) => {
  const monthIndex = MONTHS.indexOf(month);
  const currentYear = new Date().getFullYear(); 
  const dateObj = new Date(currentYear, monthIndex !== -1 ? monthIndex : 0, parseInt(day) || 1);

  const prevDate = new Date(dateObj);
  prevDate.setDate(dateObj.getDate() - 1);

  const nextDate = new Date(dateObj);
  nextDate.setDate(dateObj.getDate() + 1);

  const formatDate = (date: Date) => {
    const d = date.getDate();
    const m = MONTHS[date.getMonth()].substring(0, 3).toUpperCase();
    return `${d} ${m}`;
  };

  return (
    <div className="w-full bg-[#343a40] shadow-sm relative z-30 h-[64px] font-sans border-b border-[#222]">
       <div className="max-w-[1400px] mx-auto h-full flex items-center px-4 xl:px-4">
            {/* Dark Label Section - Back to Original Single Line */}
            <div className="relative h-full flex items-center bg-[#212529] pl-0 pr-4 z-20 shrink-0">
                 <span className="font-bold text-[14px] text-gray-400 uppercase tracking-widest pl-4 whitespace-nowrap pt-1">
                     Today in History
                 </span>
                 {/* Decorative Triangle */}
                 <div className="absolute top-0 -right-[16px] w-0 h-0 
                      border-t-[32px] border-t-transparent
                      border-l-[16px] border-l-[#212529]
                      border-b-[32px] border-b-transparent">
                 </div>
            </div>
            
            {/* Navigation Links */}
            <div className="flex items-center gap-6 hidden lg:flex ml-8">
                 <a href="#events" className="text-[#ddd] hover:text-white text-[15px] font-bold uppercase tracking-wide transition-colors">Events</a>
                 <a href="#birthdays" className="text-[#ddd] hover:text-white text-[15px] font-bold uppercase tracking-wide transition-colors">Birthdays</a>
                 <a href="#famous-birthdays" className="text-[#ddd] hover:text-white text-[15px] font-bold uppercase tracking-wide transition-colors">Famous Birthdays</a>
                 <a href="#deaths" className="text-[#ddd] hover:text-white text-[15px] font-bold uppercase tracking-wide transition-colors">Deaths</a>
                 <a href="#fun-facts" className="text-[#ddd] hover:text-white text-[15px] font-bold uppercase tracking-wide transition-colors">Facts</a>
            </div>
            
            {/* Date Pagers */}
            <div className="flex items-center ml-auto shrink-0">
                <div className="flex items-center gap-2 md:gap-3">
                    <button className="flex items-center justify-center h-[36px] md:h-[38px] px-3.5 md:px-5 bg-transparent border border-[#555] hover:border-[#999] text-white transition-all rounded-[2px] whitespace-nowrap shrink-0 group">
                        <span className="text-[12.5px] md:text-[13px] font-bold uppercase tracking-wider flex items-center gap-1.5 md:gap-2 whitespace-nowrap leading-none">
                            <span className="text-gray-400 text-[11px] group-hover:text-white transition-colors">❮</span> {formatDate(prevDate)}
                        </span>
                    </button>
                    <button className="flex items-center justify-center h-[36px] md:h-[38px] px-3.5 md:px-5 bg-transparent border border-[#555] hover:border-[#999] text-white transition-all rounded-[2px] whitespace-nowrap shrink-0 group">
                        <span className="text-[12.5px] md:text-[13px] font-bold uppercase tracking-wider flex items-center gap-1.5 md:gap-2 whitespace-nowrap leading-none">
                            {formatDate(nextDate)} <span className="text-gray-400 text-[11px] group-hover:text-white transition-colors">❯</span>
                        </span>
                    </button>
                </div>
            </div>
       </div>
    </div>
  );
};

export default DateNavigation;
