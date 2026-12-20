import React, { useState } from 'react';
import { AVAILABLE_MONTHS, getAvailableDaysForMonth } from '../services/sharedConstants';

const ALL_YEARS_OPTIONS = Array.from({ length: 2026 }, (_, i) => String(2026 - i));

interface HeaderProps {
  onSearch: (day: string, month: string) => void;
  isLoading: boolean;
  headline?: string;
  onCategoryClick?: (categoryCode: string) => void;
  onHomeClick?: () => void;
  day?: string;
  month?: string;
}

const Header: React.FC<HeaderProps> = ({
  onSearch,
  isLoading,
  onCategoryClick,
  onHomeClick,
  day = '1',
  month = AVAILABLE_MONTHS[0] || 'December',
}) => {
  const normalizedMonth = AVAILABLE_MONTHS.includes(month) ? month : (AVAILABLE_MONTHS[0] || 'December');
  const availableDays = getAvailableDaysForMonth(normalizedMonth);
  const normalizedDay = availableDays.includes(day) ? day : (availableDays[0] || '1');

  const [selectedDay, setSelectedDay] = useState<string>(normalizedDay);
  const [selectedMonth, setSelectedMonth] = useState<string>(normalizedMonth);
  const [selectedYear, setSelectedYear] = useState<string>('All Years');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  React.useEffect(() => {
    const nextMonth = AVAILABLE_MONTHS.includes(month) ? month : (AVAILABLE_MONTHS[0] || 'December');
    const daysForMonth = getAvailableDaysForMonth(nextMonth);
    const nextDay = daysForMonth.includes(day) ? day : (daysForMonth[0] || '1');
    setSelectedMonth(nextMonth);
    setSelectedDay(nextDay);
  }, [day, month]);

  const currentMonthDays = getAvailableDaysForMonth(selectedMonth);

  const handleMonthChange = (nextMonth: string) => {
    setSelectedMonth(nextMonth);
    const daysForMonth = getAvailableDaysForMonth(nextMonth);
    if (!daysForMonth.includes(selectedDay)) {
      setSelectedDay(daysForMonth[0] || '1');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(selectedDay, selectedMonth);
  };

  return (
    <header className="flex flex-col font-sans shrink-0">
      
      {/* SECTION 1: TOP NAVIGATION BAR (FIXED ON SCROLL) */}
      <div className="w-full h-[68px] shrink-0" />
      <div className="w-full h-[68px] bg-[#191e23]/95 backdrop-blur-md border-b border-white/10 shadow-xl fixed top-0 left-0 right-0 z-[70] flex-shrink-0">
        <div className="max-w-[1500px] mx-auto h-full flex items-center justify-between px-3.5 md:px-4">
            
            <div className="flex items-center gap-2 md:gap-4 shrink-0 h-full">
              <a
                href="/"
                onClick={(e) => {
                  if (onHomeClick) {
                    e.preventDefault();
                    onHomeClick();
                  }
                }}
                className="flex items-center h-full pr-3 md:pr-6 group decoration-none relative bg-transparent hover:bg-[#222830] transition-colors z-20 shrink-0"
              >
                  <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-11 h-11 md:w-12 md:h-12 rounded-full overflow-hidden flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105 shrink-0 ring-1 ring-white/15 bg-[#02081a]">
                          <img
                            src="/logo-512x512.png"
                            alt="On This Day"
                            loading="eager"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h1 className="font-sans font-black text-white text-[20px] md:text-[26px] leading-none tracking-tight whitespace-nowrap">
                            On This Day
                        </h1>
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#38b6ff] mt-0.5 lg:hidden">
                            Today in History
                        </span>
                      </div>
                  </div>
              </a>
              
              <nav className="hidden lg:flex items-center h-full">
                  {/* History */}
                  <a 
                    href="#history" 
                    onClick={(e) => { e.preventDefault(); onCategoryClick?.("history"); }}
                    className="group relative flex items-center h-full px-6 transition-all hover:bg-[#222830] hover:-translate-y-0.5"
                  >
                      <svg className="w-7 h-7 mr-3 fill-current text-gray-500 group-hover:text-[#38b6ff] transition-colors duration-300" viewBox="0 0 24 24">
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm3.3 14.71L11 12.41V7h2v4.59l3.71 3.71-1.42 1.41z"/>
                      </svg>
                      <span className="text-[18px] font-black text-gray-200 group-hover:text-white transition-colors whitespace-nowrap uppercase tracking-tight">History</span>
                      <div className="absolute bottom-0 left-4 right-4 h-[5px] bg-[#38b6ff] rounded-t-full shadow-[0_-2px_12px_rgba(56,182,255,0.6)]"></div>
                  </a>

                  {/* First Time Ever */}
                  <a 
                    href="#firsts" 
                    onClick={(e) => { e.preventDefault(); onCategoryClick?.("firsts"); }}
                    className="group relative flex items-center h-full px-6 transition-all hover:bg-[#222830] hover:-translate-y-0.5"
                  >
                      <svg className="w-7 h-7 mr-3 fill-current text-gray-500 group-hover:text-[#e91e63] transition-colors duration-300" viewBox="0 0 24 24">
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                      </svg>
                      <span className="text-[18px] font-black text-gray-200 group-hover:text-white transition-colors whitespace-nowrap uppercase tracking-tight">Firsts</span>
                      <div className="absolute bottom-0 left-4 right-4 h-[5px] bg-[#e91e63] rounded-t-full shadow-[0_-2px_12px_rgba(233,30,99,0.6)]"></div>
                  </a>

                  {/* War */}
                  <a 
                    href="#war" 
                    onClick={(e) => { e.preventDefault(); onCategoryClick?.("war"); }}
                    className="group relative flex items-center h-full px-6 transition-all hover:bg-[#222830] hover:-translate-y-0.5"
                  >
                      <svg className="w-7 h-7 mr-3 fill-current text-gray-500 group-hover:text-[#64748b] transition-colors duration-300" viewBox="0 0 24 24">
                          <path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5Z"/>
                      </svg>
                      <span className="text-[18px] font-black text-gray-200 group-hover:text-white transition-colors whitespace-nowrap uppercase tracking-tight">War</span>
                      <div className="absolute bottom-0 left-4 right-4 h-[5px] bg-[#64748b] rounded-t-full shadow-[0_-2px_12px_rgba(100,116,139,0.6)]"></div>
                  </a>

                  {/* Film & TV */}
                  <a 
                    href="#film" 
                    onClick={(e) => { e.preventDefault(); onCategoryClick?.("film"); }}
                    className="group relative flex items-center h-full px-6 transition-all hover:bg-[#222830] hover:-translate-y-0.5"
                  >
                      <svg className="w-7 h-7 mr-3 fill-current text-gray-500 group-hover:text-[#004d98] transition-colors duration-300" viewBox="0 0 24 24">
                          <path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/>
                      </svg>
                      <span className="text-[18px] font-black text-gray-200 group-hover:text-white transition-colors whitespace-nowrap uppercase tracking-tight">Film & TV</span>
                      <div className="absolute bottom-0 left-4 right-4 h-[5px] bg-[#004d98] rounded-t-full shadow-[0_-2px_12px_rgba(0,77,152,0.6)]"></div>
                  </a>

                  {/* Crimes */}
                  <a 
                    href="#crimes" 
                    onClick={(e) => { e.preventDefault(); onCategoryClick?.("crimes"); }}
                    className="group relative flex items-center h-full px-6 transition-all hover:bg-[#222830] hover:-translate-y-0.5"
                  >
                      <svg className="w-7 h-7 mr-3 fill-current text-gray-500 group-hover:text-[#ef4444] transition-colors duration-300" viewBox="0 0 24 24">
                          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 12c-2.67 0-5-1.33-5-4 0-1.33.67-2.67 2-2.67s2 1.34 3 2.67c1 1.33 1.33 2.67 2 2.67 1.33 0 2 1.34 2 2.67-1 1.33-2.33 4-4 4z"/>
                      </svg>
                      <span className="text-[18px] font-black text-gray-200 group-hover:text-white transition-colors whitespace-nowrap uppercase tracking-tight">Crimes</span>
                      <div className="absolute bottom-0 left-4 right-4 h-[5px] bg-[#ef4444] rounded-t-full shadow-[0_-2px_12px_rgba(239,68,68,0.6)]"></div>
                  </a>

                  {/* Music */}
                  <a 
                    href="#music" 
                    onClick={(e) => { e.preventDefault(); onCategoryClick?.("music"); }}
                    className="group relative flex items-center h-full px-6 transition-all hover:bg-[#222830] hover:-translate-y-0.5"
                  >
                      <svg className="w-7 h-7 mr-3 fill-current text-gray-500 group-hover:text-[#9CCC65] transition-colors duration-300" viewBox="0 0 24 24">
                          <path d="M12 3v9.28a4.39 4.39 0 0 0-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
                      </svg>
                      <span className="text-[18px] font-black text-gray-200 group-hover:text-white transition-colors whitespace-nowrap uppercase tracking-tight">Music</span>
                      <div className="absolute bottom-0 left-4 right-4 h-[5px] bg-[#9CCC65] rounded-t-full shadow-[0_-2px_12px_rgba(156,204,101,0.6)]"></div>
                  </a>

                  {/* Sport */}
                  <a 
                    href="#sport" 
                    onClick={(e) => { e.preventDefault(); onCategoryClick?.("sport"); }}
                    className="group relative flex items-center h-full px-6 transition-all hover:bg-[#222830] hover:-translate-y-0.5"
                  >
                      <svg className="w-7 h-7 mr-3 text-gray-500 group-hover:text-[#FDD835] transition-colors duration-300" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                        <polygon points="12,7 16.76,10.46 14.94,16 9.06,16 7.24,10.46" fill="currentColor" />
                        <path d="M12 7V3 M16.76 10.46l3.82-1.24 M14.94 16l2.56 3.46 M9.06 16l-2.56 3.46 M7.24 10.46l-3.82-1.24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M10 3a9 9 0 0 1 4 0l-2 2.5Z" fill="currentColor" />
                        <path d="M20.5 8a9 9 0 0 1 0 5l-2.8-1.5Z" fill="currentColor" />
                        <path d="M16 20.3a9 9 0 0 1-4 0.6l1.5-2.8Z" fill="currentColor" />
                        <path d="M12 20.9a9 9 0 0 1-4-0.6l2.5-2.2Z" fill="currentColor" />
                        <path d="M3.5 13a9 9 0 0 1 0-5l2.8 1.5Z" fill="currentColor" />
                      </svg>
                      <span className="text-[18px] font-black text-gray-200 group-hover:text-white transition-colors whitespace-nowrap uppercase tracking-tight">Sport</span>
                      <div className="absolute bottom-0 left-4 right-4 h-[5px] bg-[#FDD835] rounded-t-full shadow-[0_-2px_12px_rgba(253,216,53,0.6)]"></div>
                  </a>
              </nav>
            </div>

            {/* MOBILE MENU TOGGLE (FAR RIGHT ON MOBILE) */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="text-white flex items-center gap-2 px-3 py-2 bg-white/[0.06] hover:bg-white/10 border border-white/15 rounded-[6px] transition-all active:scale-95"
                aria-label="Open Navigation Menu"
              >
                <span className="text-[11px] font-black uppercase tracking-wider text-gray-200">Menu</span>
                <svg className="w-5 h-5 fill-current text-[#38b6ff]" viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
              </button>
            </div>
        </div>
      </div>

      {/* SECTION 2: HERO SECTION WITH SEARCH BAR */}
      <div 
        className="relative py-4 md:pt-16 md:pb-10 flex flex-col justify-center items-center bg-[#191e23] bg-cover bg-center px-3 md:px-6" 
        style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=75&w=1200&auto=format&fit=crop")',
            backgroundPosition: 'center 40%'
        }}
      >
        <div className="absolute inset-0 bg-black/55 md:bg-black/45"></div>
        <div className="relative z-10 w-full max-w-[1000px] flex flex-col items-center">
             
              <form onSubmit={handleSearch} className="w-full h-auto md:h-[64px] bg-[#23292f]/95 backdrop-blur-sm rounded-[6px] md:rounded-[4px] shadow-2xl flex flex-col md:flex-row items-stretch md:items-center overflow-hidden border border-white/20 transition-colors">

                {/* Day, Month & Year Selects Row */}
                <div className="grid grid-cols-[72px_1fr_116px] md:contents border-b md:border-b-0 border-white/15">
                  {/* Day Select */}
                  <div className="md:flex-[1] h-[46px] md:h-full flex items-center justify-center border-r border-white/15 hover:bg-[#2b3239] cursor-pointer transition-colors relative">
                      <select 
                          aria-label="Select Day"
                          value={selectedDay}
                          onChange={(e) => setSelectedDay(e.target.value)}
                          className="w-full h-full bg-transparent text-[13.5px] md:text-[15px] text-white/90 appearance-none cursor-pointer focus:outline-none pl-3 pr-6 md:px-4 font-black uppercase tracking-tight"
                      >
                          {currentMonthDays.map(d => <option key={d} value={d} className="bg-[#23292f] text-white">{d}</option>)}
                      </select>
                      <div className="absolute right-2 md:right-3 pointer-events-none text-white/70">
                          <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                  </div>

                  {/* Month Select */}
                  <div className="md:flex-[2] h-[46px] md:h-full flex items-center justify-center border-r border-white/15 hover:bg-[#2b3239] cursor-pointer transition-colors relative">
                      <select 
                          aria-label="Select Month"
                          value={selectedMonth}
                          onChange={(e) => handleMonthChange(e.target.value)}
                          className="w-full h-full bg-transparent text-[13.5px] md:text-[15px] text-white/90 appearance-none cursor-pointer focus:outline-none pl-3 pr-6 md:px-4 font-black uppercase tracking-tight truncate"
                      >
                          {AVAILABLE_MONTHS.map(m => <option key={m} value={m} className="bg-[#23292f] text-white">{m}</option>)}
                      </select>
                      <div className="absolute right-2 md:right-3 pointer-events-none text-white/70">
                          <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                  </div>

                  {/* Year Select */}
                  <div className="md:flex-[1.5] h-[46px] md:h-full flex items-center justify-center hover:bg-[#2b3239] cursor-pointer transition-colors relative">
                      <select 
                          aria-label="Select Year"
                          value={selectedYear}
                          onChange={(e) => setSelectedYear(e.target.value)}
                          className="w-full h-full bg-transparent text-[13.5px] md:text-[15px] text-white/90 appearance-none cursor-pointer focus:outline-none pl-2.5 pr-6 md:px-4 font-black uppercase tracking-tight truncate"
                      >
                          <option value="All Years" className="bg-[#23292f] text-white">All Years</option>
                          {ALL_YEARS_OPTIONS.map(y => <option key={y} value={y} className="bg-[#23292f] text-white">{y}</option>)}
                      </select>
                      <div className="absolute right-2 md:right-3 pointer-events-none text-white/70">
                          <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                  </div>
                </div>

                <button 
                    type="submit"
                    className="h-[44px] md:h-full w-full md:w-[200px] bg-[#009eff] text-white font-black text-[15px] md:text-[18px] hover:bg-[#008ce6] transition-all shrink-0 flex items-center justify-center uppercase tracking-widest active:scale-95"
                >
                    {isLoading ? (
                        <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                        "Search"
                    )}
                </button>
             </form>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-[#161b22] z-[100] flex flex-col items-center overflow-y-auto lg:hidden">
          <div className="w-full h-[85px] shrink-0 flex justify-between items-center px-6 border-b border-white/5">
            <h2 className="text-white text-[24px] font-black uppercase tracking-tighter">Categories</h2>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white p-2">
              <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          </div>
          <div className="w-full p-4 grid grid-cols-2 gap-4 auto-rows-fr">
            {[
              { name: 'HISTORY', code: 'history', color: '#38b6ff', path: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm3.3 14.71L11 12.41V7h2v4.59l3.71 3.71-1.42 1.41z'},
              { name: 'FIRSTS', code: 'firsts', color: '#e91e63', path: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z'},
              { name: 'WAR', code: 'war', color: '#64748b', path: 'M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5Z'},
              { name: 'FILM', code: 'film', color: '#004d98', path: 'M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z'},
              { name: 'CRIMES', code: 'crimes', color: '#ef4444', path: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 12c-2.67 0-5-1.33-5-4 0-1.33.67-2.67 2-2.67s2 1.34 3 2.67c1 1.33 1.33 2.67 2 2.67 1.33 0 2 1.34 2 2.67-1 1.33-2.33 4-4 4z'},
              { name: 'MUSIC', code: 'music', color: '#9CCC65', path: 'M12 3v9.28a4.39 4.39 0 0 0-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z'},
              { name: 'SPORT', code: 'sport', color: '#FDD835', icon: (
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <polygon points="12,7 16.76,10.46 14.94,16 9.06,16 7.24,10.46" fill="currentColor" />
                  <path d="M12 7V3 M16.76 10.46l3.82-1.24 M14.94 16l2.56 3.46 M9.06 16l-2.56 3.46 M7.24 10.46l-3.82-1.24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M10 3a9 9 0 0 1 4 0l-2 2.5Z" fill="currentColor" />
                  <path d="M20.5 8a9 9 0 0 1 0 5l-2.8-1.5Z" fill="currentColor" />
                  <path d="M16 20.3a9 9 0 0 1-4 0.6l1.5-2.8Z" fill="currentColor" />
                  <path d="M12 20.9a9 9 0 0 1-4-0.6l2.5-2.2Z" fill="currentColor" />
                  <path d="M3.5 13a9 9 0 0 1 0-5l2.8 1.5Z" fill="currentColor" />
                </svg>
              )}
            ].map((cat, i) => (
              <a 
                href={`#${cat.code}`} 
                key={i} 
                onClick={(e) => { e.preventDefault(); onCategoryClick?.(cat.code); setIsMobileMenuOpen(false); }}
                className="bg-[#1f242c] rounded-md relative overflow-hidden flex flex-col items-center justify-center p-6 border border-white/5 shadow-md hover:bg-[#252b36] transition-colors"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[4px]" style={{ backgroundColor: cat.color }}></div>
                <div className="mb-3" style={{ color: cat.color }}>
                  {cat.icon ? cat.icon : <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d={cat.path}/></svg>}
                </div>
                <span className="text-white font-black text-[16px] uppercase tracking-wide">{cat.name}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;