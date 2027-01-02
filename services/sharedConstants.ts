import { DayData } from "../types";
import { STATIC_FIGURES_IMAGES } from "./staticFiguresImages";
import { normalizePortraitRecord } from "./imageUtils";

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const DAYS = Array.from({ length: 31 }, (_, i) => (i + 1).toString());

export const AVAILABLE_ARCHIVE_DAYS: Record<string, string[]> = {
  January: ['1', '2'],
  December: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31'],
};

export const AVAILABLE_MONTHS: string[] = Object.keys(AVAILABLE_ARCHIVE_DAYS);

export function getAvailableDaysForMonth(month: string): string[] {
  return AVAILABLE_ARCHIVE_DAYS[month] || [];
}

export function getOrderedAvailableDates(): Array<{ month: string; day: string }> {
  const ordered: Array<{ month: string; day: string }> = [];
  for (const month of MONTHS) {
    const days = AVAILABLE_ARCHIVE_DAYS[month];
    if (days && days.length > 0) {
      for (const day of days) {
        ordered.push({ month, day });
      }
    }
  }
  return ordered;
}

export const YEARS_EXPLORER = Array.from({ length: 12 }, (_, i) => (2025 - i).toString());

export const FAMOUS_FIGURES_IMAGES: Record<string, string> = normalizePortraitRecord({
  "Historical_Fallback": "https://images.unsplash.com/photo-1585642922950-747f528641a1?q=80&w=400&auto=format&fit=crop",
  ...STATIC_FIGURES_IMAGES,
  "Morris Chestnut": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Morris_Chestnut_in_2010_by_Gage_Skidmore.jpg/330px-Morris_Chestnut_in_2010_by_Gage_Skidmore.jpg",
  "Antonie van Leeuwenhoek": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Anthonie_van_Leeuwenhoek_%281632-1723%29._Natuurkundige_te_Delft_Rijksmuseum_SK-A-957.jpeg/330px-Anthonie_van_Leeuwenhoek_%281632-1723%29._Natuurkundige_te_Delft_Rijksmuseum_SK-A-957.jpeg",
  "Sarah Josepha Hale": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Sarah_Hale_portrait.jpg/330px-Sarah_Hale_portrait.jpg",
  "Belva Ann Lockwood": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Belva_Ann_Lockwood_between_1865_and_1880_-_%284%29_%28cropped%29.jpg/330px-Belva_Ann_Lockwood_between_1865_and_1880_-_%284%29_%28cropped%29.jpg",
  "Bob Kane": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Bob_Kane_1966_photo.jpg/330px-Bob_Kane_1966_photo.jpg",
  "Y. A. Tittle": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Tittle_1961_Topps_%28cropped%29.jpg/330px-Tittle_1961_Topps_%28cropped%29.jpg",
  "J. P. \"The Big Bopper\" Richardson": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/The_Big_Bopper.jpg/330px-The_Big_Bopper.jpg",
  "Kevin Kline": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/DisclaimerBFILFF101024_%2838_of_113%29_%2854062484655%29_%28cropped%29.jpg/330px-DisclaimerBFILFF101024_%2838_of_113%29_%2854062484655%29_%28cropped%29.jpg",
  "Bill Wyman": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/MickFltwoodPall250220-62_%28cropped%29.jpg/330px-MickFltwoodPall250220-62_%28cropped%29.jpg",
  "F. Murray Abraham": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/FMurrayAbraham-byPhilipRomano2.jpg/330px-FMurrayAbraham-byPhilipRomano2.jpg",
  "Drake": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Drake_at_The_Carter_Effect_2017_%2836818935200%29_%28cropped%29.jpg/330px-Drake_at_The_Carter_Effect_2017_%2836818935200%29_%28cropped%29.jpg",
  "Monica": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Monica_Sep_2019_%282%29.png/330px-Monica_Sep_2019_%282%29.png",
  "Jaylen Brown": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Celtics_at_Wizards_2024-12-015_%28cropped%29_%28cropped%29.jpg/330px-Celtics_at_Wizards_2024-12-015_%28cropped%29_%28cropped%29.jpg",
  "Rosa Parks": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Rosa_Parks%2C_November_1956_%28cropped%29.jpg/330px-Rosa_Parks%2C_November_1956_%28cropped%29.jpg",
  "Jackie Robinson": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Jackie_Robinson%2C_NPG_97_135.jpg/330px-Jackie_Robinson%2C_NPG_97_135.jpg",
  "Christian Dior": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Dior_r%C3%A9volutionne_la_haute-couture._Paris_Mus%C3%A9es_20230526160357.jpg/330px-Dior_r%C3%A9volutionne_la_haute-couture._Paris_Mus%C3%A9es_20230526160357.jpg",
  "Tycho Brahe": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Portr%C3%A4tt_av_Tycho_Brahe_-_Skoklosters_slott_-_90153.tif/lossy-page1-330px-Portr%C3%A4tt_av_Tycho_Brahe_-_Skoklosters_slott_-_90153.tif.jpg",
  "Fats Domino": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Fats_Domino_in_Amsterdam_1962_%28crop%29.jpg/330px-Fats_Domino_in_Amsterdam_1962_%28crop%29.jpg",
  "Raúl Juliá": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Raul_Julia_-_Dracula.jpg/330px-Raul_Julia_-_Dracula.jpg",
  "Engelbert Humperdinck": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Humperdinck_Postcard-1910.jpg/330px-Humperdinck_Postcard-1910.jpg",
  "Edgar Rice Burroughs": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/BurroughsEdgarRice.jpg/330px-BurroughsEdgarRice.jpg",
  "Francis William Aston": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Francis_William_Aston.jpg",
  "Yvonne De Carlo": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Yvonne_De_Carlo_1940s_photograph_%28cropped%29.jpg/330px-Yvonne_De_Carlo_1940s_photograph_%28cropped%29.jpg",
  "Rocky Marciano": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Rocky_Marciano_%28cropped%29.jpg/330px-Rocky_Marciano_%28cropped%29.jpg",
  "Ann Richards": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Ann_Richards%2C_Governor_of_Texas_02.jpg/330px-Ann_Richards%2C_Governor_of_Texas_02.jpg",
  "Lily Tomlin": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Lily_Tomlin_in_2014.jpg/330px-Lily_Tomlin_in_2014.jpg",
  "Barry Gibb": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Barry_Gibb-Glasto17-198_%2835455982371%29_%28cropped%29.jpg/330px-Barry_Gibb-Glasto17-198_%2835455982371%29_%28cropped%29.jpg",
  "Gloria Estefan": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Gloria_Estefan_in_2017.jpg/330px-Gloria_Estefan_in_2017.jpg",
  "Padma Lakshmi": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Padma_Lakshmi_2022_03.jpg/330px-Padma_Lakshmi_2022_03.jpg",
  "Carlos Sainz Jr.": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Carlos_Sainz_at_the_83rd_Venice_FILM_festival-9_%28cropped%29.jpg/330px-Carlos_Sainz_at_the_83rd_Venice_FILM_festival-9_%28cropped%29.jpg",
  "Zendaya": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Zendaya-byPhilipRomano.jpg/330px-Zendaya-byPhilipRomano.jpg",
  "Jacques Cartier": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Jacques_Cartier_1851-1852.jpg/330px-Jacques_Cartier_1851-1852.jpg",
  "Louis XIV": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Louis_XIV_of_France.jpg/330px-Louis_XIV_of_France.jpg",
  "William Clark": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Portrait_of_William_Clark_%28cropped%29.jpg/330px-Portrait_of_William_Clark_%28cropped%29.jpg",
  "Siegfried Sassoon": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Siegfried_Sassoon_by_George_Charles_Beresford_%281915%29.jpg/330px-Siegfried_Sassoon_by_George_Charles_Beresford_%281915%29.jpg",
  "Ethel Waters": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Ethel_Waters_Warnecke.jpg/330px-Ethel_Waters_Warnecke.jpg",
  "Jimmy Buffett": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Jimmy_Buffett_%281980_Promo_Photo%29.jpg/330px-Jimmy_Buffett_%281980_Promo_Photo%29.jpg"
});

export const GLOBAL_IMAGE_CACHE: Record<string, string> = {
  ...FAMOUS_FIGURES_IMAGES
};

export const DEFAULT_HISTORY_DATA: DayData = {
  date: "Unknown",
  headline: "Historical Archive",
  events: [],
  birthdays: [],
  celebrities: [],
  deaths: [],
  weddings: [],
  divorces: [],
  historicalFigures: { authors: [], scientists: [], revolutionaries: [], kings: [], inventors: [] },
  quote: { text: "History is a gallery of pictures in which there are few originals and many copies.", author: "Alexis de Tocqueville" },
  trending: [],
  film: [],
  music: [],
  sport: [],
  funFact: { text: "Each day holds a unique place in the tapestry of time.", year: "N/A" },
  didYouKnow: { text: "You are exploring the digital archive of human history." },
  firstTimeEver: [],
  sidebar: {
    famousBirthdaysThroughAges: [],
    historicalFact: { text: "The archive is being updated with new records.", year: "2024" },
    todaysStars: [],
    inventionArchive: [],
    historicalRecords: []
  }
};
