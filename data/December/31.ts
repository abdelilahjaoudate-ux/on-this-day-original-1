import { DayData } from "../../types";
import { dec31EventsArticles } from "./dec31/eventsArticles";
import { dec31FirstTimeArticles } from "./dec31/firstTimeArticles";
import { dec31WarArticles } from "./dec31/warArticles";
import { dec31FilmArticles } from "./dec31/filmArticles";
import { dec31CrimesArticles } from "./dec31/crimesArticles";
import { dec31MusicArticles } from "./dec31/musicArticles";
import { dec31SportArticles } from "./dec31/sportArticles";
import { dec31BirthdaysArticles } from "./dec31/birthdaysArticles";
import { dec31CelebritiesArticles } from "./dec31/celebritiesArticles";
import { dec31DeathsArticles } from "./dec31/deathsArticles";

export const December31Data: DayData = {
  date: "December 31",
  headline: "Panama Canal Handover, Soviet Union Ends, and East India Charter",
  events: [
    {
      id: "dec31_1",
      year: "1999",
      title: "United States Transfers Full Sovereignty Over Panama Canal Under Historic Treaties",
      imageLabel: "Panama Canal Sovereignty Transfer",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Container_ship_Herma_P_003.jpg",
      featuredImage: {
        title: "Panama Canal Sovereignty Transfer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Container_ship_Herma_P_003.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Panama_Canal",
        credit: "Wikimedia Commons"
      },
      text: "United States authorities transfer full sovereignty and operation of the Panama Canal and Canal Zone to Panama under the bilateral Torrijos-Carter Treaties.\n[FEATURED_IMAGE]\nTitle: Panama Canal Sovereignty Transfer\nURL: https://upload.wikimedia.org/wikipedia/commons/9/9e/Container_ship_Herma_P_003.jpg\nCaption: A cargo vessel navigates the locks of the Panama Canal, whose full control passed to Panama on December 31, 1999.\n[/FEATURED_IMAGE]",
      article: dec31EventsArticles.dec31_1_panama_canal_transfer_1999
    },
    {
      id: "dec31_2",
      year: "1600",
      title: "Queen Elizabeth Grants Royal Charter Launching English East India Company Trade",
      text: "Queen Elizabeth I grants a royal charter to the East India Company in London to launch centuries of English maritime trade and commercial expansion across Asia.",
      article: dec31EventsArticles.dec31_2_east_india_company_charter_1600
    },
    {
      id: "dec31_3",
      year: "1906",
      title: "Mozaffar ad Din Shah Signs Iran First Constitution Establishing Elected Parliament",
      text: "Monarch Mozaffar ad-Din Shah Qajar signs the Persian Constitution in Tehran to establish Iran's first elected parliament and limit royal authority under law.",
      article: dec31EventsArticles.dec31_3_persian_constitution_signed_1906
    },
    {
      id: "dec31_4",
      year: "1991",
      title: "Central Institutions of Soviet Union Cease Operations Formally Completing Legal Dissolution",
      text: "Central institutions of the Soviet Union formally cease operations at midnight in Moscow to complete the superpower's legal dissolution into fifteen new republics.",
      article: dec31EventsArticles.dec31_4_soviet_union_dissolves_1991
    },
    {
      id: "dec31_5",
      year: "2019",
      title: "Wuhan Health Authorities Alert World Health Organization About Unusual Pneumonia Cluster",
      text: "Medical officials in Wuhan notify the World Health Organization China office about an unusual viral pneumonia cluster in the earliest official COVID-19 alert.",
      article: dec31EventsArticles.dec31_5_wuhan_who_pneumonia_alert_2019
    },
    {
      id: "dec31_6",
      year: "2023",
      title: "Queen Margrethe Surprises Denmark Announcing Her Abdication During New Year Address",
      text: "Danish Queen Margrethe II surprises the nation in her live New Year's Eve address by announcing she will abdicate in favor of Crown Prince Frederik.",
      article: dec31EventsArticles.dec31_6_queen_margrethe_abdication_2023
    }
  ],
  firstTimeEver: [
    {
      id: "dec31_fte_1",
      year: "1923",
      title: "BBC Engineers Broadcast Big Ben Midnight Chimes Live on Radio First Time",
      text: "BBC engineers place a microphone on a nearby Westminster roof to broadcast the midnight chimes of Big Ben live across British wireless sets for the first time.",
      article: dec31FirstTimeArticles.dec31_fte_1_bbc_big_ben_broadcast_1923
    },
    {
      id: "dec31_fte_2",
      year: "1956",
      title: "Televiziunea Romana Launches Official Public Television Broadcasts From Bucharest Studio",
      text: "State broadcaster Televiziunea Română airs its inaugural television broadcast from a modest Bucharest studio to launch public television across Romania.",
      article: dec31FirstTimeArticles.dec31_fte_2_televiziunea_romana_launch_1956
    },
    {
      id: "dec31_fte_3",
      year: "1963",
      title: "Colonial Authorities Dissolve Central African Federation Paving Independence Path",
      text: "British authorities dissolve the Federation of Rhodesia and Nyasaland at year's end, opening clear paths to independent statehood for both Malawi and Zambia.",
      article: dec31FirstTimeArticles.dec31_fte_3_central_african_federation_dissolved_1963
    },
    {
      id: "dec31_fte_4",
      year: "1998",
      title: "European Central Bankers Lock Exchange Rates Launching Historic Euro Currency",
      text: "European Union officials lock irrevocable fixed exchange rates among eleven member currencies at midnight to launch the single euro currency across financial markets.",
      article: dec31FirstTimeArticles.dec31_fte_4_euro_exchange_rates_locked_1998
    },
    {
      id: "dec31_fte_5",
      year: "2001",
      title: "Rwanda Unveils New National Flag Coat of Arms and Anthem Promoting Unity",
      text: "Rwanda unveils a redesigned blue, yellow, and green national flag alongside a new anthem and emblem in Kigali to promote reconciliation after genocide.",
      article: dec31FirstTimeArticles.dec31_fte_5_rwanda_new_flag_anthem_2001
    },
    {
      id: "dec31_fte_6",
      year: "2009",
      title: "Shanghai Opens Initial Metro Line Eleven Linking Northwestern Jiading Suburban Communities",
      text: "Shanghai inaugurates commercial service on the first 33-kilometer stretch of Metro Line 11 linking Jiading North and Jiangsu Road across sixteen stations.",
      article: dec31FirstTimeArticles.dec31_fte_6_shanghai_metro_line_11_2009
    }
  ],
  war: [
    {
      id: "dec31_war_1",
      year: "1435",
      title: "Poland and Teutonic Order Sign Peace of Brzesc Kujawski Ending Four Year War",
      text: "Delegates from Poland, Lithuania, and the Teutonic Order sign the Peace of Brześć Kujawski to end four years of Baltic warfare and curb knightly expansion.",
      article: dec31WarArticles.dec31_war_1_peace_of_brzesc_kujawski_1435
    },
    {
      id: "dec31_war_2",
      year: "1775",
      title: "British Defenders Under Guy Carleton Repel Continental Assault on Quebec City",
      text: "British soldiers under Governor Guy Carleton repel a snowstorm assault on Quebec City, killing General Richard Montgomery and wounding Benedict Arnold.",
      article: dec31WarArticles.dec31_war_2_battle_of_quebec_1775
    },
    {
      id: "dec31_war_3",
      year: "1942",
      title: "Royal Navy Destroyers Outmaneuver German Cruisers Protecting Arctic Convoy to Murmansk",
      text: "Outnumbered British destroyers defend Allied Arctic Convoy JW 51B against heavier German cruisers in the freezing Barents Sea to save cargo bound for Russia.",
      article: dec31WarArticles.dec31_war_3_battle_of_barents_sea_1942
    },
    {
      id: "dec31_war_4",
      year: "1965",
      title: "Army Commander Jean Bedel Bokassa Topples Government in Saint Sylvestre Coup",
      text: "Colonel Jean-Bédel Bokassa stages the Saint-Sylvestre military coup in Bangui to topple President David Dacko and seize control of the Central African Republic.",
      article: dec31WarArticles.dec31_war_4_bokassa_saint_sylvestre_coup_1965
    },
    {
      id: "dec31_war_5",
      year: "2006",
      title: "Ethiopian and Somali Government Forces Assault Islamist Militias Near River Town Jilib",
      text: "Ethiopian and Somali transitional troops shell Islamic Courts Union lines near Jilib along the Juba River in the final major fight before entering Kismayo.",
      article: dec31WarArticles.dec31_war_5_battle_of_jilib_somalia_2006
    },
    {
      id: "dec31_war_6",
      year: "2022",
      title: "Russian Forces Launch Daytime Missile and Drone Barrage Against Kyiv Power Grids",
      text: "Russian forces fire cruise missiles and attack drones at Kyiv and Ukrainian cities on New Year's Eve, damaging hotels and homes while targeting energy grids.",
      article: dec31WarArticles.dec31_war_6_russia_new_year_kyiv_strikes_2022
    }
  ],
  film: [
    {
      id: "dec31_film_1",
      year: "1950",
      title: "Martin and Lewis Headline First Starring Comedy Feature At War with the Army",
      text: "Comedy team Dean Martin and Jerry Lewis headline their first top-billed movie in Hal Walker's military farce At War with the Army to ignite box-office mania.",
      article: dec31FilmArticles.dec31_film_1_at_war_with_the_army_1950
    },
    {
      id: "dec31_film_2",
      year: "1959",
      title: "Soyuzmultfilm Studios Premieres Hand Drawn Feature The Adventures of Buratino",
      text: "Soviet animation studio Soyuzmultfilm premieres its richly colored feature The Adventures of Buratino, adapting Aleksey Tolstoy's Pinocchio fable for audiences.",
      article: dec31FilmArticles.dec31_film_2_adventures_of_buratino_1959
    },
    {
      id: "dec31_film_3",
      year: "1970",
      title: "Rajinder Singh Bedi Releases Acclaimed Hindi Drama Dastak Across India",
      text: "Author Rajinder Singh Bedi debuts his acclaimed Hindi social drama Dastak, winning National Film Awards for leads Sanjeev Kumar and newcomer Rehana Sultan.",
      article: dec31FilmArticles.dec31_film_3_dastak_hindi_film_1970
    },
    {
      id: "dec31_film_4",
      year: "2008",
      title: "Edward Zwick World War Drama Defiance Opens Starring Daniel Craig as Bielski",
      text: "Director Edward Zwick releases wartime drama Defiance starring Daniel Craig and Liev Schreiber as Jewish brothers sheltering over a thousand Belarusians in forest.",
      article: dec31FilmArticles.dec31_film_4_defiance_edward_zwick_2008
    },
    {
      id: "dec31_film_5",
      year: "2021",
      title: "Maggie Gyllenhaal Directorial Debut The Lost Daughter Releases Worldwide on Netflix",
      text: "Actress Maggie Gyllenhaal debuts as director on Netflix with Elena Ferrante adaptation The Lost Daughter, earning Olivia Colman and Jessie Buckley Oscar nods.",
      article: dec31FilmArticles.dec31_film_5_the_glory_daughter_lost_netflix_2021
    }
  ],
  crimes: [
    {
      id: "dec31_crime_1",
      year: "1898",
      title: "French Serial Killer Joseph Vacher Executed by Guillotine in Bourg en Bresse",
      text: "Convicted French serial killer Joseph Vacher dies under the guillotine in Bourg-en-Bresse after confessing to eleven savage rural murders across France.",
      article: dec31CrimesArticles.dec31_crime_1_joseph_vacher_execution_1898
    },
    {
      id: "dec31_crime_2",
      year: "1986",
      title: "Disgruntled Workers Set Fatal Arson Fire Inside San Juan Dupont Plaza Hotel",
      text: "Three angry workers ignite hotel furniture inside San Juan's Dupont Plaza Hotel during a labor strike, sparking an inferno that kills ninety-seven guests and staff.",
      article: dec31CrimesArticles.dec31_crime_2_dupont_plaza_hotel_arson_1986
    },
    {
      id: "dec31_crime_3",
      year: "1993",
      title: "Triple Murder at Rural Nebraska Farmhouse Claims Brandon Teena and Friends",
      text: "Gunmen shoot Brandon Teena, Lisa Lambert, and Phillip DeVine at a rural farmhouse near Humboldt, Nebraska, days after Brandon reported a prior assault.",
      article: dec31CrimesArticles.dec31_crime_3_brandon_teena_humboldt_murders_1993
    },
    {
      id: "dec31_crime_4",
      year: "2010",
      title: "Bomb Blast at Abuja Barracks Market Kills Civilians on New Year Eve",
      text: "A bomb explodes inside a bustling evening market beside Abuja's Mogadishu army barracks in Nigeria, killing four civilians and injuring dozens of shoppers.",
      article: dec31CrimesArticles.dec31_crime_4_abuja_mammy_market_bombing_2010
    },
    {
      id: "dec31_crime_5",
      year: "2014",
      title: "Suicide Bomber Targets Packed Yemen Cultural Hall During Holiday Gathering",
      text: "A suicide bomber infiltrates a packed cultural center in Ibb, Yemen, during a Mawlid celebration, killing forty-nine people and wounding scores more.",
      article: dec31CrimesArticles.dec31_crime_5_ibb_yemen_cultural_center_bombing_2014
    }
  ],
  music: [
    {
      id: "dec31_music_1",
      year: "1966",
      title: "The Monkees Reach Number One With Neil Diamond Hit Im a Believer",
      text: "The Monkees climb to number one on the US Billboard Hot 100 with Neil Diamond's upbeat smash I'm a Believer, holding top spot for seven straight weeks.",
      article: dec31MusicArticles.dec31_music_1_monkees_im_a_believer_1966
    },
    {
      id: "dec31_music_2",
      year: "1969",
      title: "Jimi Hendrix Debuts Band of Gypsys Live at New York Fillmore East",
      text: "Guitar legend Jimi Hendrix introduces his new trio Band of Gypsys with Billy Cox and Buddy Miles at New York's Fillmore East across four taped shows.",
      article: dec31MusicArticles.dec31_music_2_hendrix_band_of_gypsys_fillmore_1969
    },
    {
      id: "dec31_music_3",
      year: "1980",
      title: "Bruce Springsteen Delivers Marathon Thirty Eight Song Concert at Nassau Coliseum",
      text: "Bruce Springsteen and the E Street Band play a roaring 38-song New Year's Eve marathon at Nassau Coliseum on Long Island to cap their epic River tour year.",
      article: dec31MusicArticles.dec31_music_3_springsteen_nassau_coliseum_marathon_1980
    },
    {
      id: "dec31_music_4",
      year: "2005",
      title: "Mariah Carey Ties Elvis Presley Chart Record With Dont Forget About Us",
      text: "Singer Mariah Carey sends Don't Forget About Us to number one on the Billboard Hot 100, matching Elvis Presley's seventeen career US chart-topping singles.",
      article: dec31MusicArticles.dec31_music_4_mariah_carey_dont_forget_about_us_2005
    },
    {
      id: "dec31_music_5",
      year: "2011",
      title: "Rihanna and Calvin Harris Hold Billboard Summit With Dance Hit We Found Love",
      text: "Pop star Rihanna and producer Calvin Harris hold number one on the US Hot 100 with We Found Love, cementing an eight-week dance-pop triumph ending 2011.",
      article: dec31MusicArticles.dec31_music_5_rihanna_calvin_harris_we_found_love_2011
    }
  ],
  sport: [
    {
      id: "dec31_sport_1",
      year: "1961",
      title: "Green Bay Packers Crush New York Giants Capturing First Vince Lombardi Title",
      text: "Green Bay Packers rout the New York Giants 37-0 in frozen home weather as Paul Hornung scores nineteen points to give Vince Lombardi his first NFL title.",
      article: dec31SportArticles.dec31_sport_1_packers_shutout_giants_nfl_1961
    },
    {
      id: "dec31_sport_2",
      year: "1967",
      title: "Bart Starr Quarterback Sneak Wins Frigid Ice Bowl Championship Over Dallas Cowboys",
      text: "Quarterback Bart Starr dives behind Jerry Kramer's block with thirteen seconds left in minus-13-degree cold as Green Bay beats Dallas 21-17 in the Ice Bowl.",
      article: dec31SportArticles.dec31_sport_2_ice_bowl_packers_cowboys_1967
    },
    {
      id: "dec31_sport_3",
      year: "1975",
      title: "Montreal Canadiens and Red Army Battle to Classic Tie at Montreal Forum",
      text: "Montreal Canadiens and Soviet powerhouse CSKA Moscow battle to an unforgettable 3-3 Super Series tie at the Forum despite Montreal's 38-to-13 shot edge.",
      article: dec31SportArticles.dec31_sport_3_canadiens_cska_moscow_super_series_1975
    },
    {
      id: "dec31_sport_4",
      year: "2016",
      title: "James Harden Posts Historic Fifty Point Triple Double Carrying Houston Over Knicks",
      text: "Houston Rockets star James Harden posts 53 points, 16 rebounds, and 17 assists against New York, becoming the first NBA player to notch a 50-15-15 game.",
      article: dec31SportArticles.dec31_sport_4_james_harden_53_16_17_triple_double_2016
    },
    {
      id: "dec31_sport_5",
      year: "2017",
      title: "Pittsburgh Steelers Edge Cleveland Sealing Second Winless Season in Modern NFL History",
      text: "Pittsburgh Steelers edge Cleveland 28-24 as a late fourth-down drop seals an infamous 0-16 season, matching the 2008 Lions as the NFL's worst teams.",
      article: dec31SportArticles.dec31_sport_5_cleveland_browns_winless_0_16_season_2017
    }
  ],
  birthdays: [
    {
      year: "1514 - 1564",
      name: "Andreas Vesalius",
      description: "Belgian Renaissance anatomist whose De humani corporis fabrica transformed human anatomy.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Man_dressed_in_Black_by_Calcar_%28Hermitage%29.jpg/500px-Man_dressed_in_Black_by_Calcar_%28Hermitage%29.jpg",
      article: dec31BirthdaysArticles.dec31_bday_andreas_vesalius
    },
    {
      year: "1869 - 1954",
      name: "Henri Matisse",
      description: "French modernist master and Fauvist pioneer renowned for vibrant color and paper cut-outs.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Henri_Matisse%2C_1913%2C_photograph_by_Alvin_Langdon_Coburn.jpg/500px-Henri_Matisse%2C_1913%2C_photograph_by_Alvin_Langdon_Coburn.jpg",
      article: dec31BirthdaysArticles.dec31_bday_henri_matisse
    },
    {
      year: "1880 - 1959",
      name: "George C. Marshall",
      description: "U.S. Army General, Secretary of State, and 1953 Nobel Peace laureate behind the Marshall Plan.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/General_George_C._Marshall%2C_official_military_photo%2C_1946_%28cropped%29%28c%29.JPEG/500px-General_George_C._Marshall%2C_official_military_photo%2C_1946_%28cropped%29%28c%29.JPEG",
      article: dec31BirthdaysArticles.dec31_bday_george_c_marshall
    },
    {
      year: "1943 - 1997",
      name: "John Denver",
      description: "Folk-country hitmaker behind Take Me Home, Country Roads, Rocky Mountain High, and Annie's Song.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/John_Denver_1974.jpg/500px-John_Denver_1974.jpg",
      article: dec31BirthdaysArticles.dec31_bday_john_denver
    },
    {
      year: "1948 - 2012",
      name: "Donna Summer",
      description: "Five-time Grammy-winning Queen of Disco acclaimed for I Feel Love, Hot Stuff, and Bad Girls.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Donna_Summer_in_1982.jpg/500px-Donna_Summer_in_1982.jpg",
      article: dec31BirthdaysArticles.dec31_bday_donna_summer
    },
    {
      year: "1959 - 2025",
      name: "Val Kilmer",
      description: "Juilliard-trained actor celebrated as Iceman in Top Gun, Jim Morrison in The Doors, and Doc Holliday.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/22/Val_Kilmer_Cannes.jpg",
      article: dec31BirthdaysArticles.dec31_bday_val_kilmer
    }
  ],
  celebrities: [
    {
      year: "1937",
      name: "Anthony Hopkins",
      description: "Two-time Oscar-winning Welsh actor famed for The Silence of the Lambs and The Father.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Anthony_Hopkins_Red_Sea_Festival_2025_Portrait_%28cropped%29.jpg/500px-Anthony_Hopkins_Red_Sea_Festival_2025_Portrait_%28cropped%29.jpg",
      article: dec31CelebritiesArticles.dec31_celeb_anthony_hopkins
    },
    {
      year: "1941",
      name: "Alex Ferguson",
      description: "Legendary Scottish football manager who won 38 trophies including 13 Premier League titles at Manchester United.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Alex_Ferguson.jpg/500px-Alex_Ferguson.jpg",
      article: dec31CelebritiesArticles.dec31_celeb_alex_ferguson
    },
    {
      year: "1943",
      name: "Ben Kingsley",
      description: "Knighted British actor who won the Best Actor Oscar for Gandhi before starring in Schindler's List.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Ben_Kingsley_by_Gage_Skidmore.jpg/500px-Ben_Kingsley_by_Gage_Skidmore.jpg",
      article: dec31CelebritiesArticles.dec31_celeb_ben_kingsley
    },
    {
      year: "1965",
      name: "Nicholas Sparks",
      description: "Bestselling American novelist of The Notebook, A Walk to Remember, and Dear John.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Nicholas_Sparks_2011_%28cropped%29.jpg/500px-Nicholas_Sparks_2011_%28cropped%29.jpg",
      article: dec31CelebritiesArticles.dec31_celeb_nicholas_sparks
    },
    {
      year: "1977",
      name: "Psy",
      description: "South Korean singer whose Gangnam Style shattered YouTube's one-billion-view barrier and founded P Nation.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/PSY_EMTV_logo_27_%288198008711%29.jpg/500px-PSY_EMTV_logo_27_%288198008711%29.jpg",
      article: dec31CelebritiesArticles.dec31_celeb_psy
    },
    {
      year: "1995",
      name: "Gabby Douglas",
      description: "Three-time Olympic gold medalist and first Black gymnast to win Olympic individual all-around gold.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Gabby_Douglas_2016_Summer_Olympics_Gold_Medal.jpg/500px-Gabby_Douglas_2016_Summer_Olympics_Gold_Medal.jpg",
      article: dec31CelebritiesArticles.dec31_celeb_gabby_douglas
    }
  ],
  deaths: [
    {
      year: "1819 - 1877",
      name: "Gustave Courbet",
      description: "French painter who championed Realism with A Burial at Ornans and The Stone Breakers.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Gustave_Courbet%2C_photograph_Atelier_Nadar%2C_c._1860s.jpg/500px-Gustave_Courbet%2C_photograph_Atelier_Nadar%2C_c._1860s.jpg",
      article: dec31DeathsArticles.dec31_death_gustave_courbet
    },
    {
      year: "1934 - 1972",
      name: "Roberto Clemente",
      description: "Hall of Fame Pirates outfielder with 3,000 hits who died on a Nicaragua earthquake aid flight.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Roberto_Clemente.jpg/500px-Roberto_Clemente.jpg",
      article: dec31DeathsArticles.dec31_death_roberto_clemente
    },
    {
      year: "1911 - 1980",
      name: "Marshall McLuhan",
      description: "Canadian media theorist who coined the global village and the medium is the message.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Marshall_McLuhan.jpg/500px-Marshall_McLuhan.jpg",
      article: dec31DeathsArticles.dec31_death_marshall_mcluhan
    },
    {
      year: "1950 - 2015",
      name: "Natalie Cole",
      description: "Nine-time Grammy-winning R&B and jazz vocalist acclaimed for Unforgettable... with Love.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Nataliecole2007.jpg/500px-Nataliecole2007.jpg",
      article: dec31DeathsArticles.dec31_death_natalie_cole
    },
    {
      year: "1922 - 2021",
      name: "Betty White",
      description: "Emmy-winning television pioneer acclaimed on The Mary Tyler Moore Show and The Golden Girls.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Betty_White_1988_Emmy_Awards_%28cropped_2%29.jpg",
      article: dec31DeathsArticles.dec31_death_betty_white
    },
    {
      year: "1927 - 2022",
      name: "Pope Benedict XVI",
      description: "Bavarian theologian Joseph Ratzinger who became the first pope in six centuries to resign.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Benedykt_XVI_%282010-10-17%29_2.jpg/500px-Benedykt_XVI_%282010-10-17%29_2.jpg",
      article: dec31DeathsArticles.dec31_death_pope_benedict_xvi
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1819 - 1877",
      name: "Gustave Courbet",
      description: "French painter who championed Realism with A Burial at Ornans and The Stone Breakers.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Gustave_Courbet%2C_photograph_Atelier_Nadar%2C_c._1860s.jpg/500px-Gustave_Courbet%2C_photograph_Atelier_Nadar%2C_c._1860s.jpg",
      article: dec31DeathsArticles.dec31_death_gustave_courbet
    },
    {
      year: "1934 - 1972",
      name: "Roberto Clemente",
      description: "Hall of Fame Pirates outfielder with 3,000 hits who died on a Nicaragua earthquake aid flight.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Roberto_Clemente.jpg/500px-Roberto_Clemente.jpg",
      article: dec31DeathsArticles.dec31_death_roberto_clemente
    },
    {
      year: "1911 - 1980",
      name: "Marshall McLuhan",
      description: "Canadian media theorist who coined the global village and the medium is the message.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Marshall_McLuhan.jpg/500px-Marshall_McLuhan.jpg",
      article: dec31DeathsArticles.dec31_death_marshall_mcluhan
    },
    {
      year: "1950 - 2015",
      name: "Natalie Cole",
      description: "Nine-time Grammy-winning R&B and jazz vocalist acclaimed for Unforgettable... with Love.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Nataliecole2007.jpg/500px-Nataliecole2007.jpg",
      article: dec31DeathsArticles.dec31_death_natalie_cole
    },
    {
      year: "1922 - 2021",
      name: "Betty White",
      description: "Emmy-winning television pioneer acclaimed on The Mary Tyler Moore Show and The Golden Girls.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Betty_White_1988_Emmy_Awards_%28cropped_2%29.jpg",
      article: dec31DeathsArticles.dec31_death_betty_white
    },
    {
      year: "1927 - 2022",
      name: "Pope Benedict XVI",
      description: "Bavarian theologian Joseph Ratzinger who became the first pope in six centuries to resign.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Benedykt_XVI_%282010-10-17%29_2.jpg/500px-Benedykt_XVI_%282010-10-17%29_2.jpg",
      article: dec31DeathsArticles.dec31_death_pope_benedict_xvi
    }
  ],
  recordsBroken: [
    {
      year: "1908",
      title: "Wilbur Wright Completes Record Flight Capturing French Michelin Cup",
      text: "Aviation pioneer Wilbur Wright stays aloft two hours and twenty minutes near Le Mans, France, flying over seventy-seven miles to claim the Michelin Cup."
    },
    {
      year: "1955",
      title: "General Motors Posts First Billion Dollar Annual Corporate Net Profit",
      text: "Automaker General Motors closes fiscal 1955 reporting over $1.189 billion in net earnings, becoming the first American corporation to clear $1 billion in annual profit."
    },
    {
      year: "1988",
      title: "Mario Lemieux Scores Five Goals Five Different Ways for Pittsburgh",
      text: "Pittsburgh Penguins center Mario Lemieux scores five goals against New Jersey in all five possible game situations: even strength, power play, shorthanded, penalty shot, and empty net."
    },
    {
      year: "2004",
      title: "Taipei 101 Opens Officially as World Tallest Skyscraper at 509 Meters",
      text: "Taiwan celebrates the grand opening of Taipei 101, rising 509 meters above Taipei as the world's tallest skyscraper ahead of the Burj Khalifa."
    },
    {
      year: "2025",
      title: "Six Flags Qiddiya City Debuts Falcons Flight Record Roller Coaster",
      text: "Six Flags Qiddiya City opens near Riyadh, unveiling Falcons Flight as the world's tallest, fastest, and longest roller coaster at 195 meters and 250 km/h."
    }
  ],
  weddings: [
    {
      year: "1947",
      text: "Singing cowboy stars Roy Rogers and Dale Evans marry at a quiet ranch ceremony in Davis, Oklahoma after performing together on movie sets and Western tours."
    },
    {
      year: "1959",
      text: "Jazz songwriter Bobby Troup and vocalist-actress Julie London exchange wedding vows in Los Angeles before later co-starring together on hit medical drama Emergency!"
    },
    {
      year: "1997",
      text: "Actor Will Smith and actress Jada Pinkett wed during a candlelit New Year's Eve ceremony inside the historic Cloisters Castle outside Baltimore, Maryland."
    },
    {
      year: "2000",
      text: "Actress Kate Hudson marries Black Crowes frontman Chris Robinson during a snowy mountaintop wedding ceremony in Aspen, Colorado before welcoming a son."
    },
    {
      year: "2012",
      text: "Magazine founder Hugh Hefner marries model Crystal Harris inside a private New Year's Eve ceremony at the Playboy Mansion in Los Angeles attended by family."
    }
  ],
  divorces: [
    {
      year: "1908",
      text: "Duchess Victoria Marie of Mecklenburg-Strelitz divorces Count George Jametel in Germany amid scandal surrounding estate disputes and a high-profile duel."
    },
    {
      year: "1981",
      text: "Italian-American tenor Sergio Franchi and wife Yvonne Lindsey finalize their divorce in Connecticut after nearly three decades of marriage."
    },
    {
      year: "2013",
      text: "Turkish comedian and filmmaker Cem Yılmaz divorces model Ahu Yağtu in Istanbul following an amicable custody and financial settlement."
    },
    {
      year: "2014",
      text: "Technology entrepreneur Elon Musk files for divorce from British actress Talulah Riley in Los Angeles after their second marriage together before reconciling later."
    },
    {
      year: "2019",
      text: "Japanese comedian Toshifumi Fujimoto and television personality Yukina Kinoshita finalize their divorce in Tokyo after nine years of public marriage."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Marshall McLuhan",
        year: "1911 - 1980",
        description: "Canadian scholar who coined the global village and the medium is the message.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Marshall_McLuhan.jpg/500px-Marshall_McLuhan.jpg",
        article: dec31DeathsArticles.dec31_death_marshall_mcluhan
      }
    ],
    scientists: [
      {
        name: "Andreas Vesalius",
        year: "1514 - 1564",
        description: "Belgian Renaissance anatomist whose 1543 De Fabrica reshaped medicine.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Man_dressed_in_Black_by_Calcar_%28Hermitage%29.jpg/500px-Man_dressed_in_Black_by_Calcar_%28Hermitage%29.jpg",
        article: dec31BirthdaysArticles.dec31_bday_andreas_vesalius
      }
    ],
    revolutionaries: [],
    kings: [],
    inventors: [],
    notable: [
      {
        name: "Henri Matisse",
        year: "1869 - 1954",
        description: "French Fauvist painter celebrated for joyful color and paper cut-outs.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Henri_Matisse%2C_1913%2C_photograph_by_Alvin_Langdon_Coburn.jpg/500px-Henri_Matisse%2C_1913%2C_photograph_by_Alvin_Langdon_Coburn.jpg",
        article: dec31BirthdaysArticles.dec31_bday_henri_matisse
      },
      {
        name: "George C. Marshall",
        year: "1880 - 1959",
        description: "World War II Army Chief of Staff and Nobel Peace laureate behind the Marshall Plan.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/General_George_C._Marshall%2C_official_military_photo%2C_1946_%28cropped%29%28c%29.JPEG/500px-General_George_C._Marshall%2C_official_military_photo%2C_1946_%28cropped%29%28c%29.JPEG",
        article: dec31BirthdaysArticles.dec31_bday_george_c_marshall
      },
      {
        name: "John Denver",
        year: "1943 - 1997",
        description: "Acoustic folk star of Take Me Home, Country Roads and Rocky Mountain High.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/John_Denver_1974.jpg/500px-John_Denver_1974.jpg",
        article: dec31BirthdaysArticles.dec31_bday_john_denver
      },
      {
        name: "Donna Summer",
        year: "1948 - 2012",
        description: "Five-time Grammy-winning Queen of Disco behind I Feel Love and Hot Stuff.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Donna_Summer_in_1982.jpg/500px-Donna_Summer_in_1982.jpg",
        article: dec31BirthdaysArticles.dec31_bday_donna_summer
      },
      {
        name: "Val Kilmer",
        year: "1959 - 2025",
        description: "Actor acclaimed in Top Gun, The Doors, Tombstone, and Heat.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/22/Val_Kilmer_Cannes.jpg",
        article: dec31BirthdaysArticles.dec31_bday_val_kilmer
      },
      {
        name: "Gustave Courbet",
        year: "1819 - 1877",
        description: "French Realist painter behind A Burial at Ornans and The Stone Breakers.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Gustave_Courbet%2C_photograph_Atelier_Nadar%2C_c._1860s.jpg/500px-Gustave_Courbet%2C_photograph_Atelier_Nadar%2C_c._1860s.jpg",
        article: dec31DeathsArticles.dec31_death_gustave_courbet
      },
      {
        name: "Roberto Clemente",
        year: "1934 - 1972",
        description: "Pirates Hall of Fame outfielder lost on a Nicaragua earthquake relief mission.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Roberto_Clemente.jpg/500px-Roberto_Clemente.jpg",
        article: dec31DeathsArticles.dec31_death_roberto_clemente
      },
      {
        name: "Natalie Cole",
        year: "1950 - 2015",
        description: "Nine-time Grammy-winning vocalist of This Will Be and Unforgettable.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Nataliecole2007.jpg/500px-Nataliecole2007.jpg",
        article: dec31DeathsArticles.dec31_death_natalie_cole
      },
      {
        name: "Betty White",
        year: "1922 - 2021",
        description: "Beloved Golden Girls and Mary Tyler Moore Show television pioneer.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Betty_White_1988_Emmy_Awards_%28cropped_2%29.jpg",
        article: dec31DeathsArticles.dec31_death_betty_white
      },
      {
        name: "Pope Benedict XVI",
        year: "1927 - 2022",
        description: "Former pontiff who stunned Catholicism by resigning in February 2013.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Benedykt_XVI_%282010-10-17%29_2.jpg/500px-Benedykt_XVI_%282010-10-17%29_2.jpg",
        article: dec31DeathsArticles.dec31_death_pope_benedict_xvi
      }
    ]
  },
  quote: {
    text: "The time is always right to do what is right.",
    author: "Martin Luther King Jr."
  },
  quotes: [
    {
      text: "The time is always right to do what is right.",
      author: "Martin Luther King Jr."
    },
    {
      text: "It always seems impossible until it is done.",
      author: "Nelson Mandela"
    },
    {
      text: "Nothing in life is to be feared, it is only to be understood.",
      author: "Marie Curie"
    },
    {
      text: "Do one thing every day that scares you.",
      author: "Eleanor Roosevelt"
    }
  ],
  trending: [
    "Panama Canal 1999",
    "Soviet Union 1991",
    "East India Company 1600",
    "Ice Bowl 1967",
    "Betty White 2021"
  ],
  didYouKnow: {
    year: "1907",
    text: "New York Times publisher Adolph Ochs replaced banned city fireworks atop One Times Square with a glowing seven-hundred-pound iron-and-wood ball covered in one hundred incandescent bulbs built by immigrant metalworker Jacob Starr, launching the first New Year's Eve Ball Drop at midnight."
  },
  funFact: {
    year: "1853",
    text: "Sculptor Benjamin Waterhouse Hawkins hosted twenty-one prominent British scientists inside a hollow, life-sized concrete Iguanodon dinosaur model in London on New Year's Eve, seating anatomy expert Richard Owen inside the creature's sculpted skull."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1514 - 1564",
        name: "Andreas Vesalius",
        description: "Belgian father of modern anatomy",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Man_dressed_in_Black_by_Calcar_%28Hermitage%29.jpg/500px-Man_dressed_in_Black_by_Calcar_%28Hermitage%29.jpg",
        article: dec31BirthdaysArticles.dec31_bday_andreas_vesalius
      },
      {
        year: "1869 - 1954",
        name: "Henri Matisse",
        description: "French Fauvist master painter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Henri_Matisse%2C_1913%2C_photograph_by_Alvin_Langdon_Coburn.jpg/500px-Henri_Matisse%2C_1913%2C_photograph_by_Alvin_Langdon_Coburn.jpg",
        article: dec31BirthdaysArticles.dec31_bday_henri_matisse
      },
      {
        year: "1880 - 1959",
        name: "George C. Marshall",
        description: "WWII General and Marshall Plan architect",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/General_George_C._Marshall%2C_official_military_photo%2C_1946_%28cropped%29%28c%29.JPEG/500px-General_George_C._Marshall%2C_official_military_photo%2C_1946_%28cropped%29%28c%29.JPEG",
        article: dec31BirthdaysArticles.dec31_bday_george_c_marshall
      },
      {
        year: "1943 - 1997",
        name: "John Denver",
        description: "Country Roads folk singer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/John_Denver_1974.jpg/500px-John_Denver_1974.jpg",
        article: dec31BirthdaysArticles.dec31_bday_john_denver
      },
      {
        year: "1948 - 2012",
        name: "Donna Summer",
        description: "Five-time Grammy Queen of Disco",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Donna_Summer_in_1982.jpg/500px-Donna_Summer_in_1982.jpg",
        article: dec31BirthdaysArticles.dec31_bday_donna_summer
      },
      {
        year: "1959 - 2025",
        name: "Val Kilmer",
        description: "Top Gun and Tombstone actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/22/Val_Kilmer_Cannes.jpg",
        article: dec31BirthdaysArticles.dec31_bday_val_kilmer
      }
    ],
    historicalFact: {
      text: "Queen Victoria chooses the quiet lumber town of Ottawa in British North America as the permanent capital of the Province of Canada, bypassing fierce rivalries between Quebec, Montreal, Toronto, and Kingston.",
      year: "1857"
    },
    todaysStars: [
      {
        year: "1937",
        name: "Anthony Hopkins",
        description: "Dual Academy Award winning actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Anthony_Hopkins_Red_Sea_Festival_2025_Portrait_%28cropped%29.jpg/500px-Anthony_Hopkins_Red_Sea_Festival_2025_Portrait_%28cropped%29.jpg",
        article: dec31CelebritiesArticles.dec31_celeb_anthony_hopkins
      },
      {
        year: "1941",
        name: "Alex Ferguson",
        description: "13-time Premier League manager",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Alex_Ferguson.jpg/500px-Alex_Ferguson.jpg",
        article: dec31CelebritiesArticles.dec31_celeb_alex_ferguson
      },
      {
        year: "1943",
        name: "Ben Kingsley",
        description: "Gandhi Best Actor Oscar winner",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Ben_Kingsley_by_Gage_Skidmore.jpg/500px-Ben_Kingsley_by_Gage_Skidmore.jpg",
        article: dec31CelebritiesArticles.dec31_celeb_ben_kingsley
      },
      {
        year: "1965",
        name: "Nicholas Sparks",
        description: "The Notebook bestselling novelist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Nicholas_Sparks_2011_%28cropped%29.jpg/500px-Nicholas_Sparks_2011_%28cropped%29.jpg",
        article: dec31CelebritiesArticles.dec31_celeb_nicholas_sparks
      },
      {
        year: "1977",
        name: "Psy",
        description: "Gangnam Style viral phenomenon",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/PSY_EMTV_logo_27_%288198008711%29.jpg/500px-PSY_EMTV_logo_27_%288198008711%29.jpg",
        article: dec31CelebritiesArticles.dec31_celeb_psy
      },
      {
        year: "1995",
        name: "Gabby Douglas",
        description: "Three-time Olympic gymnastics gold medalist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Gabby_Douglas_2016_Summer_Olympics_Gold_Medal.jpg/500px-Gabby_Douglas_2016_Summer_Olympics_Gold_Medal.jpg",
        article: dec31CelebritiesArticles.dec31_celeb_gabby_douglas
      }
    ],
    inventionArchive: [
      {
        year: "1878",
        text: "German engineer Karl Benz runs his newly assembled two-stroke stationary internal combustion gas engine continuously in Mannheim, marking the foundation of his automotive workshop."
      },
      {
        year: "1879",
        text: "American inventor Thomas Edison gives the first public demonstration of his practical incandescent electric lighting system across snowy streets and lamps in Menlo Park, New Jersey."
      },
      {
        year: "1895",
        text: "American inventor Ogden Bolton Jr. receives U.S. Patent 552,271 for an early battery-powered electric bicycle featuring a six-pole brush-and-commutator DC hub motor mounted directly inside the rear wheel."
      },
      {
        year: "1968",
        text: "Soviet test pilots fly the prototype Tupolev Tu-144 out of Zhukovsky Airfield near Moscow on its maiden flight, marking the world's first commercial supersonic passenger jet flight."
      },
      {
        year: "2020",
        text: "Chinese engineers open the soaring Jin'an Jinsha River Suspension Bridge in Yunnan province, linking highway traffic 461 meters above a canyon as one of Earth's tallest suspension spans."
      },
      {
        year: "2024",
        text: "SpaceX closes its record-setting orbital launch year by lifting a Falcon 9 rocket carrying twenty-one Starlink internet satellites smoothly into orbit from Kennedy Space Center."
      }
    ],
    historicalRecords: [
      {
        year: "1908",
        text: "Aviation pioneer Wilbur Wright stays aloft two hours and twenty minutes near Le Mans, France, flying over seventy-seven miles to claim the Michelin Cup."
      },
      {
        year: "1955",
        text: "Automaker General Motors closes fiscal 1955 reporting over $1.189 billion in net earnings, becoming the first American corporation to clear $1 billion in annual profit."
      },
      {
        year: "1988",
        text: "Pittsburgh Penguins center Mario Lemieux scores five goals against New Jersey in all five possible game situations: even strength, power play, shorthanded, penalty shot, and empty net."
      },
      {
        year: "2004",
        text: "Taiwan celebrates the grand opening of Taipei 101, rising 509 meters above Taipei as the world's tallest skyscraper ahead of the Burj Khalifa."
      },
      {
        year: "2025",
        text: "Six Flags Qiddiya City opens near Riyadh, unveiling Falcons Flight as the world's tallest, fastest, and longest roller coaster at 195 meters and 250 km/h."
      }
    ]
  }
};
