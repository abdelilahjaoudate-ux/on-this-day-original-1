import { DayData } from "../../types";
import { dec23EventsArticles } from "./dec23/eventsArticles";
import { dec23FirstTimeArticles } from "./dec23/firstTimeArticles";
import { dec23WarArticles } from "./dec23/warArticles";
import { dec23FilmArticles } from "./dec23/filmArticles";
import { dec23CrimesArticles } from "./dec23/crimesArticles";
import { dec23MusicArticles } from "./dec23/musicArticles";
import { dec23SportArticles } from "./dec23/sportArticles";
import { dec23BirthdaysArticles } from "./dec23/birthdaysArticles";
import { dec23CelebritiesArticles } from "./dec23/celebritiesArticles";
import { dec23DeathsArticles } from "./dec23/deathsArticles";

export const December23Data: DayData = {
  date: "December 23",
  headline: "Van Gogh in Arles, Washington Resigns, and First Kidney Transplant",
  events: [
    {
      id: "dec23_1",
      year: "1888",
      title: "Vincent van Gogh Severs Left Ear During Arles Mental Health Crisis",
      imageLabel: "Van Gogh Self-Portrait with Bandaged Ear",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Vincent_Willem_van_Gogh_106.jpg",
      featuredImage: {
        title: "Van Gogh Self-Portrait with Bandaged Ear",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Vincent_Willem_van_Gogh_106.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Self-Portrait_with_Bandaged_Ear",
        credit: "Wikimedia Commons"
      },
      text: "In Arles, Dutch painter Vincent van Gogh severs part of his left ear during a mental health crisis and wraps it before he seeks urgent care at a local French hospital.\n[FEATURED_IMAGE]\nTitle: Van Gogh Self-Portrait with Bandaged Ear\nImage URL: https://upload.wikimedia.org/wikipedia/commons/a/a4/Vincent_Willem_van_Gogh_106.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Self-Portrait_with_Bandaged_Ear\n[/FEATURED_IMAGE]",
      article: dec23EventsArticles.dec23_1_van_gogh_ear_arles_1888
    },
    {
      id: "dec23_2",
      year: "1783",
      title: "General George Washington Resigns Military Commission Before Congress in Annapolis",
      text: "General George Washington resigns his military commission before Congress in Annapolis and sets a lasting precedent for civilian rule over America's armed forces forever.",
      article: dec23EventsArticles.dec23_2_washington_resigns_commission_1783
    },
    {
      id: "dec23_3",
      year: "1956",
      title: "British and French Troops Complete Suez Withdrawal From Port Said",
      text: "Forces from Britain and France finish their military withdrawal from Port Said in Egypt and end the Suez intervention as President Gamal Abdel Nasser celebrates triumph.",
      article: dec23EventsArticles.dec23_3_suez_withdrawal_port_said_1956
    },
    {
      id: "dec23_4",
      year: "1972",
      title: "Rescuers Save Final Survivors of Flight 571 From Freezing Andes Peaks",
      text: "Rescue teams lift the last survivors of Uruguayan Air Force Flight 571 from icy Andes peaks after seventy-two harrowing days in snow following their mountain crash.",
      article: dec23EventsArticles.dec23_4_flight_571_andes_rescue_1972
    },
    {
      id: "dec23_5",
      year: "2007",
      title: "Nepal Political Parties Sign Peace Pact Ending Centuries of Monarchy",
      text: "Nepal's major political parties sign a historic twenty-three-point peace pact in Kathmandu to abolish the monarchy and move their nation toward a federal republic.",
      article: dec23EventsArticles.dec23_5_nepal_twenty_three_point_pact_2007
    },
    {
      id: "dec23_6",
      year: "2013",
      title: "Federal Judge Orders Ohio Recognition of Out-of-State Same-Sex Marriages",
      text: "Federal Judge Timothy Black orders Ohio officials to recognize out-of-state same-sex marriages on death certificates and sets up a case bound for the Supreme Court.",
      article: dec23EventsArticles.dec23_6_judge_black_ohio_marriage_ruling_2013
    }
  ],
  firstTimeEver: [
    {
      id: "dec23_fte_1",
      year: "1905",
      title: "Vladimir Lenin and Joseph Stalin Meet First Time at Tampere Conference",
      text: "Bolshevik leader Vladimir Lenin and Joseph Stalin meet face to face for the first time at the Tampere Conference in Finland during secret revolutionary party talks.",
      article: dec23FirstTimeArticles.dec23_fte_1_lenin_stalin_tampere_1905
    },
    {
      id: "dec23_fte_2",
      year: "1954",
      title: "Boston Surgeons Perform First Successful Human Kidney Transplant Between Twins",
      text: "Surgeon Joseph Murray performs the world's first successful human kidney transplant between identical twins Ronald and Richard Herrick at a Boston hospital in triumph.",
      article: dec23FirstTimeArticles.dec23_fte_2_first_kidney_transplant_1954
    },
    {
      id: "dec23_fte_3",
      year: "1966",
      title: "North Vietnamese Coastal Guns Hit Destroyer USS O'Brien Off Shore",
      text: "Coastal gunners in North Vietnam hit the destroyer USS O'Brien and make it the first American warship struck by enemy shore fire during the Vietnam War.",
      article: dec23FirstTimeArticles.dec23_fte_3_uss_obrien_shore_fire_1966
    },
    {
      id: "dec23_fte_4",
      year: "1990",
      title: "Slovenian Voters Back Independence in First Sovereignty Referendum From Yugoslavia",
      text: "Voters across Slovenia overwhelmingly approve independence in their first national sovereignty referendum, charting a clear democratic exit from federal Yugoslavia.",
      article: dec23FirstTimeArticles.dec23_fte_4_slovenia_independence_referendum_1990
    },
    {
      id: "dec23_fte_5",
      year: "2001",
      title: "Secular Communities Celebrate Inaugural HumanLight Winter Holiday in New Jersey",
      text: "Secular humanist groups in New Jersey celebrate the first annual HumanLight winter festival promoting reason, compassion, hope, and shared human solidarity.",
      article: dec23FirstTimeArticles.dec23_fte_5_humanlight_first_celebration_2001
    },
    {
      id: "dec23_fte_6",
      year: "2015",
      title: "Hackers Trigger First Confirmed Cyberattack Power Grid Blackout in Ukraine",
      text: "Coordinated remote hackers breach three regional Ukrainian utilities, triggering the world's first publicly confirmed cyberattack-caused electrical grid blackout.",
      article: dec23FirstTimeArticles.dec23_fte_6_ukraine_power_grid_cyberattack_2015
    }
  ],
  war: [
    {
      id: "dec23_war_1",
      year: "962",
      title: "Byzantine Forces Under Nikephoros Phokas Storm Hamdanid Capital of Aleppo",
      text: "Byzantine troops commanded by Nikephoros II Phokas breach the fortified walls of Aleppo, delivering a crushing blow to the Hamdanid Emirate along Syria's frontier.",
      article: dec23WarArticles.dec23_war_1_nikephoros_phokas_aleppo_962
    },
    {
      id: "dec23_war_2",
      year: "1814",
      title: "Andrew Jackson Launches Night Assault Near New Orleans Stopping British",
      text: "American forces led by General Andrew Jackson clash violently with invading British troops in a foggy night battle seven miles below New Orleans before Christmas.",
      article: dec23WarArticles.dec23_war_2_new_orleans_night_skirmish_1814
    },
    {
      id: "dec23_war_3",
      year: "1941",
      title: "Outnumbered Wake Island Garrison Surrenders to Imperial Japanese Invasion Forces",
      text: "Following sixteen days of fierce coastal defense, outnumbered United States Marines and civilian contractors surrender tiny Wake Island to Imperial Japanese forces.",
      article: dec23WarArticles.dec23_war_3_wake_island_surrender_1941
    },
    {
      id: "dec23_war_4",
      year: "1968",
      title: "North Korea Releases Eighty-Two Surviving USS Pueblo Sailors at Panmunjom",
      text: "North Korean authorities release Commander Lloyd Bucher and eighty-one surviving crewmen of USS Pueblo across the Bridge of No Return after eleven months in captivity.",
      article: dec23WarArticles.dec23_war_4_uss_pueblo_crew_released_1968
    },
    {
      id: "dec23_war_5",
      year: "2002",
      title: "Iraqi MiG-25 Fighter Shoots Down Armed American Predator Reconnaissance Drone",
      text: "An Iraqi Air Force MiG-25 intercepts and destroys an American MQ-1 Predator drone over the southern no-fly zone in a historic drone-versus-jet engagement.",
      article: dec23WarArticles.dec23_war_5_iraqi_mig25_shoots_down_predator_2002
    },
    {
      id: "dec23_war_6",
      year: "2021",
      title: "Militants Ambush Security Supply Convoy Near Titao in Northern Burkina Faso",
      text: "Armed insurgents ambush a civilian supply convoy escorted by local volunteer fighters near Titao in northern Burkina Faso, killing forty-one people.",
      article: dec23WarArticles.dec23_war_6_titao_convoy_ambush_burkina_faso_2021
    }
  ],
  film: [
    {
      id: "dec23_film_1",
      year: "1962",
      title: "Walt Disney Airs Holiday Time at Disneyland Television Special Nationwide",
      text: "Walt Disney presents 'Holiday Time at Disneyland' on NBC television, bringing millions of American viewers a festive tour of seasonal parades and Main Street lights.",
      article: dec23FilmArticles.dec23_film_1_holiday_time_disneyland_1962
    },
    {
      id: "dec23_film_2",
      year: "1987",
      title: "Robin Williams Stars in Good Morning Vietnam Opening in Select Theaters",
      text: "Barry Levinson's wartime dramedy Good Morning, Vietnam debuts in select theaters starring Robin Williams as irreverent Saigon radio host Adrian Cronauer.",
      article: dec23FilmArticles.dec23_film_2_good_morning_vietnam_1987
    },
    {
      id: "dec23_film_3",
      year: "1993",
      title: "Animated Flintstones Television Film Hollyrock-a-Bye Baby Premieres on ABC",
      text: "Hanna-Barbera broadcasts the prime-time Flintstones television movie Hollyrock-a-Bye Baby on ABC as Pebbles and Bamm-Bamm welcome twin prehistoric babies.",
      article: dec23FilmArticles.dec23_film_3_hollyrock_a_bye_baby_1993
    },
    {
      id: "dec23_film_4",
      year: "2009",
      title: "Jason Reitman Expands Up in the Air Wide Across American Cinemas",
      text: "Paramount Pictures expands Jason Reitman's recession-era drama Up in the Air starring George Clooney wide across North American theaters to acclaim.",
      article: dec23FilmArticles.dec23_film_4_up_in_the_air_2009
    },
    {
      id: "dec23_film_5",
      year: "2011",
      title: "David Fincher Releases The Girl with the Dragon Tattoo Adaptation",
      text: "Columbia Pictures opens David Fincher's stark adaptation of The Girl with the Dragon Tattoo starring Daniel Craig and Rooney Mara across American cinemas.",
      article: dec23FilmArticles.dec23_film_5_girl_with_dragon_tattoo_2011
    }
  ],
  crimes: [
    {
      id: "dec23_crime_1",
      year: "1948",
      title: "Allied Authorities Execute Hideki Tojo and Six Wartime Leaders in Tokyo",
      text: "Allied executioners hang former Japanese Prime Minister Hideki Tojo and six convicted wartime leaders shortly after midnight inside Tokyo's Sugamo Prison.",
      article: dec23CrimesArticles.dec23_crime_1_hideki_tojo_executed_1948
    },
    {
      id: "dec23_crime_2",
      year: "1994",
      title: "Boston Mob Boss Whitey Bulger Flees Following Corrupt FBI Tip-Off",
      text: "South Boston crime boss James 'Whitey' Bulger vanishes ahead of a sealed federal indictment after corrupt retired FBI agent John Connolly tips him off.",
      article: dec23CrimesArticles.dec23_crime_2_whitey_bulger_flees_1994
    },
    {
      id: "dec23_crime_3",
      year: "1996",
      title: "French Producer Sophie Toscan du Plantier Murdered Outside West Cork Cottage",
      text: "French television producer Sophie Toscan du Plantier is beaten to death outside her holiday cottage near Schull in West Cork, sparking Ireland's longest unsolved case.",
      article: dec23CrimesArticles.dec23_crime_3_sophie_toscan_du_plantier_1996
    },
    {
      id: "dec23_crime_4",
      year: "2000",
      title: "Beverly Hills Police Receive Anonymous Cadaver Letter Linking Robert Durst",
      text: "An anonymous handwritten note misspelled 'BEVERLEY HILLS' arrives at police headquarters reporting a 'cadaver' at Susan Berman's home, later sealing Robert Durst's conviction.",
      article: dec23CrimesArticles.dec23_crime_4_robert_durst_cadaver_letter_2000
    },
    {
      id: "dec23_crime_5",
      year: "2024",
      title: "Defendant Luigi Mangione Enters Not-Guilty Plea in New York Murder Case",
      text: "Luigi Mangione pleads not guilty in Manhattan Supreme Court to eleven state counts including murder as an act of terrorism in the shooting of Brian Thompson.",
      article: dec23CrimesArticles.dec23_crime_5_luigi_mangione_plea_2024
    }
  ],
  music: [
    {
      id: "dec23_music_1",
      year: "1957",
      title: "Bobby Helms Debuts Holiday Classic Jingle Bell Rock on Billboard Chart",
      text: "Bobby Helms sends 'Jingle Bell Rock' onto Billboard's pop singles chart for the first time, launching a rockabilly holiday standard played every December since.",
      article: dec23MusicArticles.dec23_music_1_bobby_helms_jingle_bell_rock_1957
    },
    {
      id: "dec23_music_2",
      year: "1967",
      title: "The Beatles Return Sgt Pepper to Top of British Albums Chart",
      text: "The Beatles reclaim number one on the UK Albums Chart with Sgt. Pepper's Lonely Hearts Club Band for a two-week holiday return toward twenty-seven total weeks on top.",
      article: dec23MusicArticles.dec23_music_2_beatles_sgt_pepper_uk_1967
    },
    {
      id: "dec23_music_3",
      year: "1989",
      title: "Phil Collins Reaches Number One With Social Ballad Another Day in Paradise",
      text: "Phil Collins tops the Billboard Hot 100 with 'Another Day in Paradise,' earning his seventh and final solo U.S. chart-topper and the 1991 Record of the Year Grammy.",
      article: dec23MusicArticles.dec23_music_3_phil_collins_another_day_paradise_1989
    },
    {
      id: "dec23_music_4",
      year: "2006",
      title: "Beyonce Climbs to Number One With Breakup Anthem Irreplaceable",
      text: "Beyoncé rises to number one on the Billboard Hot 100 with 'Irreplaceable,' kicking off a ten-week winter reign that crowns 2007's year-end singles tally.",
      article: dec23MusicArticles.dec23_music_4_beyonce_irreplaceable_2006
    },
    {
      id: "dec23_music_5",
      year: "2017",
      title: "Post Malone and Twenty-One Savage Hold Top Spot With Hit Rockstar",
      text: "Post Malone and 21 Savage hold number one on the Billboard Hot 100 with 'Rockstar' through holiday week, extending an eight-week streaming-era chart reign.",
      article: dec23MusicArticles.dec23_music_5_post_malone_rockstar_2017
    }
  ],
  sport: [
    {
      id: "dec23_sport_1",
      year: "1951",
      title: "Los Angeles Rams Defeat Cleveland Browns Claiming First NFL Championship",
      text: "Norm Van Brocklin throws a 73-yard touchdown pass to Tom Fears as the Los Angeles Rams defeat the Cleveland Browns 24-17 in the first coast-to-coast televised NFL title game.",
      article: dec23SportArticles.dec23_sport_1_rams_beat_browns_nfl_title_1951
    },
    {
      id: "dec23_sport_2",
      year: "1978",
      title: "Bryan Trottier Scores Record Six Points in One Period Against Rangers",
      text: "New York Islanders center Bryan Trottier scores four goals and two assists in a single second period against the Rangers, finishing with eight points in a 9-4 win.",
      article: dec23SportArticles.dec23_sport_2_bryan_trottier_six_point_period_1978
    },
    {
      id: "dec23_sport_3",
      year: "1982",
      title: "Tiny Chaminade Upsets Top-Ranked Virginia in Historic Honolulu Basketball Shock",
      text: "Small NAIA program Chaminade University shocks undefeated number-one Virginia and Ralph Sampson 77-72 in Honolulu in college basketball's most astonishing upset.",
      article: dec23SportArticles.dec23_sport_3_chaminade_upsets_virginia_1982
    },
    {
      id: "dec23_sport_4",
      year: "2012",
      title: "Drew Brees Throws Four Hundred Forty-Six Yards Extending Historic Passing Streak",
      text: "Saints quarterback Drew Brees throws for 446 yards in a 34-31 overtime win at Dallas, becoming the first NFL player with three straight 4,500-yard passing seasons.",
      article: dec23SportArticles.dec23_sport_4_drew_brees_4500_yards_2012
    },
    {
      id: "dec23_sport_5",
      year: "2022",
      title: "Alex Ovechkin Passes Gordie Howe Reaching Second Place in NHL Goals",
      text: "Washington Capitals captain Alex Ovechkin scores twice against Winnipeg for career goals 801 and 802, moving past Gordie Howe into second place on the NHL goal list.",
      article: dec23SportArticles.dec23_sport_5_alex_ovechkin_802_goals_2022
    }
  ],
  birthdays: [
    {
      year: "1732 - 1792",
      name: "Richard Arkwright",
      description: "English industrialist and inventor of the water-powered spinning frame who built Cromford Mill and pioneered the modern factory system.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Sir_Richard_Arkwright_by_Mather_Brown_1790.jpeg/500px-Sir_Richard_Arkwright_by_Mather_Brown_1790.jpeg",
      article: dec23BirthdaysArticles.dec23_bday_richard_arkwright
    },
    {
      year: "1777 - 1825",
      name: "Alexander I of Russia",
      description: "Emperor of Russia from 1801 to 1825 who resisted Napoleon's 1812 invasion, entered Paris in 1814, and shaped the Congress of Vienna.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Alexander_I_of_Russia_by_G.Dawe_%281826%2C_Peterhof%29-crop.jpg/500px-Alexander_I_of_Russia_by_G.Dawe_%281826%2C_Peterhof%29-crop.jpg",
      article: dec23BirthdaysArticles.dec23_bday_alexander_i_russia
    },
    {
      year: "1790 - 1832",
      name: "Jean-François Champollion",
      description: "French linguist and Egyptologist who deciphered Egyptian hieroglyphs in 1822 using the Rosetta Stone and founded modern Egyptology.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Jean-Fran%C3%A7ois_Champollion%2C_by_L%C3%A9on_Cogniet.jpg/500px-Jean-Fran%C3%A7ois_Champollion%2C_by_L%C3%A9on_Cogniet.jpg",
      article: dec23BirthdaysArticles.dec23_bday_jean_francois_champollion
    },
    {
      year: "1805 - 1844",
      name: "Joseph Smith",
      description: "American religious founder who published the Book of Mormon in 1830 and launched the Latter Day Saint movement across the nineteenth-century frontier.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Joseph_Smith%2C_Jr._portrait_owned_by_Joseph_Smith_III.jpg/500px-Joseph_Smith%2C_Jr._portrait_owned_by_Joseph_Smith_III.jpg",
      article: dec23BirthdaysArticles.dec23_bday_joseph_smith
    },
    {
      year: "1867 - 1919",
      name: "Madam C. J. Walker",
      description: "Trailblazing entrepreneur and philanthropist who built a nationwide hair-care empire and became one of America's earliest self-made female millionaires.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Madam_C._J._Walker_by_Addison_N._Scurlock.jpg/500px-Madam_C._J._Walker_by_Addison_N._Scurlock.jpg",
      article: dec23BirthdaysArticles.dec23_bday_madam_cj_walker
    },
    {
      year: "1929 - 1988",
      name: "Chet Baker",
      description: "American jazz trumpeter and vocalist whose hushed, lyrical style defined 1950s West Coast cool jazz alongside Gerry Mulligan.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Chet_Baker_%281955_portrait%29.jpg/500px-Chet_Baker_%281955_portrait%29.jpg",
      article: dec23BirthdaysArticles.dec23_bday_chet_baker
    }
  ],
  celebrities: [
    {
      year: "1933",
      name: "Akihito",
      description: "Emperor Emeritus of Japan who reigned during the Heisei era from 1989 to 2019 before abdicating peacefully in favor of Naruhito.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Emperor_Akihito_%282016%29.jpg/500px-Emperor_Akihito_%282016%29.jpg",
      article: dec23CelebritiesArticles.dec23_celeb_akihito
    },
    {
      year: "1943",
      name: "Harry Shearer",
      description: "American satirist, radio host, and actor who co-created This Is Spinal Tap and voices Mr. Burns, Ned Flanders, and Skinner on The Simpsons.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Harry_Shearer_at_RT4.jpg/500px-Harry_Shearer_at_RT4.jpg",
      article: dec23CelebritiesArticles.dec23_celeb_harry_shearer
    },
    {
      year: "1946",
      name: "Susan Lucci",
      description: "Emmy-winning American actress famous for portraying Erica Kane across forty-one years of ABC's daytime drama All My Children.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/SusanLucci-byPhilipRomano.jpg/500px-SusanLucci-byPhilipRomano.jpg",
      article: dec23CelebritiesArticles.dec23_celeb_susan_lucci
    },
    {
      year: "1950",
      name: "Vicente del Bosque",
      description: "Spanish football manager who won two Champions Leagues with Real Madrid before leading Spain to the 2010 World Cup and Euro 2012.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Vicente_del_Bosque_Euro_2012_final.jpg/500px-Vicente_del_Bosque_Euro_2012_final.jpg",
      article: dec23CelebritiesArticles.dec23_celeb_vicente_del_bosque
    },
    {
      year: "1964",
      name: "Eddie Vedder",
      description: "Rock vocalist, guitarist, and Pearl Jam frontman inducted into the Rock and Roll Hall of Fame in 2017 after defining 1990s grunge.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Eddie_Vedder_2018_-2.jpg/500px-Eddie_Vedder_2018_-2.jpg",
      article: dec23CelebritiesArticles.dec23_celeb_eddie_vedder
    },
    {
      year: "2002",
      name: "Finn Wolfhard",
      description: "Canadian actor, musician, and filmmaker celebrated for Stranger Things, It, Ghostbusters: Afterlife, and directing Hell of a Summer.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Stranger_Things_cast_2025_%282%29_%28cropped%29.png/500px-Stranger_Things_cast_2025_%282%29_%28cropped%29.png",
      article: dec23CelebritiesArticles.dec23_celeb_finn_wolfhard
    }
  ],
  deaths: [
    {
      year: "1531 - 1575",
      name: "Akiyama Nobutomo",
      description: "Sengoku-period Takeda samurai commander executed by Oda Nobunaga beside the Nagara River following the six-month siege of Iwamura Castle.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/89/Akiyama_nobutomo.jpg",
      article: dec23DeathsArticles.dec23_death_akiyama_nobutomo
    },
    {
      year: "1899 - 1953",
      name: "Lavrentiy Beria",
      description: "Stalin's longtime NKVD secret police chief and Soviet atomic project manager executed in Moscow after a secret post-Stalin trial.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Lavrentiy_Beria_portrait_2.jpg/500px-Lavrentiy_Beria_portrait_2.jpg",
      article: dec23DeathsArticles.dec23_death_lavrentiy_beria
    },
    {
      year: "1921 - 2004",
      name: "P. V. Narasimha Rao",
      description: "Ninth Prime Minister of India who partnered with Manmohan Singh to dismantle the License Raj and launch India's 1991 economic reforms.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Visit_of_Narasimha_Rao%2C_Indian_Minister_for_Foreign_Affairs%2C_to_the_CEC_%28cropped%29.jpg/500px-Visit_of_Narasimha_Rao%2C_Indian_Minister_for_Foreign_Affairs%2C_to_the_CEC_%28cropped%29.jpg",
      article: dec23DeathsArticles.dec23_death_pv_narasimha_rao
    },
    {
      year: "1925 - 2007",
      name: "Oscar Peterson",
      description: "Virtuoso Canadian jazz pianist who won eight Grammy Awards, recorded over two hundred albums, and composed 'Hymn to Freedom.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Oscar_Peterson.jpg/500px-Oscar_Peterson.jpg",
      article: dec23DeathsArticles.dec23_death_oscar_peterson
    },
    {
      year: "1919 - 2013",
      name: "Mikhail Kalashnikov",
      description: "Russian small-arms designer and former tank driver who created the rugged AK-47 assault rifle adopted by the Red Army in 1949.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Kalashnikov_Mikhail_%281%29.jpg/500px-Kalashnikov_Mikhail_%281%29.jpg",
      article: dec23DeathsArticles.dec23_death_mikhail_kalashnikov
    },
    {
      year: "1934 - 2021",
      name: "Joan Didion",
      description: "Acclaimed American essayist and novelist celebrated for Slouching Towards Bethlehem, The White Album, and The Year of Magical Thinking.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Didion1970_%28cropped%29.jpg/500px-Didion1970_%28cropped%29.jpg",
      article: dec23DeathsArticles.dec23_death_joan_didion
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1531 - 1575",
      name: "Akiyama Nobutomo",
      description: "Sengoku-period Takeda samurai commander executed by Oda Nobunaga beside the Nagara River following the six-month siege of Iwamura Castle.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/89/Akiyama_nobutomo.jpg",
      article: dec23DeathsArticles.dec23_death_akiyama_nobutomo
    },
    {
      year: "1899 - 1953",
      name: "Lavrentiy Beria",
      description: "Stalin's longtime NKVD secret police chief and Soviet atomic project manager executed in Moscow after a secret post-Stalin trial.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Lavrentiy_Beria_portrait_2.jpg/500px-Lavrentiy_Beria_portrait_2.jpg",
      article: dec23DeathsArticles.dec23_death_lavrentiy_beria
    },
    {
      year: "1921 - 2004",
      name: "P. V. Narasimha Rao",
      description: "Ninth Prime Minister of India who partnered with Manmohan Singh to dismantle the License Raj and launch India's 1991 economic reforms.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Visit_of_Narasimha_Rao%2C_Indian_Minister_for_Foreign_Affairs%2C_to_the_CEC_%28cropped%29.jpg/500px-Visit_of_Narasimha_Rao%2C_Indian_Minister_for_Foreign_Affairs%2C_to_the_CEC_%28cropped%29.jpg",
      article: dec23DeathsArticles.dec23_death_pv_narasimha_rao
    },
    {
      year: "1925 - 2007",
      name: "Oscar Peterson",
      description: "Virtuoso Canadian jazz pianist who won eight Grammy Awards, recorded over two hundred albums, and composed 'Hymn to Freedom.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Oscar_Peterson.jpg/500px-Oscar_Peterson.jpg",
      article: dec23DeathsArticles.dec23_death_oscar_peterson
    },
    {
      year: "1919 - 2013",
      name: "Mikhail Kalashnikov",
      description: "Russian small-arms designer and former tank driver who created the rugged AK-47 assault rifle adopted by the Red Army in 1949.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Kalashnikov_Mikhail_%281%29.jpg/500px-Kalashnikov_Mikhail_%281%29.jpg",
      article: dec23DeathsArticles.dec23_death_mikhail_kalashnikov
    },
    {
      year: "1934 - 2021",
      name: "Joan Didion",
      description: "Acclaimed American essayist and novelist celebrated for Slouching Towards Bethlehem, The White Album, and The Year of Magical Thinking.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Didion1970_%28cropped%29.jpg/500px-Didion1970_%28cropped%29.jpg",
      article: dec23DeathsArticles.dec23_death_joan_didion
    }
  ],
  recordsBroken: [
    {
      year: "1970",
      title: "World Trade Center North Tower Topped Out",
      text: "Ironworkers top out the North Tower of New York's World Trade Center at 417 meters, briefly making it the tallest building on Earth."
    },
    {
      year: "1986",
      title: "Voyager Completes Nonstop Unrefueled Global Flight",
      text: "Pilots Dick Rutan and Jeana Yeager land experimental aircraft Voyager in California, completing the first nonstop, unrefueled flight around the world."
    },
    {
      year: "2008",
      title: "Boston Celtics Extend Record Streak to Nineteen Wins",
      text: "The Boston Celtics beat Philadelphia 110-91 for their nineteenth consecutive victory, lifting their NBA record start to 27-2."
    },
    {
      year: "2014",
      title: "Dow Jones Industrial Average Closes Above 18,000",
      text: "Wall Street's Dow Jones Industrial Average closes above 18,000 for the first time in history, finishing the session at 18,024."
    },
    {
      year: "2023",
      title: "Al Wakrah Builds Six-Meter Natural Flower Bouquet",
      text: "Qatar's Al Wakrah Municipality sets a Guinness World Record assembling a six-meter-tall natural flower bouquet made from 5,564 fresh seedlings."
    }
  ],
  weddings: [
    {
      year: "1832",
      text: "Duke Ernest I of Saxe-Coburg and Gotha marries his niece Princess Marie of Württemberg at Schloss Ehrenburg in Coburg."
    },
    {
      year: "1979",
      text: "Blues guitar legend Stevie Ray Vaughan marries Lenora Darlene Bailey onstage during a break at the Rome Inn in Austin, Texas."
    },
    {
      year: "2004",
      text: "Television host Julie Chen marries CBS executive Les Moonves during a private ceremony in Acapulco, Mexico."
    },
    {
      year: "2005",
      text: "Actress Laura Dern marries singer-songwriter Ben Harper in Los Angeles after five years together."
    },
    {
      year: "2018",
      text: "Singer Miley Cyrus marries Australian actor Liam Hemsworth in an intimate ceremony near Nashville, Tennessee."
    }
  ],
  divorces: [
    {
      year: "1796",
      text: "Portrait painter John Opie is granted a divorce from Mary Bunn by an Act of the British Parliament."
    },
    {
      year: "2009",
      text: "Burmese actress and philanthropist Khine Hnin Wai finalizes her divorce from Chan Nyein Kyaw."
    },
    {
      year: "2010",
      text: "Actor Ryan Reynolds files for divorce from actress Scarlett Johansson in Los Angeles after two years of marriage."
    },
    {
      year: "2011",
      text: "Actor and director Mel Gibson formally finalizes his divorce settlement ending his long marriage to Robyn Moore Gibson."
    },
    {
      year: "2020",
      text: "Actress Zoë Kravitz files for divorce from actor Karl Glusman in Los Angeles eighteen months after their Paris wedding."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Joan Didion",
        year: "1934 - 2021",
        description: "American essayist and novelist celebrated for Slouching Towards Bethlehem and The Year of Magical Thinking.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Didion1970_%28cropped%29.jpg/500px-Didion1970_%28cropped%29.jpg",
        article: dec23DeathsArticles.dec23_death_joan_didion
      }
    ],
    scientists: [
      {
        name: "Jean-François Champollion",
        year: "1790 - 1832",
        description: "French linguist who cracked Egyptian hieroglyphs in 1822 using the Rosetta Stone.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Jean-Fran%C3%A7ois_Champollion%2C_by_L%C3%A9on_Cogniet.jpg/500px-Jean-Fran%C3%A7ois_Champollion%2C_by_L%C3%A9on_Cogniet.jpg",
        article: dec23BirthdaysArticles.dec23_bday_jean_francois_champollion
      }
    ],
    revolutionaries: [],
    kings: [
      {
        name: "Alexander I of Russia",
        year: "1777 - 1825",
        description: "Russian emperor who defeated Napoleon's 1812 invasion and shaped postwar Europe at Vienna.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Alexander_I_of_Russia_by_G.Dawe_%281826%2C_Peterhof%29-crop.jpg/500px-Alexander_I_of_Russia_by_G.Dawe_%281826%2C_Peterhof%29-crop.jpg",
        article: dec23BirthdaysArticles.dec23_bday_alexander_i_russia
      }
    ],
    inventors: [
      {
        name: "Richard Arkwright",
        year: "1732 - 1792",
        description: "English water-frame inventor and pioneer of the modern factory system.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Sir_Richard_Arkwright_by_Mather_Brown_1790.jpeg/500px-Sir_Richard_Arkwright_by_Mather_Brown_1790.jpeg",
        article: dec23BirthdaysArticles.dec23_bday_richard_arkwright
      },
      {
        name: "Mikhail Kalashnikov",
        year: "1919 - 2013",
        description: "Soviet firearms engineer who designed the widely manufactured AK-47 rifle.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Kalashnikov_Mikhail_%281%29.jpg/500px-Kalashnikov_Mikhail_%281%29.jpg",
        article: dec23DeathsArticles.dec23_death_mikhail_kalashnikov
      }
    ],
    notable: [
      {
        name: "Joseph Smith",
        year: "1805 - 1844",
        description: "Founder of the Latter Day Saint movement and publisher of the Book of Mormon.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Joseph_Smith%2C_Jr._portrait_owned_by_Joseph_Smith_III.jpg/500px-Joseph_Smith%2C_Jr._portrait_owned_by_Joseph_Smith_III.jpg",
        article: dec23BirthdaysArticles.dec23_bday_joseph_smith
      },
      {
        name: "Madam C. J. Walker",
        year: "1867 - 1919",
        description: "Self-made American hair-care millionaire, activist, and philanthropist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Madam_C._J._Walker_by_Addison_N._Scurlock.jpg/500px-Madam_C._J._Walker_by_Addison_N._Scurlock.jpg",
        article: dec23BirthdaysArticles.dec23_bday_madam_cj_walker
      },
      {
        name: "Chet Baker",
        year: "1929 - 1988",
        description: "Cool jazz trumpeter and vocalist famed for 'My Funny Valentine.'",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Chet_Baker_%281955_portrait%29.jpg/500px-Chet_Baker_%281955_portrait%29.jpg",
        article: dec23BirthdaysArticles.dec23_bday_chet_baker
      },
      {
        name: "Akiyama Nobutomo",
        year: "1531 - 1575",
        description: "Takeda clan samurai general who defended Iwamura Castle.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/89/Akiyama_nobutomo.jpg",
        article: dec23DeathsArticles.dec23_death_akiyama_nobutomo
      },
      {
        name: "Lavrentiy Beria",
        year: "1899 - 1953",
        description: "Soviet NKVD chief and nuclear project manager executed in Moscow.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Lavrentiy_Beria_portrait_2.jpg/500px-Lavrentiy_Beria_portrait_2.jpg",
        article: dec23DeathsArticles.dec23_death_lavrentiy_beria
      },
      {
        name: "P. V. Narasimha Rao",
        year: "1921 - 2004",
        description: "Indian Prime Minister who launched the 1991 economic liberalization reforms.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Visit_of_Narasimha_Rao%2C_Indian_Minister_for_Foreign_Affairs%2C_to_the_CEC_%28cropped%29.jpg/500px-Visit_of_Narasimha_Rao%2C_Indian_Minister_for_Foreign_Affairs%2C_to_the_CEC_%28cropped%29.jpg",
        article: dec23DeathsArticles.dec23_death_pv_narasimha_rao
      },
      {
        name: "Oscar Peterson",
        year: "1925 - 2007",
        description: "Canadian jazz piano master and composer of 'Hymn to Freedom.'",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Oscar_Peterson.jpg/500px-Oscar_Peterson.jpg",
        article: dec23DeathsArticles.dec23_death_oscar_peterson
      }
    ]
  },
  quote: {
    text: "Imagination is more important than knowledge.",
    author: "Albert Einstein"
  },
  quotes: [
    {
      text: "Imagination is more important than knowledge.",
      author: "Albert Einstein"
    },
    {
      text: "Alone we can do so little. Together we can do so much.",
      author: "Helen Keller"
    },
    {
      text: "Everyone thinks of changing the world, but no one thinks of changing himself.",
      author: "Leo Tolstoy"
    },
    {
      text: "This is preeminently the time to speak the truth, the whole truth, frankly and boldly.",
      author: "Franklin D. Roosevelt"
    }
  ],
  trending: [
    "Van Gogh in Arles",
    "George Washington Resigns",
    "First Kidney Transplant",
    "Flight 571 Rescue",
    "Alex Ovechkin 802"
  ],
  didYouKnow: {
    year: "1975",
    text: "Arbitrator Peter Seitz rules in favor of pitchers Andy Messersmith and Dave McNally, striking down baseball's century-old reserve clause and ushering Major League Baseball into modern free agency."
  },
  funFact: {
    year: "1823",
    text: "A New York newspaper prints the beloved poem 'A Visit from St. Nicholas' anonymously; scholar Clement Clarke Moore stays silent for years before finally claiming authorship later."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1732 - 1792",
        name: "Richard Arkwright",
        description: "Water frame and factory pioneer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Sir_Richard_Arkwright_by_Mather_Brown_1790.jpeg/500px-Sir_Richard_Arkwright_by_Mather_Brown_1790.jpeg",
        article: dec23BirthdaysArticles.dec23_bday_richard_arkwright
      },
      {
        year: "1777 - 1825",
        name: "Alexander I of Russia",
        description: "Russian emperor against Napoleon",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Alexander_I_of_Russia_by_G.Dawe_%281826%2C_Peterhof%29-crop.jpg/500px-Alexander_I_of_Russia_by_G.Dawe_%281826%2C_Peterhof%29-crop.jpg",
        article: dec23BirthdaysArticles.dec23_bday_alexander_i_russia
      },
      {
        year: "1790 - 1832",
        name: "Jean-François Champollion",
        description: "Decipherer of Rosetta Stone",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Jean-Fran%C3%A7ois_Champollion%2C_by_L%C3%A9on_Cogniet.jpg/500px-Jean-Fran%C3%A7ois_Champollion%2C_by_L%C3%A9on_Cogniet.jpg",
        article: dec23BirthdaysArticles.dec23_bday_jean_francois_champollion
      },
      {
        year: "1805 - 1844",
        name: "Joseph Smith",
        description: "Latter Day Saint founder",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Joseph_Smith%2C_Jr._portrait_owned_by_Joseph_Smith_III.jpg/500px-Joseph_Smith%2C_Jr._portrait_owned_by_Joseph_Smith_III.jpg",
        article: dec23BirthdaysArticles.dec23_bday_joseph_smith
      },
      {
        year: "1867 - 1919",
        name: "Madam C. J. Walker",
        description: "Beauty empire pioneer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Madam_C._J._Walker_by_Addison_N._Scurlock.jpg/500px-Madam_C._J._Walker_by_Addison_N._Scurlock.jpg",
        article: dec23BirthdaysArticles.dec23_bday_madam_cj_walker
      },
      {
        year: "1929 - 1988",
        name: "Chet Baker",
        description: "Cool jazz trumpeter and singer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Chet_Baker_%281955_portrait%29.jpg/500px-Chet_Baker_%281955_portrait%29.jpg",
        article: dec23BirthdaysArticles.dec23_bday_chet_baker
      }
    ],
    historicalFact: {
      text: "Astronomer Giovanni Cassini discovers Saturn's second-largest moon, Rhea, from the Paris Observatory.",
      year: "1672"
    },
    todaysStars: [
      {
        year: "1933",
        name: "Akihito",
        description: "Emperor Emeritus of Japan",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Emperor_Akihito_%282016%29.jpg/500px-Emperor_Akihito_%282016%29.jpg",
        article: dec23CelebritiesArticles.dec23_celeb_akihito
      },
      {
        year: "1943",
        name: "Harry Shearer",
        description: "Spinal Tap and Simpsons star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Harry_Shearer_at_RT4.jpg/500px-Harry_Shearer_at_RT4.jpg",
        article: dec23CelebritiesArticles.dec23_celeb_harry_shearer
      },
      {
        year: "1946",
        name: "Susan Lucci",
        description: "All My Children star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/SusanLucci-byPhilipRomano.jpg/500px-SusanLucci-byPhilipRomano.jpg",
        article: dec23CelebritiesArticles.dec23_celeb_susan_lucci
      },
      {
        year: "1950",
        name: "Vicente del Bosque",
        description: "World Cup winning manager",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Vicente_del_Bosque_Euro_2012_final.jpg/500px-Vicente_del_Bosque_Euro_2012_final.jpg",
        article: dec23CelebritiesArticles.dec23_celeb_vicente_del_bosque
      },
      {
        year: "1964",
        name: "Eddie Vedder",
        description: "Pearl Jam frontman",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Eddie_Vedder_2018_-2.jpg/500px-Eddie_Vedder_2018_-2.jpg",
        article: dec23CelebritiesArticles.dec23_celeb_eddie_vedder
      },
      {
        year: "2002",
        name: "Finn Wolfhard",
        description: "Stranger Things actor and musician",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Stranger_Things_cast_2025_%282%29_%28cropped%29.png/500px-Stranger_Things_cast_2025_%282%29_%28cropped%29.png",
        article: dec23CelebritiesArticles.dec23_celeb_finn_wolfhard
      }
    ],
    inventionArchive: [
      {
        year: "1913",
        text: "President Woodrow Wilson signs the Federal Reserve Act into law, creating the central banking system of the United States."
      },
      {
        year: "1919",
        text: "Inventor Alice H. Parker receives a landmark U.S. patent for an improved central gas heating furnace circulating warm air through ducts."
      },
      {
        year: "1947",
        text: "Walter Brattain and John Bardeen demonstrate the point-contact transistor at Bell Laboratories, launching the modern solid-state electronics age."
      },
      {
        year: "1958",
        text: "Tokyo Tower opens to the public, engineered by Tachū Naitō as a 333-meter communications and observation structure."
      },
      {
        year: "2019",
        text: "The railway span of the Crimean Bridge opens for passenger trains linking the Taman Peninsula directly across the Kerch Strait."
      },
      {
        year: "2020",
        text: "India conducts a successful flight test of the Army variant of the Medium Range Surface-to-Air Missile from Chandipur."
      }
    ],
    historicalRecords: [
      {
        year: "1970",
        text: "Ironworkers top out the North Tower of New York's World Trade Center at 417 meters, briefly making it the tallest building on Earth."
      },
      {
        year: "1986",
        text: "Voyager lands in California, completing the first nonstop unrefueled flight around the globe."
      },
      {
        year: "2008",
        text: "The Boston Celtics beat Philadelphia 110-91 for their nineteenth straight win, improving to 27-2."
      },
      {
        year: "2014",
        text: "The Dow Jones Industrial Average closes above 18,000 for the first time at 18,024."
      },
      {
        year: "2023",
        text: "Al Wakrah Municipality in Qatar builds a six-meter natural flower bouquet using 5,564 seedlings."
      }
    ]
  }
};
