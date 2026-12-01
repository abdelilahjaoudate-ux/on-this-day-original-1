import React from 'react';

interface Quote {
  author: string;
  text: string;
}

interface QuotesFromTheGreatsProps {
  month?: string;
  day?: string;
  dayQuote?: Quote;
  dayQuotes?: Quote[];
}

// Highly curated pool of 50 timeless, legendary quotes from across history
const QUOTES_POOL: Quote[] = [
  {
    author: "Aristotle",
    text: "Knowing yourself is the beginning of all wisdom."
  },
  {
    author: "Marcus Aurelius",
    text: "You have power over your mind - not outside events. Realize this, and you will find strength."
  },
  {
    author: "Seneca",
    text: "Luck is what happens when preparation meets opportunity."
  },
  {
    author: "Marcus Tullius Cicero",
    text: "To be ignorant of what occurred before you were born is to remain always a child."
  },
  {
    author: "Socrates",
    text: "The only true wisdom is in knowing you know nothing."
  },
  {
    author: "Plato",
    text: "The measure of a man is what he does with power."
  },
  {
    author: "Hypatia",
    text: "Reserve your right to think, for even to think wrongly is better than not to think at all."
  },
  {
    author: "Lao Tzu",
    text: "A journey of a thousand miles begins with a single step."
  },
  {
    author: "Confucius",
    text: "Our greatest glory is not in never falling, but in rising every time we fall."
  },
  {
    author: "Rumi",
    text: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself."
  },
  {
    author: "Omar Khayyam",
    text: "Be happy for this moment. This moment is your life."
  },
  {
    author: "Leonardo da Vinci",
    text: "Learning never exhausts the mind."
  },
  {
    author: "Galileo Galilei",
    text: "You cannot teach a man anything; you can only help him find it within himself."
  },
  {
    author: "Isaac Newton",
    text: "If I have seen further it is by standing on the shoulders of Giants."
  },
  {
    author: "Ada Lovelace",
    text: "That brain of mine is something more than merely mortal; as time will show."
  },
  {
    author: "Marie Curie",
    text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less."
  },
  {
    author: "Albert Einstein",
    text: "In the middle of difficulty lies opportunity."
  },
  {
    author: "Nikola Tesla",
    text: "The present is theirs; the future, for which I really worked, is mine."
  },
  {
    author: "Charles Darwin",
    text: "It is not the strongest of the species that survives, nor the most intelligent that survives. It is the one that is most adaptable to change."
  },
  {
    author: "Stephen Hawking",
    text: "Intelligence is the ability to adapt to change."
  },
  {
    author: "Jane Austen",
    text: "There is no charm equal to tenderness of heart."
  },
  {
    author: "Mary Shelley",
    text: "The beginning of always is a very sweet and solemn time."
  },
  {
    author: "Virginia Woolf",
    text: "No need to hurry. No need to sparkle. No need to be anybody but oneself."
  },
  {
    author: "Ralph Waldo Emerson",
    text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment."
  },
  {
    author: "Henry David Thoreau",
    text: "Go confidently in the direction of your dreams. Live the life you have imagined."
  },
  {
    author: "Walt Whitman",
    text: "Keep your face always toward the sunshine - and shadows will fall behind you."
  },
  {
    author: "Emily Dickinson",
    text: "Hope is the thing with feathers that perches in the soul."
  },
  {
    author: "Mark Twain",
    text: "The secret of getting ahead is getting started."
  },
  {
    author: "Oscar Wilde",
    text: "Be yourself; everyone else is already taken."
  },
  {
    author: "Rabindranath Tagore",
    text: "You can't cross the sea merely by standing and staring at the water."
  },
  {
    author: "Mahatma Gandhi",
    text: "Be the change that you wish to see in the world."
  },
  {
    author: "Nelson Mandela",
    text: "It always seems impossible until it's done."
  },
  {
    author: "Eleanor Roosevelt",
    text: "The future belongs to those who believe in the beauty of their dreams."
  },
  {
    author: "Helen Keller",
    text: "Optimism is the faith that leads to achievement. Nothing can be done without hope and confidence."
  },
  {
    author: "Winston Churchill",
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts."
  },
  {
    author: "Martin Luther King Jr.",
    text: "Faith is taking the first step even when you don't see the whole staircase."
  },
  {
    author: "Abraham Lincoln",
    text: "In the end, it's not the years in your life that count. It's the life in your years."
  },
  {
    author: "George Washington Carver",
    text: "Where there is no vision, there is no hope."
  },
  {
    author: "Frederick Douglass",
    text: "If there is no struggle, there is no progress."
  },
  {
    author: "Maya Angelou",
    text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel."
  },
  {
    author: "Toni Morrison",
    text: "If there's a book that you want to read, but it hasn't been written yet, then you must write it."
  },
  {
    author: "James Baldwin",
    text: "Not everything that is faced can be changed, but nothing can be changed until it is faced."
  },
  {
    author: "Khalil Gibran",
    text: "Trust in dreams, for in them is hidden the gate to eternity."
  },
  {
    author: "Sun Tzu",
    text: "In the midst of chaos, there is also opportunity."
  },
  {
    author: "Alan Turing",
    text: "Those who can imagine anything, can create the impossible."
  },
  {
    author: "Rosalind Franklin",
    text: "Science and everyday life cannot and should not be separated."
  },
  {
    author: "J. R. R. Tolkien",
    text: "Not all those who wander are lost."
  },
  {
    author: "C.S. Lewis",
    text: "You are never too old to set another goal or to dream a new dream."
  },
  {
    author: "Arthur C. Clarke",
    text: "The only way to discover the limits of the possible is to venture a little way past them into the impossible."
  },
  {
    author: "Antoine de Saint-Exupéry",
    text: "What makes the desert beautiful is that somewhere it hides a well."
  }
];

// Helper to generate a stable, deterministic hash from the date string
const getHashCode = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

const QuotesFromTheGreats: React.FC<QuotesFromTheGreatsProps> = ({ month = "January", day = "1", dayQuote, dayQuotes }) => {
  // If static custom dayQuotes are provided, use them directly!
  if (dayQuotes && dayQuotes.length >= 1) {
    return (
      <div className="mb-10 bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden p-3.5 md:p-6 shadow-md transition-colors duration-300" id="quotes-from-the-greats-section">
        <div className="flex items-start gap-3 border-b border-gray-150 dark:border-gray-800 pb-3 mb-3 md:pb-5 md:mb-5">
          <div className="flex flex-col text-left">
            <h3 className="text-[19px] md:text-[26px] font-black text-[#7c3aed] dark:text-[#a855f7] uppercase tracking-wide leading-none mb-1">
              Quotes from the Greats
            </h3>
            <span className="text-gray-500 dark:text-[#c084fc] text-[11px] md:text-[14px] font-bold uppercase tracking-widest pt-0.5">
              ECHOES OF WISDOM FOR {month.toUpperCase()} {day}
            </span>
          </div>
        </div>

        <div className="flex flex-col space-y-3 md:space-y-4 w-full">
          {dayQuotes.slice(0, 5).map((quote, index) => (
            <div key={index} className="w-full bg-slate-50/50 dark:bg-[#1f2937]/50 border border-gray-200 dark:border-gray-800 hover:border-[#7c3aed]/25 dark:hover:border-[#a855f7]/30 hover:shadow-sm dark:hover:shadow-none transition-all duration-300 p-3.5 md:py-6 md:px-8 rounded-xl flex flex-col items-center justify-center text-center gap-1.5 md:gap-2.5">
              <span className="text-[#0284c7] dark:text-[#38bdf8] text-[14px] md:text-[18px] font-black uppercase tracking-wider leading-none">
                {quote.author}
              </span>
              <span className="w-full max-w-none italic font-serif font-light text-gray-800 dark:text-slate-300 text-[15.5px] md:text-[20px] leading-[1.45] md:leading-relaxed">
                "{quote.text}"
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const dateKey = `${month}-${day}`;
  const seed = getHashCode(dateKey);

  // Select 2 secondary quotes from the pool deterministically based on date, avoiding duplicate authors
  const finalPoolQuotes: Quote[] = [];
  let attempt = 0;

  while (finalPoolQuotes.length < 2 && attempt < 100) {
    const poolIndex = (seed + attempt * 47) % QUOTES_POOL.length;
    const candidate = QUOTES_POOL[poolIndex];
    
    // Avoid repeating the author if we already have it in dayQuote or in finalPoolQuotes
    const isAlreadyFeatured = !!(dayQuote && dayQuote.author && candidate?.author && dayQuote.author.toLowerCase() === candidate.author.toLowerCase());
    const isAlreadyInSelection = finalPoolQuotes.some(q => q.author && candidate?.author && q.author.toLowerCase() === candidate.author.toLowerCase());

    if (!isAlreadyFeatured && !isAlreadyInSelection) {
      finalPoolQuotes.push(candidate);
    }
    attempt++;
  }

  // Fallback if needed
  if (finalPoolQuotes.length < 2) {
    finalPoolQuotes.push(QUOTES_POOL[0]);
    finalPoolQuotes.push(QUOTES_POOL[1]);
  }

  return (
    <div className="mb-10 bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden p-3.5 md:p-6 shadow-md transition-colors duration-300" id="quotes-from-the-greats-section">
      {/* Header section with proper colors for light and dark modes */}
      <div className="flex items-start gap-3 border-b border-gray-150 dark:border-gray-800 pb-3 mb-3 md:pb-5 md:mb-5">
        <div className="flex flex-col text-left">
          <h3 className="text-[19px] md:text-[26px] font-black text-[#7c3aed] dark:text-[#a855f7] uppercase tracking-wide leading-none mb-1">
            Quotes from the Greats
          </h3>
          <span className="text-gray-500 dark:text-[#c084fc] text-[11px] md:text-[14px] font-bold uppercase tracking-widest pt-0.5">
            ECHOES OF WISDOM FOR {month.toUpperCase()} {day}
          </span>
        </div>
      </div>

      {/* Quotes list */}
      <div className="flex flex-col space-y-3 md:space-y-4 w-full">
        {dayQuote && dayQuote.text?.trim() && (
          <div className="w-full bg-slate-50/50 dark:bg-[#1f2937]/50 border border-gray-200 dark:border-gray-800 hover:border-[#7c3aed]/25 dark:hover:border-[#a855f7]/30 hover:shadow-sm dark:hover:shadow-none transition-all duration-300 p-3.5 md:py-6 md:px-8 rounded-xl flex flex-col items-center justify-center text-center gap-1.5 md:gap-2.5">
            <span className="text-[#0284c7] dark:text-[#38bdf8] text-[14px] md:text-[18px] font-black uppercase tracking-wider leading-none">
              {dayQuote.author}
            </span>
            <span className="w-full max-w-none italic font-serif font-light text-gray-800 dark:text-slate-300 text-[15.5px] md:text-[20px] leading-[1.45] md:leading-relaxed">
              "{dayQuote.text}"
            </span>
          </div>
        )}

        {/* Dynamic pool quotes */}
        {finalPoolQuotes.map((quote, index) => (
          <div key={index} className="w-full bg-slate-50/50 dark:bg-[#1f2937]/50 border border-gray-200 dark:border-gray-800 hover:border-[#7c3aed]/25 dark:hover:border-[#a855f7]/30 hover:shadow-sm dark:hover:shadow-none transition-all duration-300 p-3.5 md:py-6 md:px-8 rounded-xl flex flex-col items-center justify-center text-center gap-1.5 md:gap-2.5">
            <span className="text-[#0284c7] dark:text-[#38bdf8] text-[14px] md:text-[18px] font-black uppercase tracking-wider leading-none">
              {quote.author}
            </span>
            <span className="w-full max-w-none italic font-serif font-light text-gray-800 dark:text-slate-300 text-[15.5px] md:text-[20px] leading-[1.45] md:leading-relaxed">
              "{quote.text}"
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuotesFromTheGreats;
