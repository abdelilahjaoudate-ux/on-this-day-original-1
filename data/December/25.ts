import { DayData } from "../../types";
import { dec25EventsArticles } from "./dec25/eventsArticles";
import { dec25FirstTimeArticles } from "./dec25/firstTimeArticles";
import { dec25WarArticles } from "./dec25/warArticles";
import { dec25FilmArticles } from "./dec25/filmArticles";
import { dec25CrimesArticles } from "./dec25/crimesArticles";
import { dec25MusicArticles } from "./dec25/musicArticles";
import { dec25SportArticles } from "./dec25/sportArticles";
import { dec25BirthdaysArticles } from "./dec25/birthdaysArticles";
import { dec25CelebritiesArticles } from "./dec25/celebritiesArticles";
import { dec25DeathsArticles } from "./dec25/deathsArticles";

export const December25Data: DayData = {
  date: "December 25",
  headline: "William Crowned King, Gorbachev Resigns, and Washington Crosses the Delaware",
  events: [
    {
      id: "dec25_1",
      year: "1066",
      title: "William the Conqueror Takes English Crown at Westminster Abbey in London",
      imageLabel: "William the Conqueror Crowned King",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Choir_Westminster_Abbey_London_England.jpg",
      featuredImage: {
        title: "William the Conqueror Crowned King",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Choir_Westminster_Abbey_London_England.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Westminster_Abbey",
        credit: "Wikimedia Commons"
      },
      text: "William the Conqueror takes the English crown at Westminster Abbey in London and cements Norman rule across England after his decisive victory at Hastings.\n[FEATURED_IMAGE]\nTitle: William the Conqueror Crowned King\nImage URL: https://upload.wikimedia.org/wikipedia/commons/e/e3/Choir_Westminster_Abbey_London_England.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Westminster_Abbey\nCaption: The choir of Westminster Abbey in London, where William the Conqueror was crowned King of England on December 25, 1066.\n[/FEATURED_IMAGE]",
      article: dec25EventsArticles.dec25_1_william_conqueror_crowned_1066
    },
    {
      id: "dec25_2",
      year: "1356",
      title: "Emperor Charles IV Issues Final Chapters of Golden Bull at Metz",
      text: "Emperor Charles IV promulgates the final chapters of the Golden Bull at Metz to codify how seven prince-electors choose the Holy Roman Empire's ruler for centuries.",
      article: dec25EventsArticles.dec25_2_golden_bull_charles_iv_1356
    },
    {
      id: "dec25_3",
      year: "1927",
      title: "Bhimrao Ramji Ambedkar Publicly Burns Manusmriti in Mahad Challenging Caste",
      text: "Reformer B. R. Ambedkar publicly burns copies of the Manusmriti in Mahad, India, in defiance of caste inequality and vows to dismantle social oppression forever.",
      article: dec25EventsArticles.dec25_3_ambedkar_manusmriti_mahad_1927
    },
    {
      id: "dec25_4",
      year: "1991",
      title: "Mikhail Gorbachev Resigns as Soviet Union Flag Lowers Above Kremlin",
      text: "Mikhail Gorbachev resigns as Soviet president in Moscow and hands nuclear codes to Boris Yeltsin; workers lower the red Soviet flag above the Kremlin dome at dusk.",
      article: dec25EventsArticles.dec25_4_gorbachev_resigns_soviet_union_1991
    },
    {
      id: "dec25_5",
      year: "2002",
      title: "Delhi Metro Opens Red Line Rapid Transit Corridor Across Indian Capital",
      text: "Commuters crowd Delhi Metro's Red Line between Shahdara and Tis Hazari stations as India's capital opens its first modern urban rapid-transit rail line to the public.",
      article: dec25EventsArticles.dec25_5_delhi_metro_red_line_opens_2002
    },
    {
      id: "dec25_6",
      year: "2015",
      title: "Indian Prime Minister Narendra Modi Makes Surprise Diplomatic Stopover in Lahore",
      text: "Prime Minister Narendra Modi makes a surprise stopover in Lahore, Pakistan, and greets Nawaz Sharif at his Raiwind estate during his granddaughter's wedding rites.",
      article: dec25EventsArticles.dec25_6_modi_surprise_lahore_visit_2015
    }
  ],
  firstTimeEver: [
    {
      id: "dec25_fte_1",
      year: "336",
      title: "Roman Clergy Record Earliest Documented Observance of Christmas Feast in Rome",
      text: "Clergy in Rome record the earliest documented observance of Christmas on this date and launch a winter feast that spreads across Mediterranean Christian churches.",
      article: dec25FirstTimeArticles.dec25_fte_1_earliest_christmas_rome_336
    },
    {
      id: "dec25_fte_2",
      year: "1100",
      title: "Baldwin of Boulogne Crowned First King of Jerusalem Inside Bethlehem Church",
      text: "Baldwin of Boulogne takes the crown inside Bethlehem's Church of the Nativity to become the first ruler of the Crusader Kingdom of Jerusalem.",
      article: dec25FirstTimeArticles.dec25_fte_2_baldwin_crowned_bethlehem_1100
    },
    {
      id: "dec25_fte_3",
      year: "1815",
      title: "Boston Handel and Haydn Society Performs Debut Concert at King Chapel",
      text: "Boston's Handel and Haydn Society gives its inaugural choral concert at King's Chapel, launching the oldest continuously performing arts organization in the United States.",
      article: dec25FirstTimeArticles.dec25_fte_3_handel_haydn_society_1815
    },
    {
      id: "dec25_fte_4",
      year: "1946",
      title: "Igor Kurchatov Achieves First European Nuclear Chain Reaction Inside Moscow Reactor",
      text: "Physicist Igor Kurchatov directs the F-1 uranium-graphite reactor in Moscow to self-sustaining criticality, achieving Europe's first controlled nuclear chain reaction.",
      article: dec25FirstTimeArticles.dec25_fte_4_kurchatov_f1_reactor_1946
    },
    {
      id: "dec25_fte_5",
      year: "2004",
      title: "Europe Huygens Probe Separates From Cassini Orbiter Beginning Solo Titan Descent",
      text: "Europe's Huygens probe cleanly separates from NASA's Cassini spacecraft, beginning a twenty-day solo coast toward Saturn's hazy moon Titan.",
      article: dec25FirstTimeArticles.dec25_fte_5_huygens_probe_separates_2004
    },
    {
      id: "dec25_fte_6",
      year: "2019",
      title: "Chinese Private Firm Space Trek Launches Tansuo One Suborbital Carrier Rocket",
      text: "Beijing Space Trek Technology launches its Tansuo-1 suborbital rocket from Jiuquan Satellite Launch Center, completing high-dynamic-pressure fairing separation in its maiden flight.",
      article: dec25FirstTimeArticles.dec25_fte_6_space_trek_tansuo_1_2019
    }
  ],
  war: [
    {
      id: "dec25_war_1",
      year: "1553",
      title: "Mapuche Strategist Lautaro Defeats Spanish Garrison and Captures Valdivia at Tucapel",
      text: "Mapuche commander Lautaro leads rotating waves of warriors against Fort Tucapel in southern Chile, routing Spanish cavalry and capturing Governor Pedro de Valdivia.",
      article: dec25WarArticles.dec25_war_1_lautaro_battle_tucapel_1553
    },
    {
      id: "dec25_war_2",
      year: "1638",
      title: "Ottoman Sultan Murad IV Recaptures Baghdad From Safavid Garrison After Siege",
      text: "Ottoman Sultan Murad IV accepts the surrender of Baghdad after a brutal forty-day siege against Safavid defenders, sealing imperial rule along the Tigris River.",
      article: dec25WarArticles.dec25_war_2_murad_iv_captures_baghdad_1638
    },
    {
      id: "dec25_war_3",
      year: "1776",
      title: "George Washington Leads Continental Army Across Icy Delaware River Toward Trenton",
      text: "General George Washington guides roughly 2,400 Continental soldiers across the ice-choked Delaware River at night, setting up a surprise Christmas-morning strike on Hessian troops at Trenton.",
      article: dec25WarArticles.dec25_war_3_washington_crosses_delaware_1776
    },
    {
      id: "dec25_war_4",
      year: "1941",
      title: "Governor Mark Young Surrenders British Hong Kong Colony to Japanese Commanders",
      text: "Governor Sir Mark Young signs the formal surrender of British Hong Kong after eighteen days of fierce fighting against invading Japanese forces across Kowloon and the island.",
      article: dec25WarArticles.dec25_war_4_hong_kong_surrenders_1941
    },
    {
      id: "dec25_war_5",
      year: "2006",
      title: "Ethiopian Warplanes Strike Mogadishu Airports as Somali Offensive Advances Southward",
      text: "Ethiopian fighter jets bomb runways in Mogadishu and Bali-Doogle as allied forces push back the Islamic Courts Union during a rapid December offensive across Somalia.",
      article: dec25WarArticles.dec25_war_5_ethiopia_strikes_mogadishu_2006
    },
    {
      id: "dec25_war_6",
      year: "2007",
      title: "Turkish Air Force Jets Bomb Kurdish Militant Positions Near Amadiya in Iraq",
      text: "Turkish warplanes conduct cross-border airstrikes targeting suspected Kurdish militant mountain positions near Amadiya in northern Iraq during freezing winter operations.",
      article: dec25WarArticles.dec25_war_6_turkey_bombs_amadiya_iraq_2007
    }
  ],
  film: [
    {
      id: "dec25_film_1",
      year: "1973",
      title: "Director Ted Post Releases Magnum Force Returning Clint Eastwood as Harry Callahan",
      text: "Clint Eastwood returns as Inspector Harry Callahan in Ted Post's Magnum Force, confronting a rogue squad of vigilante motorcycle officers across San Francisco Bay.",
      article: dec25FilmArticles.dec25_film_1_magnum_force_release_1973
    },
    {
      id: "dec25_film_2",
      year: "1993",
      title: "Hollywood Pictures Opens Western Drama Tombstone Featuring Kurt Russell and Val Kilmer",
      text: "Tombstone opens nationwide starring Kurt Russell as Wyatt Earp and Val Kilmer as Doc Holliday, revitalizing the classic American Western at holiday box offices.",
      article: dec25FilmArticles.dec25_film_2_tombstone_release_1993
    },
    {
      id: "dec25_film_3",
      year: "1999",
      title: "DreamWorks Opens Sci-Fi Comedy Galaxy Quest Parodying Fandom Across North America",
      text: "DreamWorks debuts Galaxy Quest starring Tim Allen, Sigourney Weaver, and Alan Rickman as washed-up sci-fi television actors drafted into a real interstellar war.",
      article: dec25FilmArticles.dec25_film_3_galaxy_quest_release_1999
    },
    {
      id: "dec25_film_4",
      year: "2008",
      title: "Twentieth Century Fox Releases Family Comedy Marley and Me Setting Holiday Records",
      text: "Owen Wilson and Jennifer Aniston headline Marley and Me, setting a Christmas Day opening box-office record while winning over family audiences worldwide.",
      article: dec25FilmArticles.dec25_film_4_marley_and_me_release_2008
    },
    {
      id: "dec25_film_5",
      year: "2012",
      title: "Quentin Tarantino Releases Revisionist Western Drama Django Unchained Across Cinemas",
      text: "Quentin Tarantino's Django Unchained arrives in North American theaters with Jamie Foxx, Christoph Waltz, and Leonardo DiCaprio, sparking awards success and fierce debate.",
      article: dec25FilmArticles.dec25_film_5_django_unchained_release_2012
    }
  ],
  crimes: [
    {
      id: "dec25_crime_1",
      year: "1951",
      title: "Dynamite Bomb Kills Civil Rights Leader Harry Moore and Wife in Florida",
      text: "Segregationists detonate dynamite beneath the Mims, Florida home of NAACP educator Harry T. Moore and his wife Harriette on their wedding anniversary, killing both.",
      article: dec25CrimesArticles.dec25_crime_1_harry_t_moore_bombing_1951
    },
    {
      id: "dec25_crime_2",
      year: "1956",
      title: "Ku Klux Klan Bombs Reverend Fred Shuttlesworth Home in Birmingham Alabama",
      text: "Sixteen sticks of dynamite destroy the Birmingham home of civil rights leader Fred Shuttlesworth, who miraculously escapes the wreckage and marches the very next morning.",
      article: dec25CrimesArticles.dec25_crime_2_fred_shuttlesworth_bombing_1956
    },
    {
      id: "dec25_crime_3",
      year: "1986",
      title: "Hijackers Detonate Grenades Aboard Iraqi Airways Flight Over Saudi Arabia Killing Sixty-Three",
      text: "Four hijackers trigger grenades inside Iraqi Airways Flight 163 en route from Baghdad to Amman, causing a crash near Arar, Saudi Arabia that claims sixty-three lives.",
      article: dec25CrimesArticles.dec25_crime_3_iraqi_airways_163_hijack_1986
    },
    {
      id: "dec25_crime_4",
      year: "2003",
      title: "Twin Suicide Bombers Strike President Pervez Musharraf Motorcade in Rawalpindi",
      text: "Two explosive-laden pickup trucks ram President Pervez Musharraf's motorcade in Rawalpindi, killing sixteen people while the Pakistani leader narrowly escapes injury.",
      article: dec25CrimesArticles.dec25_crime_4_musharraf_assassination_attempt_2003
    },
    {
      id: "dec25_crime_5",
      year: "2011",
      title: "Coordinated Boko Haram Blasts Strike Nigerian Churches During Christmas Worship Services",
      text: "Coordinated bombings blamed on Boko Haram strike Christian congregations across Madalla, Jos, and northern Nigeria during Christmas morning services, killing dozens.",
      article: dec25CrimesArticles.dec25_crime_5_boko_haram_church_bombings_2011
    }
  ],
  music: [
    {
      id: "dec25_music_1",
      year: "1724",
      title: "Johann Sebastian Bach Premieres Festive Cantata BWV Ninety-One Inside Leipzig Church",
      text: "Johann Sebastian Bach conducts the world premiere of his joyous chorale cantata 'Gelobet seist du, Jesu Christ' (BWV 91) at St. Nicholas Church in Leipzig.",
      article: dec25MusicArticles.dec25_music_1_bach_bwv91_leipzig_1724
    },
    {
      id: "dec25_music_2",
      year: "1931",
      title: "Metropolitan Opera Broadcasts Hansel and Gretel Live Launching Historic Radio Series",
      text: "The Metropolitan Opera airs Engelbert Humperdinck's Hansel and Gretel live on NBC radio, launching America's longest-running continuous classical broadcast series.",
      article: dec25MusicArticles.dec25_music_2_met_opera_hansel_gretel_1931
    },
    {
      id: "dec25_music_3",
      year: "1975",
      title: "Royal Concertgebouw Orchestra Airs First Televised Christmas Matinee Across European Networks",
      text: "Bernard Haitink conducts the Royal Concertgebouw Orchestra in Amsterdam's first televised Christmas Matinee, pairing Mozart with Ravel's Daphnis et Chloé across Eurovision.",
      article: dec25MusicArticles.dec25_music_3_concertgebouw_christmas_matinee_1975
    },
    {
      id: "dec25_music_4",
      year: "2009",
      title: "Independent Rapper Tyler the Creator Releases Debut Mixtape Bastard Free Online",
      text: "Eighteen-year-old Tyler, the Creator self-releases his debut mixtape Bastard free online, igniting Odd Future's underground rise through raw self-produced tracks.",
      article: dec25MusicArticles.dec25_music_4_tyler_the_creator_bastard_2009
    },
    {
      id: "dec25_music_5",
      year: "2010",
      title: "Virtual Band Gorillaz Releases Studio Album The Fall Recorded Entirely on iPad",
      text: "Damon Albarn surprises Gorillaz fans with The Fall, a free holiday album composed almost entirely on an iPad during the band's North American tour.",
      article: dec25MusicArticles.dec25_music_5_gorillaz_the_fall_2010
    }
  ],
  sport: [
    {
      id: "dec25_sport_1",
      year: "1971",
      title: "Miami Dolphins Outlast Kansas City Chiefs in Longest Game Ever Played",
      text: "Garo Yepremian kicks a 37-yard field goal in double overtime as the Miami Dolphins beat the Kansas City Chiefs 27-24 after 82 minutes and 40 seconds of playoff football.",
      article: dec25SportArticles.dec25_sport_1_dolphins_chiefs_double_ot_1971
    },
    {
      id: "dec25_sport_2",
      year: "1984",
      title: "New York Knicks Forward Bernard King Scores NBA Christmas Record Sixty Points",
      text: "Bernard King pours in an unforgettable sixty points at Madison Square Garden against the New Jersey Nets, setting the NBA's enduring Christmas Day scoring record.",
      article: dec25SportArticles.dec25_sport_2_bernard_king_60_points_1984
    },
    {
      id: "dec25_sport_3",
      year: "1995",
      title: "Anfernee Hardaway Game Winner Lifts Orlando Magic Past Defending Champion Houston Rockets",
      text: "Penny Hardaway buries a clutch final-seconds jumper as the Orlando Magic stun the two-time defending champion Houston Rockets 92-90 in a marquee holiday showdown.",
      article: dec25SportArticles.dec25_sport_3_penny_hardaway_magic_rockets_1995
    },
    {
      id: "dec25_sport_4",
      year: "2020",
      title: "Saints Running Back Alvin Kamara Ties NFL Record With Six Rushing Touchdowns",
      text: "Alvin Kamara slices through the Minnesota Vikings defense for six rushing touchdowns, tying Ernie Nevers's 1929 NFL single-game mark in a 52-33 New Orleans victory.",
      article: dec25SportArticles.dec25_sport_4_alvin_kamara_six_touchdowns_2020
    },
    {
      id: "dec25_sport_5",
      year: "2025",
      title: "Nikola Jokic Posts Historic Fifty-Six Point Triple-Double Lifting Denver Past Minnesota",
      text: "Nikola Jokić records 56 points, 16 rebounds, 15 assists, and an NBA-record 18 overtime points as the Denver Nuggets outlast the Minnesota Timberwolves 142-138.",
      article: dec25SportArticles.dec25_sport_5_nikola_jokic_56_triple_double_2025
    }
  ],
  birthdays: [
    {
      year: "1821 - 1912",
      name: "Clara Barton",
      description: "Civil War battlefield nurse known as the Angel of the Battlefield who founded and led the American Red Cross.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/%28Union_nurse_Clara_Barton%29_%28LOC%29.jpg/500px-%28Union_nurse_Clara_Barton%29_%28LOC%29.jpg",
      article: dec25BirthdaysArticles.dec25_bday_clara_barton
    },
    {
      year: "1876 - 1948",
      name: "Muhammad Ali Jinnah",
      description: "Barrister, All-India Muslim League leader, and revered founding father who served as Pakistan's first Governor-General.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Jinnah1945c.jpg/500px-Jinnah1945c.jpg",
      article: dec25BirthdaysArticles.dec25_bday_muhammad_ali_jinnah
    },
    {
      year: "1899 - 1957",
      name: "Humphrey Bogart",
      description: "Golden Age Hollywood screen legend famed for Casablanca, The Maltese Falcon, The Big Sleep, and The African Queen.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Humphrey_Bogart_by_Elmer_Fryer_%28cropped%29.jpg/500px-Humphrey_Bogart_by_Elmer_Fryer_%28cropped%29.jpg",
      article: dec25BirthdaysArticles.dec25_bday_humphrey_bogart
    },
    {
      year: "1907 - 1994",
      name: "Cab Calloway",
      description: "Electrifying jazz bandleader, scat singer, and Cotton Club icon celebrated worldwide for 'Minnie the Moocher.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Cab_Calloway_Gottlieb.jpg/500px-Cab_Calloway_Gottlieb.jpg",
      article: dec25BirthdaysArticles.dec25_bday_cab_calloway
    },
    {
      year: "1918 - 1981",
      name: "Anwar Sadat",
      description: "President of Egypt from 1970 to 1981 who won the Nobel Peace Prize for signing the 1979 Egyptian-Israeli peace treaty.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Anwar_Sadat_cropped_%28cropped%29%282%29.jpg/500px-Anwar_Sadat_cropped_%28cropped%29%282%29.jpg",
      article: dec25BirthdaysArticles.dec25_bday_anwar_sadat
    },
    {
      year: "1924 - 1975",
      name: "Rod Serling",
      description: "Six-time Emmy-winning television writer and host who created the groundbreaking anthology series The Twilight Zone.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Rod_Serling_1959.JPG/500px-Rod_Serling_1959.JPG",
      article: dec25BirthdaysArticles.dec25_bday_rod_serling
    }
  ],
  celebrities: [
    {
      year: "1949",
      name: "Sissy Spacek",
      description: "Academy Award-winning American actress celebrated for Carrie, Coal Miner's Daughter, In the Bedroom, and Bloodline.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Sissy_Spacek_by_David_Shankbone_%28cropped%29.jpg/500px-Sissy_Spacek_by_David_Shankbone_%28cropped%29.jpg",
      article: dec25CelebritiesArticles.dec25_celeb_sissy_spacek
    },
    {
      year: "1950",
      name: "Karl Rove",
      description: "American political strategist who served as Senior Advisor and Deputy Chief of Staff to President George W. Bush.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/82/Karl_Rove.jpg",
      article: dec25CelebritiesArticles.dec25_celeb_karl_rove
    },
    {
      year: "1954",
      name: "Annie Lennox",
      description: "Grammy- and Oscar-winning Scottish singer-songwriter who rose to global stardom with Eurythmics and solo hits.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Annie_Lennox_March_2023.jpg/500px-Annie_Lennox_March_2023.jpg",
      article: dec25CelebritiesArticles.dec25_celeb_annie_lennox
    },
    {
      year: "1968",
      name: "Helena Christensen",
      description: "Danish supermodel, photographer, and UN goodwill ambassador who co-founded Nylon magazine.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/MKr381344_Helena_Christensen_%28Cannes_2025%29.jpg/500px-MKr381344_Helena_Christensen_%28Cannes_2025%29.jpg",
      article: dec25CelebritiesArticles.dec25_celeb_helena_christensen
    },
    {
      year: "1971",
      name: "Justin Trudeau",
      description: "Canadian statesman who led the Liberal Party and served as Prime Minister of Canada from 2015 to 2025.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Prime_Minister_Trudeau%27s_message_on_Christmas_2023_%280m29s%29_%28cropped%29.jpg/500px-Prime_Minister_Trudeau%27s_message_on_Christmas_2023_%280m29s%29_%28cropped%29.jpg",
      article: dec25CelebritiesArticles.dec25_celeb_justin_trudeau
    },
    {
      year: "1976",
      name: "Armin van Buuren",
      description: "Dutch DJ and record producer voted world's top DJ five times and host of A State of Trance.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Armin_van_Buuren%2C_November_2025_%28cropped%29.jpg/500px-Armin_van_Buuren%2C_November_2025_%28cropped%29.jpg",
      article: dec25CelebritiesArticles.dec25_celeb_armin_van_buuren
    }
  ],
  deaths: [
    {
      year: "1880 - 1946",
      name: "W. C. Fields",
      description: "Sharp-tongued American comedian, juggler, and actor behind It's a Gift, You Can't Cheat an Honest Man, and The Bank Dick.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/W._C._Fields%2C_NPG_94_46.jpg/500px-W._C._Fields%2C_NPG_94_46.jpg",
      article: dec25DeathsArticles.dec25_death_wc_fields
    },
    {
      year: "1889 - 1977",
      name: "Charlie Chaplin",
      description: "Legendary English comic filmmaker and creator of the Tramp behind City Lights, Modern Times, and The Great Dictator.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Charlie_Chaplin_portrait_Getty_1739411952.jpg/500px-Charlie_Chaplin_portrait_Getty_1739411952.jpg",
      article: dec25DeathsArticles.dec25_death_charlie_chaplin
    },
    {
      year: "1893 - 1983",
      name: "Joan Miró",
      description: "Catalan painter, sculptor, and ceramicist celebrated worldwide for playful Surrealist symbols and bold primary colors.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Portrait_of_Joan_Miro%2C_Barcelona_1935_June_13.jpg/500px-Portrait_of_Joan_Miro%2C_Barcelona_1935_June_13.jpg",
      article: dec25DeathsArticles.dec25_death_joan_miro
    },
    {
      year: "1917 - 1995",
      name: "Dean Martin",
      description: "Beloved crooner, Rat Pack icon, and film star famed for 'That's Amore,' 'Everybody Loves Somebody,' and Rio Bravo.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Dean_Martin_1958.jpg/500px-Dean_Martin_1958.jpg",
      article: dec25DeathsArticles.dec25_death_dean_martin
    },
    {
      year: "1927 - 2008",
      name: "Eartha Kitt",
      description: "Trailblazing American singer, actress, and outspoken activist famed for 'Santa Baby' and her iconic turn as Catwoman.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Eartha_Kitt._2_Allan_Warren.jpg/500px-Eartha_Kitt._2_Allan_Warren.jpg",
      article: dec25DeathsArticles.dec25_death_eartha_kitt
    },
    {
      year: "1933 - 2006",
      name: "James Brown",
      description: "The Godfather of Soul whose electrifying stagecraft and revolutionary rhythms shaped funk, hip-hop, and modern pop.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/James_Brown_1996_%28HQ%29.jpg/500px-James_Brown_1996_%28HQ%29.jpg",
      article: dec25DeathsArticles.dec25_death_james_brown
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1880 - 1946",
      name: "W. C. Fields",
      description: "Sharp-tongued American comedian, juggler, and actor behind It's a Gift, You Can't Cheat an Honest Man, and The Bank Dick.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/W._C._Fields%2C_NPG_94_46.jpg/500px-W._C._Fields%2C_NPG_94_46.jpg",
      article: dec25DeathsArticles.dec25_death_wc_fields
    },
    {
      year: "1889 - 1977",
      name: "Charlie Chaplin",
      description: "Legendary English comic filmmaker and creator of the Tramp behind City Lights, Modern Times, and The Great Dictator.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Charlie_Chaplin_portrait_Getty_1739411952.jpg/500px-Charlie_Chaplin_portrait_Getty_1739411952.jpg",
      article: dec25DeathsArticles.dec25_death_charlie_chaplin
    },
    {
      year: "1893 - 1983",
      name: "Joan Miró",
      description: "Catalan painter, sculptor, and ceramicist celebrated worldwide for playful Surrealist symbols and bold primary colors.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Portrait_of_Joan_Miro%2C_Barcelona_1935_June_13.jpg/500px-Portrait_of_Joan_Miro%2C_Barcelona_1935_June_13.jpg",
      article: dec25DeathsArticles.dec25_death_joan_miro
    },
    {
      year: "1917 - 1995",
      name: "Dean Martin",
      description: "Beloved crooner, Rat Pack icon, and film star famed for 'That's Amore,' 'Everybody Loves Somebody,' and Rio Bravo.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Dean_Martin_1958.jpg/500px-Dean_Martin_1958.jpg",
      article: dec25DeathsArticles.dec25_death_dean_martin
    },
    {
      year: "1927 - 2008",
      name: "Eartha Kitt",
      description: "Trailblazing American singer, actress, and outspoken activist famed for 'Santa Baby' and her iconic turn as Catwoman.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Eartha_Kitt._2_Allan_Warren.jpg/500px-Eartha_Kitt._2_Allan_Warren.jpg",
      article: dec25DeathsArticles.dec25_death_eartha_kitt
    },
    {
      year: "1933 - 2006",
      name: "James Brown",
      description: "The Godfather of Soul whose electrifying stagecraft and revolutionary rhythms shaped funk, hip-hop, and modern pop.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/James_Brown_1996_%28HQ%29.jpg/500px-James_Brown_1996_%28HQ%29.jpg",
      article: dec25DeathsArticles.dec25_death_james_brown
    }
  ],
  recordsBroken: [
    {
      year: "1758",
      title: "Johann Georg Palitzsch Confirms First Predicted Comet Return",
      text: "Amateur astronomer Johann Georg Palitzsch spots Halley's Comet near Dresden, confirming the first mathematically predicted return of a comet in recorded history."
    },
    {
      year: "1831",
      title: "Samuel Sharpe Sparks Great Jamaican Slave Revolt",
      text: "Deacon Samuel Sharpe initiates a massive Christmas strike that grows into the Baptist War, mobilizing roughly sixty thousand enslaved workers across Jamaica."
    },
    {
      year: "1968",
      title: "Apollo 8 Executes First Crew Escape Burn From Moon Orbit",
      text: "Apollo 8 fires its engine behind the Moon to begin Earth return; astronaut Jim Lovell radios mission control joking, 'Please be informed there is a Santa Claus.'"
    },
    {
      year: "2018",
      title: "India Inaugurates Longest Rail-Road Bogibeel Bridge",
      text: "India opens the 4.94-kilometer Bogibeel rail-and-road bridge across the Brahmaputra River in Assam, setting a national record for combined steel bridge engineering."
    },
    {
      year: "2024",
      title: "Lamar Jackson Breaks Michael Vick's Quarterback Rushing Record",
      text: "Baltimore Ravens quarterback Lamar Jackson rushes for 87 yards in a 31-2 win over Houston, surpassing Michael Vick for the most career rushing yards by an NFL quarterback."
    }
  ],
  weddings: [
    {
      year: "1251",
      text: "Margaret of England marries King Alexander III of Scotland inside York Minster in a grand royal ceremony strengthening Anglo-Scottish ties."
    },
    {
      year: "1919",
      text: "Pan-Africanist leader Marcus Garvey marries fellow activist Amy Ashwood Garvey in New York City."
    },
    {
      year: "1991",
      text: "Bollywood actor Suniel Shetty marries designer Mana Shetty after a nine-year courtship."
    },
    {
      year: "1999",
      text: "Comedian Jerry Seinfeld marries author and philanthropist Jessica Sklar in Manhattan."
    },
    {
      year: "2016",
      text: "Vietnamese entertainer Tran Thanh marries singer and actress Hari Won during a lavish ceremony in Ho Chi Minh City."
    }
  ],
  divorces: [
    {
      year: "1104",
      text: "Constance of France secures an annulment ending her marriage to Hugh I, Count of Champagne, at Soissons."
    },
    {
      year: "1450",
      text: "Mamluk Sultan Sayf al-Din Jaqmaq formally divorces Ottoman princess Hund Sehzade in Cairo."
    },
    {
      year: "2005",
      text: "Japanese model Rikaco and actor Atsuro Watabe finalize their divorce after twelve years of marriage."
    },
    {
      year: "2019",
      text: "Nepalese singer Ram Krishna Dhakal and Neelam Shah end their seventeen-year marriage in Kathmandu."
    },
    {
      year: "2023",
      text: "Japanese entertainers Jin Akanishi and Meisa Kuroki jointly announce the end of their eleven-year marriage."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Rod Serling",
        year: "1924 - 1975",
        description: "Emmy-winning television writer and creator of The Twilight Zone.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Rod_Serling_1959.JPG/500px-Rod_Serling_1959.JPG",
        article: dec25BirthdaysArticles.dec25_bday_rod_serling
      }
    ],
    scientists: [],
    revolutionaries: [
      {
        name: "Muhammad Ali Jinnah",
        year: "1876 - 1948",
        description: "Constitutional barrister and founding father of Pakistan.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Jinnah1945c.jpg/500px-Jinnah1945c.jpg",
        article: dec25BirthdaysArticles.dec25_bday_muhammad_ali_jinnah
      },
      {
        name: "Anwar Sadat",
        year: "1918 - 1981",
        description: "Egyptian president and Nobel Peace Prize laureate.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Anwar_Sadat_cropped_%28cropped%29%282%29.jpg/500px-Anwar_Sadat_cropped_%28cropped%29%282%29.jpg",
        article: dec25BirthdaysArticles.dec25_bday_anwar_sadat
      }
    ],
    kings: [],
    inventors: [],
    notable: [
      {
        name: "Clara Barton",
        year: "1821 - 1912",
        description: "Battlefield nurse and founder of the American Red Cross.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/%28Union_nurse_Clara_Barton%29_%28LOC%29.jpg/500px-%28Union_nurse_Clara_Barton%29_%28LOC%29.jpg",
        article: dec25BirthdaysArticles.dec25_bday_clara_barton
      },
      {
        name: "Humphrey Bogart",
        year: "1899 - 1957",
        description: "Classic Hollywood legend of Casablanca and The Maltese Falcon.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Humphrey_Bogart_by_Elmer_Fryer_%28cropped%29.jpg/500px-Humphrey_Bogart_by_Elmer_Fryer_%28cropped%29.jpg",
        article: dec25BirthdaysArticles.dec25_bday_humphrey_bogart
      },
      {
        name: "Cab Calloway",
        year: "1907 - 1994",
        description: "Jazz bandleader, scat singer, and Cotton Club star.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Cab_Calloway_Gottlieb.jpg/500px-Cab_Calloway_Gottlieb.jpg",
        article: dec25BirthdaysArticles.dec25_bday_cab_calloway
      },
      {
        name: "Charlie Chaplin",
        year: "1889 - 1977",
        description: "Silent cinema genius behind the Tramp and City Lights.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Charlie_Chaplin_portrait_Getty_1739411952.jpg/500px-Charlie_Chaplin_portrait_Getty_1739411952.jpg",
        article: dec25DeathsArticles.dec25_death_charlie_chaplin
      },
      {
        name: "Joan Miró",
        year: "1893 - 1983",
        description: "Catalan Surrealist painter, sculptor, and ceramicist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Portrait_of_Joan_Miro%2C_Barcelona_1935_June_13.jpg/500px-Portrait_of_Joan_Miro%2C_Barcelona_1935_June_13.jpg",
        article: dec25DeathsArticles.dec25_death_joan_miro
      },
      {
        name: "Dean Martin",
        year: "1917 - 1995",
        description: "Rat Pack crooner and Hollywood screen star.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Dean_Martin_1958.jpg/500px-Dean_Martin_1958.jpg",
        article: dec25DeathsArticles.dec25_death_dean_martin
      },
      {
        name: "Eartha Kitt",
        year: "1927 - 2008",
        description: "Multilingual cabaret vocalist, actress, and activist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Eartha_Kitt._2_Allan_Warren.jpg/500px-Eartha_Kitt._2_Allan_Warren.jpg",
        article: dec25DeathsArticles.dec25_death_eartha_kitt
      },
      {
        name: "James Brown",
        year: "1933 - 2006",
        description: "The Godfather of Soul and funk innovator.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/James_Brown_1996_%28HQ%29.jpg/500px-James_Brown_1996_%28HQ%29.jpg",
        article: dec25DeathsArticles.dec25_death_james_brown
      },
      {
        name: "W. C. Fields",
        year: "1880 - 1946",
        description: "Classic American comedian, juggler, and film satirist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/W._C._Fields%2C_NPG_94_46.jpg/500px-W._C._Fields%2C_NPG_94_46.jpg",
        article: dec25DeathsArticles.dec25_death_wc_fields
      }
    ]
  },
  quote: {
    text: "Power concedes nothing without a demand. It never did and it never will.",
    author: "Frederick Douglass"
  },
  quotes: [
    {
      text: "Power concedes nothing without a demand. It never did and it never will.",
      author: "Frederick Douglass"
    },
    {
      text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
      author: "Marie Curie"
    },
    {
      text: "Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.",
      author: "Martin Luther King Jr."
    },
    {
      text: "Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world.",
      author: "Albert Einstein"
    }
  ],
  trending: [
    "William Crowned King",
    "Gorbachev Resigns 1991",
    "Crossing the Delaware",
    "Bernard King 60 Points",
    "Nikola Jokic 56 Points"
  ],
  didYouKnow: {
    year: "1950",
    text: "Four Scottish university students broke into Westminster Abbey before dawn to steal the Stone of Scone, a sandstone coronation block captured by England centuries earlier. As they hauled it away, the heavy slab cracked in two pieces, yet they still smuggled both halves northward."
  },
  funFact: {
    year: "1870",
    text: "Composer Richard Wagner secretly hired a small chamber orchestra and squeezed the players onto his Swiss villa staircase at dawn to surprise his wife Cosima. She woke up believing she was dreaming until her husband carried their children upstairs holding the finished sheet music."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1821 - 1912",
        name: "Clara Barton",
        description: "American Red Cross founder",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/%28Union_nurse_Clara_Barton%29_%28LOC%29.jpg/500px-%28Union_nurse_Clara_Barton%29_%28LOC%29.jpg",
        article: dec25BirthdaysArticles.dec25_bday_clara_barton
      },
      {
        year: "1876 - 1948",
        name: "Muhammad Ali Jinnah",
        description: "Founding father of Pakistan",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Jinnah1945c.jpg/500px-Jinnah1945c.jpg",
        article: dec25BirthdaysArticles.dec25_bday_muhammad_ali_jinnah
      },
      {
        year: "1899 - 1957",
        name: "Humphrey Bogart",
        description: "Classic Hollywood legend",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Humphrey_Bogart_by_Elmer_Fryer_%28cropped%29.jpg/500px-Humphrey_Bogart_by_Elmer_Fryer_%28cropped%29.jpg",
        article: dec25BirthdaysArticles.dec25_bday_humphrey_bogart
      },
      {
        year: "1907 - 1994",
        name: "Cab Calloway",
        description: "Jazz bandleader and singer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Cab_Calloway_Gottlieb.jpg/500px-Cab_Calloway_Gottlieb.jpg",
        article: dec25BirthdaysArticles.dec25_bday_cab_calloway
      },
      {
        year: "1918 - 1981",
        name: "Anwar Sadat",
        description: "Former Egyptian president",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Anwar_Sadat_cropped_%28cropped%29%282%29.jpg/500px-Anwar_Sadat_cropped_%28cropped%29%282%29.jpg",
        article: dec25BirthdaysArticles.dec25_bday_anwar_sadat
      },
      {
        year: "1924 - 1975",
        name: "Rod Serling",
        description: "Creator of The Twilight Zone",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Rod_Serling_1959.JPG/500px-Rod_Serling_1959.JPG",
        article: dec25BirthdaysArticles.dec25_bday_rod_serling
      }
    ],
    historicalFact: {
      text: "Explorer Christopher Columbus lost his flagship Santa Maria when it struck a coral reef off Haiti. His crew salvaged the wrecked timber to build Fort La Navidad, the first European outpost anywhere in the Americas.",
      year: "1492"
    },
    todaysStars: [
      {
        year: "1949",
        name: "Sissy Spacek",
        description: "Oscar-winning actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Sissy_Spacek_by_David_Shankbone_%28cropped%29.jpg/500px-Sissy_Spacek_by_David_Shankbone_%28cropped%29.jpg",
        article: dec25CelebritiesArticles.dec25_celeb_sissy_spacek
      },
      {
        year: "1950",
        name: "Karl Rove",
        description: "Political strategist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/82/Karl_Rove.jpg",
        article: dec25CelebritiesArticles.dec25_celeb_karl_rove
      },
      {
        year: "1954",
        name: "Annie Lennox",
        description: "Eurythmics singer-songwriter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Annie_Lennox_March_2023.jpg/500px-Annie_Lennox_March_2023.jpg",
        article: dec25CelebritiesArticles.dec25_celeb_annie_lennox
      },
      {
        year: "1968",
        name: "Helena Christensen",
        description: "Danish supermodel and photographer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/MKr381344_Helena_Christensen_%28Cannes_2025%29.jpg/500px-MKr381344_Helena_Christensen_%28Cannes_2025%29.jpg",
        article: dec25CelebritiesArticles.dec25_celeb_helena_christensen
      },
      {
        year: "1971",
        name: "Justin Trudeau",
        description: "Former Canadian prime minister",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Prime_Minister_Trudeau%27s_message_on_Christmas_2023_%280m29s%29_%28cropped%29.jpg/500px-Prime_Minister_Trudeau%27s_message_on_Christmas_2023_%280m29s%29_%28cropped%29.jpg",
        article: dec25CelebritiesArticles.dec25_celeb_justin_trudeau
      },
      {
        year: "1976",
        name: "Armin van Buuren",
        description: "Dutch trance DJ and producer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Armin_van_Buuren%2C_November_2025_%28cropped%29.jpg/500px-Armin_van_Buuren%2C_November_2025_%28cropped%29.jpg",
        article: dec25CelebritiesArticles.dec25_celeb_armin_van_buuren
      }
    ],
    inventionArchive: [
      {
        year: "1741",
        text: "Swedish astronomer Anders Celsius introduces his 100-point centigrade temperature scale in Uppsala, establishing a durable metric foundation for modern science."
      },
      {
        year: "1809",
        text: "Frontier surgeon Ephraim McDowell successfully removes a large abdominal tumor from Jane Todd Crawford in Danville, Kentucky, pioneering modern abdominal surgery."
      },
      {
        year: "1830",
        text: "The South Carolina Canal and Rail Road launches regular steam passenger service using the Best Friend of Charleston locomotive carrying 141 riders."
      },
      {
        year: "1990",
        text: "Tim Berners-Lee demonstrates the first working HTTP communication between a WorldWideWeb browser and server on NeXT computers at CERN."
      },
      {
        year: "2017",
        text: "China's Long March 2C rocket lifts three Yaogan 30 reconnaissance satellites into orbit from the Xichang Satellite Launch Center."
      },
      {
        year: "2021",
        text: "The James Webb Space Telescope launches atop an Ariane 5 rocket from Kourou, French Guiana, heading toward the Sun-Earth L2 point."
      }
    ],
    historicalRecords: [
      {
        year: "1758",
        text: "Johann Georg Palitzsch spots Halley's Comet, confirming the first mathematically predicted comet return."
      },
      {
        year: "1831",
        text: "Samuel Sharpe sparks the Great Jamaican Slave Revolt involving roughly 60,000 enslaved workers."
      },
      {
        year: "1968",
        text: "Apollo 8 fires its trans-Earth injection burn behind the Moon as Jim Lovell jokes Santa Claus exists."
      },
      {
        year: "2018",
        text: "India inaugurates the 4.94-kilometer Bogibeel rail-road bridge across the Brahmaputra River in Assam."
      },
      {
        year: "2024",
        text: "Lamar Jackson rushes for 87 yards against Houston to break Michael Vick's NFL quarterback rushing record."
      }
    ]
  }
};
