import { DayData } from "../../types";
import { dec21EventsArticles } from "./dec21/eventsArticles";
import { dec21FirstTimeArticles } from "./dec21/firstTimeArticles";
import { dec21WarArticles } from "./dec21/warArticles";
import { dec21FilmArticles } from "./dec21/filmArticles";
import { dec21CrimesArticles } from "./dec21/crimesArticles";
import { dec21MusicArticles } from "./dec21/musicArticles";
import { dec21SportArticles } from "./dec21/sportArticles";
import { dec21BirthdaysArticles } from "./dec21/birthdaysArticles";
import { dec21CelebritiesArticles } from "./dec21/celebritiesArticles";
import { dec21DeathsArticles } from "./dec21/deathsArticles";

export const December21Data: DayData = {
  date: "December 21",
  headline: "Radium Discovery, Apollo 8 Launch, and Snow White Premiere",
  events: [
    {
      id: "dec21_1",
      year: "1898",
      title: "Marie and Pierre Curie Report Radium Discovery to French Academy of Sciences",
      imageLabel: "Marie and Pierre Curie Discovery",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/41/Pierre_Curie_%281859-1906%29_and_Marie_Sklodowska_Curie_%281867-1934%29%2C_c._1903_%284405627519%29.jpg",
      featuredImage: {
        title: "Marie and Pierre Curie Discovery",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/41/Pierre_Curie_%281859-1906%29_and_Marie_Sklodowska_Curie_%281867-1934%29%2C_c._1903_%284405627519%29.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Radium",
        credit: "Wikimedia Commons"
      },
      text: "Marie and Pierre Curie report the discovery of radium to the French Academy of Sciences in Paris and introduce a radioactive element that reshapes modern medicine.\n[FEATURED_IMAGE]\nTitle: Marie and Pierre Curie Discovery\nImage URL: https://upload.wikimedia.org/wikipedia/commons/4/41/Pierre_Curie_%281859-1906%29_and_Marie_Sklodowska_Curie_%281867-1934%29%2C_c._1903_%284405627519%29.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Radium\n[/FEATURED_IMAGE]",
      article: dec21EventsArticles.dec21_1_curies_discover_radium_1898
    },
    {
      id: "dec21_2",
      year: "1620",
      title: "William Bradford and Mayflower Pilgrims Come Ashore Near Plymouth Rock",
      text: "William Bradford and the Mayflower Pilgrims come ashore near Plymouth Rock in Massachusetts to establish the first permanent European colony across New England.",
      article: dec21EventsArticles.dec21_2_mayflower_pilgrims_plymouth_1620
    },
    {
      id: "dec21_3",
      year: "1965",
      title: "United Nations Adopts International Convention to Eliminate Racial Discrimination",
      text: "United Nations delegates adopt the International Convention on the Elimination of All Forms of Racial Discrimination to ban state-backed racial bias worldwide.",
      article: dec21EventsArticles.dec21_3_un_icerd_convention_1965
    },
    {
      id: "dec21_4",
      year: "1991",
      title: "Eleven Republic Leaders Sign Alma-Ata Protocol Dissolving Soviet Union",
      text: "Leaders of eleven former Soviet republics sign the Alma-Ata Protocol in Kazakhstan to dissolve the Soviet Union and form the Commonwealth of Independent States.",
      article: dec21EventsArticles.dec21_4_alma_ata_protocol_soviet_dissolution_1991
    },
    {
      id: "dec21_5",
      year: "2016",
      title: "Nigeria Launches Federal Whistleblowing Policy in Abuja to Recover Public Funds",
      text: "Nigeria launches its federal Whistleblowing Policy in Abuja to reward citizens who expose stolen public assets and financial bribery with a share of recovered funds.",
      article: dec21EventsArticles.dec21_5_nigeria_whistleblowing_policy_2016
    },
    {
      id: "dec21_6",
      year: "2022",
      title: "Volodymyr Zelenskyy Visits Washington and Addresses United States Congress",
      text: "Volodymyr Zelenskyy visits Washington on his first wartime trip outside Ukraine and delivers a forceful address before a joint session of the United States Congress.",
      article: dec21EventsArticles.dec21_6_zelenskyy_addresses_us_congress_2022
    }
  ],
  firstTimeEver: [
    {
      id: "dec21_fte_1",
      year: "1861",
      title: "President Abraham Lincoln Signs Legislation Creating First United States Medal of Honor",
      text: "President Abraham Lincoln signs Public Resolution 82 into law and establishes the Navy Medal of Valor as the United States military's first-ever Medal of Honor award.",
      article: dec21FirstTimeArticles.dec21_fte_1_navy_medal_of_honor_1861
    },
    {
      id: "dec21_fte_2",
      year: "1923",
      title: "Britain and Nepal Sign Treaty of Kathmandu Recognizing Himalayan Kingdom Independence",
      text: "Envoys from Britain and Nepal sign the Treaty of Kathmandu to grant Nepal its very first formal international recognition as a fully independent sovereign kingdom.",
      article: dec21FirstTimeArticles.dec21_fte_2_treaty_of_kathmandu_nepal_1923
    },
    {
      id: "dec21_fte_3",
      year: "1968",
      title: "Apollo 8 Launches First Crewed Spacecraft Out of Earth Orbit Toward the Moon",
      text: "Apollo 8 lifts off from Cape Kennedy to carry Frank Borman, James Lovell, and Bill Anders on humanity's first crewed journey out of Earth orbit toward the Moon.",
      article: dec21FirstTimeArticles.dec21_fte_3_apollo_8_launch_1968
    },
    {
      id: "dec21_fte_4",
      year: "1995",
      title: "Israel Transfers Municipal Control of Bethlehem to Palestinian Authority Under Oslo",
      text: "Troops pull back from Bethlehem as Israel hands municipal authority over the historic city to the Palestinian Authority for the first time under the Oslo Accords.",
      article: dec21FirstTimeArticles.dec21_fte_4_bethlehem_handover_oslo_1995
    },
    {
      id: "dec21_fte_5",
      year: "2007",
      title: "Africa Sends First Dedicated Continental Telecommunications Satellite Into Orbit",
      text: "Africa sends its first dedicated continental telecommunications satellite, RASCOM-QAF 1, into orbit aboard a European Ariane 5 rocket from Kourou in French Guiana.",
      article: dec21FirstTimeArticles.dec21_fte_5_rascom_qaf1_africa_satellite_2007
    },
    {
      id: "dec21_fte_6",
      year: "2015",
      title: "SpaceX Completes First Upright Orbital Rocket Booster Landing Back on Solid Ground",
      text: "SpaceX engineers guide a Falcon 9 first-stage orbital rocket booster down vertically at Cape Canaveral in the aerospace industry's first upright ground landing.",
      article: dec21FirstTimeArticles.dec21_fte_6_spacex_falcon_9_landing_2015
    }
  ],
  war: [
    {
      id: "dec21_war_1",
      year: "69",
      title: "Roman Senate Proclaims Flavian Commander Vespasian Emperor Following Civil War",
      text: "Following the defeat of Vitellius in Rome, the Roman Senate proclaims general Titus Flavius Vespasianus emperor, establishing the Flavian dynasty after the Year of the Four Emperors.",
      article: dec21WarArticles.dec21_war_1_vespasian_proclaimed_emperor_69
    },
    {
      id: "dec21_war_2",
      year: "1832",
      title: "Egyptian Forces Under Ibrahim Pasha Rout Ottoman Army at Battle of Konya",
      text: "Egyptian forces commanded by Ibrahim Pasha decisively defeat a larger Ottoman army led by Grand Vizier Reşid Mehmed Pasha at the Battle of Konya in central Anatolia.",
      article: dec21WarArticles.dec21_war_2_battle_of_konya_1832
    },
    {
      id: "dec21_war_3",
      year: "1866",
      title: "Lakota Alongside Cheyenne and Arapaho Warriors Wipe Out Fetterman Detachment",
      text: "Allied Lakota, Cheyenne, and Arapaho warriors ambush and destroy Captain William J. Fetterman's eighty-one-man U.S. Army column near Fort Phil Kearny along the Bozeman Trail.",
      article: dec21WarArticles.dec21_war_3_fetterman_fight_wyoming_1866
    },
    {
      id: "dec21_war_4",
      year: "1979",
      title: "Rival Delegations Sign Lancaster House Agreement Ending Rhodesian Bush War",
      text: "British diplomats and rival nationalist delegations sign the Lancaster House Agreement in London, ending the Rhodesian Bush War and paving the way for Zimbabwean independence.",
      article: dec21WarArticles.dec21_war_4_lancaster_house_agreement_1979
    },
    {
      id: "dec21_war_5",
      year: "2004",
      title: "Suicide Bomber Strikes Forward Operating Base Marez Dining Tent in Mosul",
      text: "A suicide bomber infiltrates Forward Operating Base Marez in Mosul, Iraq, detonating explosives inside a crowded dining tent and killing twenty-two people.",
      article: dec21WarArticles.dec21_war_5_fob_marez_mosul_bombing_2004
    },
    {
      id: "dec21_war_6",
      year: "2010",
      title: "United States Senate Votes to Ratify New START Nuclear Arms Treaty With Russia",
      text: "The United States Senate votes 71 to 26 to ratify the New START treaty with Russia, capping deployed strategic nuclear warheads and restoring mutual on-site inspections.",
      article: dec21WarArticles.dec21_war_6_us_senate_ratifies_new_start_2010
    }
  ],
  film: [
    {
      id: "dec21_film_1",
      year: "1937",
      title: "Walt Disney Premieres First Full-Length Animated Feature Snow White in Los Angeles",
      text: "Walt Disney Pictures premieres Snow White and the Seven Dwarfs at the Carthay Circle Theatre in Los Angeles, debuting cinema's first full-length cel-animated feature film.",
      article: dec21FilmArticles.dec21_film_1_snow_white_premieres_1937
    },
    {
      id: "dec21_film_2",
      year: "1967",
      title: "Mike Nichols Debuts The Graduate Transforming American Youth Cinema and Soundtracks",
      text: "Mike Nichols's satire The Graduate opens in New York starring Dustin Hoffman and Anne Bancroft alongside Simon & Garfunkel songs, becoming a defining New Hollywood hit.",
      article: dec21FilmArticles.dec21_film_2_the_graduate_debuts_1967
    },
    {
      id: "dec21_film_3",
      year: "1990",
      title: "Arnold Schwarzenegger Stars in Action Comedy Kindergarten Cop Opening Nationwide",
      text: "Director Ivan Reitman's action comedy Kindergarten Cop opens nationwide starring Arnold Schwarzenegger as an undercover Los Angeles detective posing as a schoolteacher.",
      article: dec21FilmArticles.dec21_film_3_kindergarten_cop_opens_1990
    },
    {
      id: "dec21_film_4",
      year: "2001",
      title: "Ron Howard's Biographical Drama A Beautiful Mind Opens Across American Theaters",
      text: "Ron Howard's biographical drama A Beautiful Mind opens in select theaters starring Russell Crowe as Nobel laureate mathematician John Nash before winning four Academy Awards.",
      article: dec21FilmArticles.dec21_film_4_a_beautiful_mind_opens_2001
    },
    {
      id: "dec21_film_5",
      year: "2018",
      title: "James Wan's Underwater Superhero Adventure Aquaman Opens Across American Cinemas",
      text: "Director James Wan's superhero adventure Aquaman opens in North American theaters starring Jason Momoa, becoming the highest-grossing film in the DC Extended Universe.",
      article: dec21FilmArticles.dec21_film_5_aquaman_opens_2018
    }
  ],
  crimes: [
    {
      id: "dec21_crime_1",
      year: "1907",
      title: "Chilean Soldiers Open Fire on Striking Nitrate Miners at Santa Maria School",
      text: "Chilean military troops open fire on thousands of striking nitrate miners and their families inside the Domingo Santa María School in Iquique, killing hundreds in one of South America's deadliest labor massacres.",
      article: dec21CrimesArticles.dec21_crime_1_santa_maria_school_massacre_1907
    },
    {
      id: "dec21_crime_2",
      year: "1975",
      title: "Militants Led by Carlos the Jackal Raid OPEC Headquarters in Vienna",
      text: "Six armed militants led by Carlos the Jackal storm an OPEC ministerial meeting in Vienna, killing three people and seizing oil ministers as hostages aboard a hijacked airliner.",
      article: dec21CrimesArticles.dec21_crime_2_carlos_the_jackal_opec_raid_1975
    },
    {
      id: "dec21_crime_3",
      year: "1999",
      title: "Spanish Civil Guard Intercepts ETA Explosives Van Bound for Madrid Skyscraper",
      text: "Spain's Civil Guard intercepts a van packed with 950 kilograms of explosives near Calatayud, thwarting an ETA plot to bomb Madrid's Torre Picasso skyscraper.",
      article: dec21CrimesArticles.dec21_crime_3_spain_intercepts_eta_van_1999
    },
    {
      id: "dec21_crime_4",
      year: "2014",
      title: "Jordan Hangs Eleven Convicted Murderers at Swaqa Prison Ending Eight-Year Moratorium",
      text: "Jordan executes eleven men convicted of murder at Swaqa Correctional Facility, ending an eight-year national moratorium on capital punishment.",
      article: dec21CrimesArticles.dec21_crime_4_jordan_ends_execution_moratorium_2014
    },
    {
      id: "dec21_crime_5",
      year: "2023",
      title: "Gunman Opens Fire Inside Charles University Faculty of Arts in Prague",
      text: "A gunman opens fire inside the Faculty of Arts building at Charles University in central Prague, killing fourteen people in the deadliest mass shooting in modern Czech history.",
      article: dec21CrimesArticles.dec21_crime_5_prague_charles_university_shooting_2023
    }
  ],
  music: [
    {
      id: "dec21_music_1",
      year: "1934",
      title: "Sergei Prokofiev Premieres Orchestral Suite Lieutenant Kijé Over Moscow Radio Broadcast",
      text: "Sergei Prokofiev conducts a Moscow radio broadcast premiering his orchestral suite Lieutenant Kijé, adapted from his first film score.",
      article: dec21MusicArticles.dec21_music_1_prokofiev_lieutenant_kije_1934
    },
    {
      id: "dec21_music_2",
      year: "1983",
      title: "Van Halen Releases Synthesizer Anthem Jump Ahead of Multi-Platinum Album",
      text: "American rock band Van Halen releases \"Jump\" as the lead single from 1984, pairing Eddie Van Halen's synthesizer riff with David Lee Roth's vocals to top the Billboard Hot 100.",
      article: dec21MusicArticles.dec21_music_2_van_halen_jump_single_1983
    },
    {
      id: "dec21_music_3",
      year: "1993",
      title: "R&B Quartet Jodeci Drops Sophomore Album Diary of a Mad Band Across America",
      text: "R&B vocal quartet Jodeci releases its second studio album Diary of a Mad Band, cementing their gritty hip-hop soul sound and debuting inside the Billboard Top Ten.",
      article: dec21MusicArticles.dec21_music_3_jodeci_diary_mad_band_1993
    },
    {
      id: "dec21_music_4",
      year: "2009",
      title: "Lil Wayne's Label Young Money Releases Compilation Debut We Are Young Money",
      text: "Lil Wayne's imprint Young Money Entertainment issues its collaborative debut We Are Young Money, showcasing Drake, Nicki Minaj, Tyga, and Lloyd on hits including \"BedRock.\"",
      article: dec21MusicArticles.dec21_music_4_we_are_young_money_2009
    },
    {
      id: "dec21_music_5",
      year: "2011",
      title: "Toronto Singer The Weeknd Releases Echoes of Silence Completing Dark R&B Trilogy",
      text: "Canadian singer Abel Tesfaye, known as The Weeknd, releases his free mixtape Echoes of Silence online, completing his breakthrough 2011 Trilogy.",
      article: dec21MusicArticles.dec21_music_5_the_weeknd_echoes_silence_2011
    }
  ],
  sport: [
    {
      id: "dec21_sport_1",
      year: "1941",
      title: "Sid Luckman Leads Chicago Bears Past New York Giants in NFL Championship Game",
      text: "Quarterback Sid Luckman guides the Chicago Bears to a 37-9 win over the New York Giants at Wrigley Field, securing back-to-back NFL Championship titles.",
      article: dec21SportArticles.dec21_sport_1_bears_win_nfl_title_1941
    },
    {
      id: "dec21_sport_2",
      year: "1969",
      title: "Montreal Canadiens Skate Past Rival Boston Bruins at Packed Boston Garden",
      text: "The Montreal Canadiens defeat the Boston Bruins 5-2 at Boston Garden, extending an intense Original Six rivalry showdown during the 1969-70 NHL season.",
      article: dec21SportArticles.dec21_sport_2_canadiens_beat_bruins_1969
    },
    {
      id: "dec21_sport_3",
      year: "1997",
      title: "Detroit Lions Running Back Barry Sanders Surpasses Two Thousand Rushing Yards",
      text: "Detroit Lions running back Barry Sanders rushes for 184 yards against the New York Jets at the Pontiac Silverdome to reach 2,053 yards on the season.",
      article: dec21SportArticles.dec21_sport_3_barry_sanders_2000_yards_1997
    },
    {
      id: "dec21_sport_4",
      year: "2013",
      title: "Bayern Munich Defeats Raja Casablanca in Marrakesh Lifting FIFA Club World Cup",
      text: "Bayern Munich defeats Moroccan host club Raja Casablanca 2-0 in Marrakesh behind first-half goals from Dante and Thiago Alcântara to lift the FIFA Club World Cup trophy.",
      article: dec21SportArticles.dec21_sport_4_bayern_club_world_cup_2013
    },
    {
      id: "dec21_sport_5",
      year: "2017",
      title: "LeBron James Scores Thirty-Four Points Lifting Cleveland Cavaliers Past Chicago Bulls",
      text: "LeBron James scores thirty-four points with nine assists as the Cleveland Cavaliers overcome the Chicago Bulls 115-112 at Quicken Loans Arena.",
      article: dec21SportArticles.dec21_sport_5_lebron_cavaliers_beat_bulls_2017
    }
  ],
  birthdays: [
    {
      year: "1401 — 1428",
      name: "Masaccio",
      description: "Early Renaissance Florentine painter who pioneered linear perspective, natural human anatomy, and chiaroscuro lighting in the Brancacci Chapel.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/96/Masaccio_Self_Portrait.jpg",
      article: dec21BirthdaysArticles.dec21_bday_masaccio
    },
    {
      year: "1804 — 1881",
      name: "Benjamin Disraeli",
      description: "British statesman, novelist, and Conservative Prime Minister who shaped Victorian imperial policy and authored Sybil and Coningsby.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Benjamin_Disraeli%2C_Earl_of_Beaconsfield_%283x4_cropped%29.jpg/500px-Benjamin_Disraeli%2C_Earl_of_Beaconsfield_%283x4_cropped%29.jpg",
      article: dec21BirthdaysArticles.dec21_bday_benjamin_disraeli
    },
    {
      year: "1911 — 1947",
      name: "Josh Gibson",
      description: "Hall of Fame Negro Leagues catcher and prodigious power hitter for the Homestead Grays and Pittsburgh Crawfords.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/75/Josh_Gibson_1931.jpg",
      article: dec21BirthdaysArticles.dec21_bday_josh_gibson
    },
    {
      year: "1917 — 1985",
      name: "Heinrich Böll",
      description: "Nobel Prize-winning German novelist and essayist of Billiards at Half-Past Nine and The Lost Honour of Katharina Blum.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Bundesarchiv_B_145_Bild-F062164-0004%2C_Bonn%2C_Heinrich_B%C3%B6ll.jpg/500px-Bundesarchiv_B_145_Bild-F062164-0004%2C_Bonn%2C_Heinrich_B%C3%B6ll.jpg",
      article: dec21BirthdaysArticles.dec21_bday_heinrich_boll
    },
    {
      year: "1949 — 1987",
      name: "Thomas Sankara",
      description: "Pan-African revolutionary and President of Burkina Faso who championed reforestation, literacy, vaccination campaigns, and women's rights.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Thomas_Sankara_in_Harlem_%281984%29.png/500px-Thomas_Sankara_in_Harlem_%281984%29.png",
      article: dec21BirthdaysArticles.dec21_bday_thomas_sankara
    },
    {
      year: "1959 — 1998",
      name: "Florence Griffith Joyner",
      description: "Three-time Olympic gold medalist track sprinter whose 1988 100-meter and 200-meter world records stand unmatched decades later.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Florence_Griffith_Joyner2.jpg/500px-Florence_Griffith_Joyner2.jpg",
      article: dec21BirthdaysArticles.dec21_bday_florence_griffith_joyner
    }
  ],
  celebrities: [
    {
      year: "1937",
      name: "Jane Fonda",
      description: "Two-time Academy Award-winning American actress and lifelong political and environmental activist known for Klute and Coming Home.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Jane_Fonda_gaslit-65.jpg/500px-Jane_Fonda_gaslit-65.jpg",
      article: dec21CelebritiesArticles.dec21_celeb_jane_fonda
    },
    {
      year: "1948",
      name: "Samuel L. Jackson",
      description: "Honorary Oscar-winning American screen icon celebrated for Pulp Fiction, Django Unchained, and his Nick Fury role in Marvel cinema.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/SamuelLJackson.jpg/500px-SamuelLJackson.jpg",
      article: dec21CelebritiesArticles.dec21_celeb_samuel_l_jackson
    },
    {
      year: "1954",
      name: "Chris Evert",
      description: "Former world number one American tennis champion who won eighteen Grand Slam singles titles and reached thirty-four major finals.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Chris_Evert.jpg/500px-Chris_Evert.jpg",
      article: dec21CelebritiesArticles.dec21_celeb_chris_evert
    },
    {
      year: "1966",
      name: "Kiefer Sutherland",
      description: "Emmy and Golden Globe-winning Canadian-British actor acclaimed for starring as Jack Bauer in 24, Stand by Me, and Designated Survivor.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Kiefer_Sutherland-3585_%28cropped%29.jpg/500px-Kiefer_Sutherland-3585_%28cropped%29.jpg",
      article: dec21CelebritiesArticles.dec21_celeb_kiefer_sutherland
    },
    {
      year: "1977",
      name: "Emmanuel Macron",
      description: "French statesman elected President of France in 2017 and re-elected in 2022 after serving as Minister of the Economy.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Emmanuel_Macron_2025_%28cropped%29.jpg/500px-Emmanuel_Macron_2025_%28cropped%29.jpg",
      article: dec21CelebritiesArticles.dec21_celeb_emmanuel_macron
    },
    {
      year: "1983",
      name: "Steven Yeun",
      description: "Oscar-nominated and Emmy-winning actor acclaimed for Beef, Minari, Burning, and The Walking Dead.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Steven_Yeun_at_the_2025_Sundance_Film_Festival_%28cropped%29.jpg/500px-Steven_Yeun_at_the_2025_Sundance_Film_Festival_%28cropped%29.jpg",
      article: dec21CelebritiesArticles.dec21_celeb_steven_yeun
    }
  ],
  deaths: [
    {
      year: "1313 — 1375",
      name: "Giovanni Boccaccio",
      description: "Italian Renaissance humanist writer and poet famed worldwide for his prose masterpiece The Decameron.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Andrea_del_Castagno_Giovanni_Boccaccio_c_1450.jpg/500px-Andrea_del_Castagno_Giovanni_Boccaccio_c_1450.jpg",
      article: dec21DeathsArticles.dec21_death_giovanni_boccaccio
    },
    {
      year: "1725 — 1807",
      name: "John Newton",
      description: "English Anglican cleric, abolitionist, and former slave-ship captain who composed the hymn \"Amazing Grace.\"",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/JohnNewtonColour.jpg",
      article: dec21DeathsArticles.dec21_death_john_newton
    },
    {
      year: "1896 — 1940",
      name: "F. Scott Fitzgerald",
      description: "Jazz Age American novelist and chronicler of the Roaring Twenties best known for The Great Gatsby and Tender Is the Night.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/F._Scott_Fitzgerald_%281921_portrait_-_crop%29_Retouched.jpg/500px-F._Scott_Fitzgerald_%281921_portrait_-_crop%29_Retouched.jpg",
      article: dec21DeathsArticles.dec21_death_f_scott_fitzgerald
    },
    {
      year: "1885 — 1945",
      name: "George S. Patton",
      description: "Decorated United States Army general who commanded the Seventh and Third Armies across North Africa and Western Europe in World War II.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/General_George_Patton_by_Robert_F._Cranston%2C_Lee_Elkins%2C_and_Harry_Warnecke%2C_1945%2C_color_carbro_print%2C_from_the_National_Portrait_Gallery_-_NPG-NPG_95_404Patton-000002.jpg/500px-thumbnail.jpg",
      article: dec21DeathsArticles.dec21_death_george_s_patton
    },
    {
      year: "1907 — 1988",
      name: "Nikolaas Tinbergen",
      description: "Dutch biologist and ethologist who shared the 1973 Nobel Prize in Physiology or Medicine for pioneering research on animal behavior.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/1978_Medizin_26._Juni_bis_30._Juni%3B_Diskussionen-_Nikolaas_Tinbergen_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._111242d.jpeg/500px-1978_Medizin_26._Juni_bis_30._Juni%3B_Diskussionen-_Nikolaas_Tinbergen_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._111242d.jpeg",
      article: dec21DeathsArticles.dec21_death_nikolaas_tinbergen
    },
    {
      year: "1927 — 2010",
      name: "Enzo Bearzot",
      description: "Italian football manager who coached the Azzurri to their triumphant 1982 FIFA World Cup victory in Spain.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Enzo_Bearzot_1982.jpg/500px-Enzo_Bearzot_1982.jpg",
      article: dec21DeathsArticles.dec21_death_enzo_bearzot
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1313 — 1375",
      name: "Giovanni Boccaccio",
      description: "Italian Renaissance humanist writer and poet famed worldwide for his prose masterpiece The Decameron.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Andrea_del_Castagno_Giovanni_Boccaccio_c_1450.jpg/500px-Andrea_del_Castagno_Giovanni_Boccaccio_c_1450.jpg",
      article: dec21DeathsArticles.dec21_death_giovanni_boccaccio
    },
    {
      year: "1725 — 1807",
      name: "John Newton",
      description: "English Anglican cleric, abolitionist, and former slave-ship captain who composed the hymn \"Amazing Grace.\"",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/JohnNewtonColour.jpg",
      article: dec21DeathsArticles.dec21_death_john_newton
    },
    {
      year: "1896 — 1940",
      name: "F. Scott Fitzgerald",
      description: "Jazz Age American novelist and chronicler of the Roaring Twenties best known for The Great Gatsby and Tender Is the Night.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/F._Scott_Fitzgerald_%281921_portrait_-_crop%29_Retouched.jpg/500px-F._Scott_Fitzgerald_%281921_portrait_-_crop%29_Retouched.jpg",
      article: dec21DeathsArticles.dec21_death_f_scott_fitzgerald
    },
    {
      year: "1885 — 1945",
      name: "George S. Patton",
      description: "Decorated United States Army general who commanded the Seventh and Third Armies across North Africa and Western Europe in World War II.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/General_George_Patton_by_Robert_F._Cranston%2C_Lee_Elkins%2C_and_Harry_Warnecke%2C_1945%2C_color_carbro_print%2C_from_the_National_Portrait_Gallery_-_NPG-NPG_95_404Patton-000002.jpg/500px-thumbnail.jpg",
      article: dec21DeathsArticles.dec21_death_george_s_patton
    },
    {
      year: "1907 — 1988",
      name: "Nikolaas Tinbergen",
      description: "Dutch biologist and ethologist who shared the 1973 Nobel Prize in Physiology or Medicine for pioneering research on animal behavior.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/1978_Medizin_26._Juni_bis_30._Juni%3B_Diskussionen-_Nikolaas_Tinbergen_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._111242d.jpeg/500px-1978_Medizin_26._Juni_bis_30._Juni%3B_Diskussionen-_Nikolaas_Tinbergen_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._111242d.jpeg",
      article: dec21DeathsArticles.dec21_death_nikolaas_tinbergen
    },
    {
      year: "1927 — 2010",
      name: "Enzo Bearzot",
      description: "Italian football manager who coached the Azzurri to their triumphant 1982 FIFA World Cup victory in Spain.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Enzo_Bearzot_1982.jpg/500px-Enzo_Bearzot_1982.jpg",
      article: dec21DeathsArticles.dec21_death_enzo_bearzot
    }
  ],
  recordsBroken: [
    {
      year: "1972",
      title: "Bobby Orr Breaks All-Time NHL Scoring Mark for Defensemen",
      text: "Boston Bruins defenseman Bobby Orr notches an assist in an 8-1 win over Detroit to reach 541 career points, breaking the NHL career scoring record for defensemen."
    },
    {
      year: "1975",
      title: "Buffalo Sabres Erupt for Record Eight Goals in One Period",
      text: "The Buffalo Sabres score an NHL-record eight third-period goals and record forty team points during a 14-2 victory over the Washington Capitals."
    },
    {
      year: "1985",
      title: "Oilers and Blackhawks Tie NHL Combined Single-Game Goal Mark",
      text: "Edmonton defeats Chicago 12-9 in a twenty-one-goal shootout that ties the all-time NHL record for combined goals scored by two teams in a single game."
    },
    {
      year: "1991",
      title: "Alexander Mogilny Scores Five-Second Fastest NHL Opening Goal",
      text: "Buffalo Sabres winger Alexander Mogilny scores just five seconds after the opening face-off against Toronto, matching the NHL record for the fastest goal to start a game."
    },
    {
      year: "2020",
      title: "Indian Jeweler Sets Guinness Record With 12,638-Diamond Ring",
      text: "Indian jeweler Harshit Bansal earns a Guinness World Record for setting 12,638 natural diamonds into a single floral gold ring named The Marigold."
    }
  ],
  weddings: [
    {
      year: "1963",
      text: "British sailing adventurers Maurice and Maralyn Bailey marry in England, ten years before surviving 117 days adrift on a Pacific life raft."
    },
    {
      year: "1980",
      text: "Pointer Sisters singer Ruth Pointer marries former Temptations vocalist Dennis Edwards in Las Vegas."
    },
    {
      year: "2012",
      text: "Television journalist Erin Burnett marries financial executive David Rubulotta in New York City."
    },
    {
      year: "2014",
      text: "Singer Elton John marries filmmaker David Furnish at their estate in Windsor, England, nine years to the day after their civil partnership."
    },
    {
      year: "2019",
      text: "Actress and singer Hilary Duff marries musician Matthew Koma in an intimate backyard wedding in Los Angeles."
    }
  ],
  divorces: [
    {
      year: "1923",
      text: "American novelist Henry Miller is granted a divorce from his first wife, Beatrice Sylvas Wickens, after six years of marriage."
    },
    {
      year: "1943",
      text: "Heiress Doris Duke and former United States diplomat James H. R. Cromwell divorce following protracted legal proceedings."
    },
    {
      year: "1972",
      text: "King Hussein of Jordan and Princess Muna al-Hussein divorce in Amman after eleven years of marriage."
    },
    {
      year: "2012",
      text: "Actor Ashton Kutcher files for divorce from actress Demi Moore in Los Angeles Superior Court after six years of marriage."
    },
    {
      year: "2021",
      text: "Britain's High Court issues a landmark divorce financial settlement awarding Princess Haya bint al-Hussein and her children over 500 million pounds."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Giovanni Boccaccio",
        year: "1313 — 1375",
        description: "Italian humanist writer and poet famed for The Decameron.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Andrea_del_Castagno_Giovanni_Boccaccio_c_1450.jpg/500px-Andrea_del_Castagno_Giovanni_Boccaccio_c_1450.jpg",
        article: dec21DeathsArticles.dec21_death_giovanni_boccaccio
      },
      {
        name: "Heinrich Böll",
        year: "1917 — 1985",
        description: "Nobel laureate German novelist of Billiards at Half-Past Nine.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Bundesarchiv_B_145_Bild-F062164-0004%2C_Bonn%2C_Heinrich_B%C3%B6ll.jpg/500px-Bundesarchiv_B_145_Bild-F062164-0004%2C_Bonn%2C_Heinrich_B%C3%B6ll.jpg",
        article: dec21BirthdaysArticles.dec21_bday_heinrich_boll
      },
      {
        name: "F. Scott Fitzgerald",
        year: "1896 — 1940",
        description: "American novelist of The Great Gatsby and Jazz Age chronicles.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/F._Scott_Fitzgerald_%281921_portrait_-_crop%29_Retouched.jpg/500px-F._Scott_Fitzgerald_%281921_portrait_-_crop%29_Retouched.jpg",
        article: dec21DeathsArticles.dec21_death_f_scott_fitzgerald
      },
      {
        name: "Benjamin Disraeli",
        year: "1804 — 1881",
        description: "British Prime Minister and Victorian political novelist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Benjamin_Disraeli%2C_Earl_of_Beaconsfield_%283x4_cropped%29.jpg/500px-Benjamin_Disraeli%2C_Earl_of_Beaconsfield_%283x4_cropped%29.jpg",
        article: dec21BirthdaysArticles.dec21_bday_benjamin_disraeli
      }
    ],
    scientists: [
      {
        name: "Nikolaas Tinbergen",
        year: "1907 — 1988",
        description: "Nobel Prize-winning Dutch ethologist who studied animal behavior.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/1978_Medizin_26._Juni_bis_30._Juni%3B_Diskussionen-_Nikolaas_Tinbergen_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._111242d.jpeg/500px-1978_Medizin_26._Juni_bis_30._Juni%3B_Diskussionen-_Nikolaas_Tinbergen_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._111242d.jpeg",
        article: dec21DeathsArticles.dec21_death_nikolaas_tinbergen
      }
    ],
    revolutionaries: [
      {
        name: "Thomas Sankara",
        year: "1949 — 1987",
        description: "Pan-African leader and revolutionary President of Burkina Faso.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Thomas_Sankara_in_Harlem_%281984%29.png/500px-Thomas_Sankara_in_Harlem_%281984%29.png",
        article: dec21BirthdaysArticles.dec21_bday_thomas_sankara
      }
    ],
    kings: [],
    inventors: [],
    notable: [
      {
        name: "Masaccio",
        year: "1401 — 1428",
        description: "Florentine Early Renaissance master of linear perspective.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/96/Masaccio_Self_Portrait.jpg",
        article: dec21BirthdaysArticles.dec21_bday_masaccio
      },
      {
        name: "John Newton",
        year: "1725 — 1807",
        description: "Abolitionist Anglican cleric who wrote \"Amazing Grace.\"",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/JohnNewtonColour.jpg",
        article: dec21DeathsArticles.dec21_death_john_newton
      },
      {
        name: "Josh Gibson",
        year: "1911 — 1947",
        description: "Hall of Fame Negro Leagues catcher and legendary slugger.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/75/Josh_Gibson_1931.jpg",
        article: dec21BirthdaysArticles.dec21_bday_josh_gibson
      },
      {
        name: "George S. Patton",
        year: "1885 — 1945",
        description: "World War II U.S. Army general who led the Third Army.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/General_George_Patton_by_Robert_F._Cranston%2C_Lee_Elkins%2C_and_Harry_Warnecke%2C_1945%2C_color_carbro_print%2C_from_the_National_Portrait_Gallery_-_NPG-NPG_95_404Patton-000002.jpg/500px-thumbnail.jpg",
        article: dec21DeathsArticles.dec21_death_george_s_patton
      },
      {
        name: "Florence Griffith Joyner",
        year: "1959 — 1998",
        description: "Olympic sprint legend holding 100m and 200m world records.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Florence_Griffith_Joyner2.jpg/500px-Florence_Griffith_Joyner2.jpg",
        article: dec21BirthdaysArticles.dec21_bday_florence_griffith_joyner
      },
      {
        name: "Enzo Bearzot",
        year: "1927 — 2010",
        description: "Italian manager who led Italy to the 1982 World Cup crown.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Enzo_Bearzot_1982.jpg/500px-Enzo_Bearzot_1982.jpg",
        article: dec21DeathsArticles.dec21_death_enzo_bearzot
      }
    ]
  },
  quote: {
    text: "Action may not always bring happiness; but there is no happiness without action.",
    author: "Benjamin Disraeli"
  },
  quotes: [
    {
      text: "Action may not always bring happiness; but there is no happiness without action.",
      author: "Benjamin Disraeli"
    },
    {
      text: "You cannot carry out fundamental change without a certain amount of madness.",
      author: "Thomas Sankara"
    },
    {
      text: "So we beat on, boats against the current, borne back ceaselessly into the past.",
      author: "F. Scott Fitzgerald"
    },
    {
      text: "A good plan violently executed now is better than a perfect plan executed next week.",
      author: "George S. Patton"
    }
  ],
  trending: [
    "Radium Discovery",
    "Apollo 8 Launch",
    "Snow White 1937",
    "Alma-Ata Protocol",
    "Samuel L. Jackson"
  ],
  didYouKnow: {
    year: "1913",
    text: "Liverpool-born journalist Arthur Wynne publishes the world's first modern crossword puzzle—a diamond-shaped grid titled \"Word-Cross\"—in the Sunday Fun section of the New York World."
  },
  funFact: {
    year: "1999",
    text: "Inventors Len C. Kretchman and David Geske receive U.S. Patent No. 6,004,596 for a \"Sealed Crustless Sandwich,\" the crimped peanut-butter-and-jelly pocket later commercialized as Smucker's Uncrustables."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1401 — 1428",
        name: "Masaccio",
        description: "Early Renaissance painter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/96/Masaccio_Self_Portrait.jpg",
        article: dec21BirthdaysArticles.dec21_bday_masaccio
      },
      {
        year: "1804 — 1881",
        name: "Benjamin Disraeli",
        description: "British Prime Minister and author",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Benjamin_Disraeli%2C_Earl_of_Beaconsfield_%283x4_cropped%29.jpg/500px-Benjamin_Disraeli%2C_Earl_of_Beaconsfield_%283x4_cropped%29.jpg",
        article: dec21BirthdaysArticles.dec21_bday_benjamin_disraeli
      },
      {
        year: "1911 — 1947",
        name: "Josh Gibson",
        description: "Negro Leagues baseball slugger",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/75/Josh_Gibson_1931.jpg",
        article: dec21BirthdaysArticles.dec21_bday_josh_gibson
      },
      {
        year: "1917 — 1985",
        name: "Heinrich Böll",
        description: "Nobel laureate German novelist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Bundesarchiv_B_145_Bild-F062164-0004%2C_Bonn%2C_Heinrich_B%C3%B6ll.jpg/500px-Bundesarchiv_B_145_Bild-F062164-0004%2C_Bonn%2C_Heinrich_B%C3%B6ll.jpg",
        article: dec21BirthdaysArticles.dec21_bday_heinrich_boll
      },
      {
        year: "1949 — 1987",
        name: "Thomas Sankara",
        description: "President of Burkina Faso",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Thomas_Sankara_in_Harlem_%281984%29.png/500px-Thomas_Sankara_in_Harlem_%281984%29.png",
        article: dec21BirthdaysArticles.dec21_bday_thomas_sankara
      },
      {
        year: "1959 — 1998",
        name: "Florence Griffith Joyner",
        description: "Olympic sprint world record holder",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Florence_Griffith_Joyner2.jpg/500px-Florence_Griffith_Joyner2.jpg",
        article: dec21BirthdaysArticles.dec21_bday_florence_griffith_joyner
      }
    ],
    historicalFact: {
      text: "Jupiter and Saturn pass within 0.1 degrees of each other in the night sky, forming the closest Great Conjunction observable from Earth since 1623.",
      year: "2020"
    },
    todaysStars: [
      {
        year: "1937",
        name: "Jane Fonda",
        description: "Academy Award-winning actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Jane_Fonda_gaslit-65.jpg/500px-Jane_Fonda_gaslit-65.jpg",
        article: dec21CelebritiesArticles.dec21_celeb_jane_fonda
      },
      {
        year: "1948",
        name: "Samuel L. Jackson",
        description: "American film actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/SamuelLJackson.jpg/500px-SamuelLJackson.jpg",
        article: dec21CelebritiesArticles.dec21_celeb_samuel_l_jackson
      },
      {
        year: "1954",
        name: "Chris Evert",
        description: "Grand Slam tennis champion",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Chris_Evert.jpg/500px-Chris_Evert.jpg",
        article: dec21CelebritiesArticles.dec21_celeb_chris_evert
      },
      {
        year: "1966",
        name: "Kiefer Sutherland",
        description: "Emmy-winning television actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Kiefer_Sutherland-3585_%28cropped%29.jpg/500px-Kiefer_Sutherland-3585_%28cropped%29.jpg",
        article: dec21CelebritiesArticles.dec21_celeb_kiefer_sutherland
      },
      {
        year: "1977",
        name: "Emmanuel Macron",
        description: "President of France",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Emmanuel_Macron_2025_%28cropped%29.jpg/500px-Emmanuel_Macron_2025_%28cropped%29.jpg",
        article: dec21CelebritiesArticles.dec21_celeb_emmanuel_macron
      },
      {
        year: "1983",
        name: "Steven Yeun",
        description: "Emmy-winning screen actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Steven_Yeun_at_the_2025_Sundance_Film_Festival_%28cropped%29.jpg/500px-Steven_Yeun_at_the_2025_Sundance_Film_Festival_%28cropped%29.jpg",
        article: dec21CelebritiesArticles.dec21_celeb_steven_yeun
      }
    ],
    inventionArchive: [
      {
        year: "1891",
        text: "Students under Dr. James Naismith play the first indoor game of basketball using a soccer ball and two peach baskets in Springfield, Massachusetts."
      },
      {
        year: "1913",
        text: "Journalist Arthur Wynne publishes the first modern crossword puzzle, dubbed \"Word-Cross,\" in the Sunday edition of the New York World."
      },
      {
        year: "1943",
        text: "Inventor Frederick McKinley Jones receives U.S. Patent No. 2,337,164 for an automated engine start-and-stop system supporting transport refrigeration."
      },
      {
        year: "1968",
        text: "NASA launches Apollo 8 atop a Saturn V rocket, sending humanity's first crewed spacecraft beyond Earth's orbit to circle the Moon."
      },
      {
        year: "1999",
        text: "Inventors Len C. Kretchman and David Geske receive a U.S. patent for a sealed crustless peanut butter and jelly sandwich later sold as Uncrustables."
      },
      {
        year: "2015",
        text: "SpaceX lands an orbital-class Falcon 9 first-stage booster vertically at Cape Canaveral, achieving aerospace history's first upright booster recovery on land."
      }
    ],
    historicalRecords: [
      {
        year: "1972",
        text: "Boston Bruins defenseman Bobby Orr reaches 541 career NHL points against Detroit, setting a new league career scoring record for defensemen."
      },
      {
        year: "1975",
        text: "The Buffalo Sabres score an NHL-record eight goals in the third period during a 14-2 victory over the Washington Capitals."
      },
      {
        year: "1985",
        text: "Edmonton and Chicago combine for twenty-one goals in a 12-9 Oilers victory, tying the NHL record for combined goals by two teams in one game."
      },
      {
        year: "1991",
        text: "Buffalo Sabres forward Alexander Mogilny scores five seconds into a game against Toronto, equaling the NHL mark for fastest opening goal."
      },
      {
        year: "2020",
        text: "Indian jeweler Harshit Bansal earns a Guinness World Record for setting 12,638 natural diamonds into a single floral ring."
      }
    ]
  }
};
