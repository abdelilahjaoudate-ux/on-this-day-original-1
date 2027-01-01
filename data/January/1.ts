import { DayData } from "../../types";
import { jan1EventsArticles } from "./jan1/eventsArticles";
import { jan1FirstTimeArticles } from "./jan1/firstTimeArticles";
import { jan1WarArticles } from "./jan1/warArticles";
import { jan1FilmArticles } from "./jan1/filmArticles";
import { jan1CrimesArticles } from "./jan1/crimesArticles";
import { jan1MusicArticles } from "./jan1/musicArticles";
import { jan1SportArticles } from "./jan1/sportArticles";
import { jan1BirthdaysArticles } from "./jan1/birthdaysArticles";
import { jan1CelebritiesArticles } from "./jan1/celebritiesArticles";
import { jan1DeathsArticles } from "./jan1/deathsArticles";

export const January1Data: DayData = {
  date: "January 1",
  headline: "Emancipation Proclamation, Republic of China, and Euro Cash Launch",
  events: [
    {
      id: "jan1_1",
      year: "1863",
      title: "Abraham Lincoln Enacts Emancipation Proclamation Freeing Enslaved People Across Rebel Confederate States",
      imageLabel: "Lincoln Enacts the Emancipation Proclamation",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/51/Emancipation_Memorial_Washington%2C_D.C.jpg",
      featuredImage: {
        title: "Lincoln Enacts the Emancipation Proclamation",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/51/Emancipation_Memorial_Washington%2C_D.C.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Emancipation_Proclamation",
        credit: "Wikimedia Commons"
      },
      text: "President Abraham Lincoln puts the Emancipation Proclamation into force and declares freedom for enslaved people across rebelling Confederate states during the Civil War.\n[FEATURED_IMAGE]\nTitle: Lincoln Enacts the Emancipation Proclamation\nURL: https://upload.wikimedia.org/wikipedia/commons/5/51/Emancipation_Memorial_Washington%2C_D.C.jpg\nCaption: The Emancipation Memorial in Washington, D.C., commemorating President Abraham Lincoln's Emancipation Proclamation taking effect on January 1, 1863.\n[/FEATURED_IMAGE]",
      article: jan1EventsArticles.jan1_1_emancipation_proclamation_1863
    },
    {
      id: "jan1_2",
      year: "1912",
      title: "Sun Yat-sen Takes Presidential Oath Establishing Republic of China in Nanjing",
      text: "Sun Yat-sen takes the presidential oath in Nanjing and proclaims the Republic of China to formally end over two millennia of imperial dynastic rule across China.",
      article: jan1EventsArticles.jan1_2_sun_yat_sen_republic_china_1912
    },
    {
      id: "jan1_3",
      year: "1956",
      title: "Sudan Raises Independence Flag in Khartoum Ending Joint British and Egyptian Rule",
      text: "Sudan achieves full political independence from joint Egyptian and British administration and raises its tricolor flag above Khartoum as a sovereign republic in Africa.",
      article: jan1EventsArticles.jan1_3_sudan_independence_khartoum_1956
    },
    {
      id: "jan1_4",
      year: "1993",
      title: "Czechoslovakia Completes Peaceful Velvet Divorce Creating Czech Republic and Slovakia",
      text: "Czechoslovakia executes its peaceful Velvet Divorce and splits the federal republic cleanly into two independent nations, the Czech Republic and Slovakia, at midnight.",
      article: jan1EventsArticles.jan1_4_czechoslovakia_velvet_divorce_1993
    },
    {
      id: "jan1_5",
      year: "2002",
      title: "Euro Banknotes and Coins Enter Daily Circulation Across Twelve European Nations",
      text: "Physical euro banknotes and coins enter everyday circulation across twelve European Union nations to replace historic currencies such as the franc and Deutsche Mark.",
      article: jan1EventsArticles.jan1_5_euro_banknotes_coins_circulation_2002
    },
    {
      id: "jan1_6",
      year: "2024",
      title: "Shallow Magnitude 7.5 Earthquake Strikes Japan Noto Peninsula Devastating Ishikawa Coast",
      text: "A powerful magnitude 7.5 earthquake strikes Japan's Noto Peninsula in Ishikawa Prefecture, triggering tsunami alerts, coastal fires in Wajima, and severe infrastructure damage.",
      article: jan1EventsArticles.jan1_6_noto_peninsula_earthquake_japan_2024
    }
  ],
  firstTimeEver: [
    {
      id: "jan1_fte_1",
      year: "1804",
      title: "Jean-Jacques Dessalines Proclaims Haitian Independence Founding First Black Republic",
      text: "Jean-Jacques Dessalines proclaims the independence of Saint-Domingue in Gonaïves and renames the former French colony Haiti as the world's first Black republic.",
      article: jan1FirstTimeArticles.jan1_fte_1_haiti_independence_dessalines_1804
    },
    {
      id: "jan1_fte_2",
      year: "1982",
      title: "Peruvian Diplomat Javier Pérez de Cuéllar Begins Historic United Nations Leadership",
      text: "Peruvian diplomat Javier Pérez de Cuéllar assumes office in New York as the fifth United Nations Secretary-General and the first Latin American to hold the post.",
      article: jan1FirstTimeArticles.jan1_fte_2_perez_de_cuellar_un_secretary_general_1982
    },
    {
      id: "jan1_fte_3",
      year: "1983",
      title: "ARPANET Executes Global TCP/IP Transition Creating Modern Internet Foundation",
      text: "ARPANET retires its original host protocol and adopts TCP/IP universally across connected research nodes in a Flag Day cutover launching the modern internet.",
      article: jan1FirstTimeArticles.jan1_fte_3_arpanet_tcp_ip_flag_day_1983
    },
    {
      id: "jan1_fte_4",
      year: "1990",
      title: "David Dinkins Becomes First Black Mayor Governing New York City",
      text: "Democrat David Dinkins takes the oath of office outside City Hall to become the first African American mayor of New York City.",
      article: jan1FirstTimeArticles.jan1_fte_4_david_dinkins_new_york_mayor_1990
    },
    {
      id: "jan1_fte_5",
      year: "2011",
      title: "Former Dissident Dilma Rousseff Becomes Brazil First Female President",
      text: "Economist and former political prisoner Dilma Rousseff takes the presidential oath before Congress in Brasília as Brazil's first female head of state.",
      article: jan1FirstTimeArticles.jan1_fte_5_dilma_rousseff_brazil_president_2011
    },
    {
      id: "jan1_fte_6",
      year: "2018",
      title: "Iceland Enforces Pioneering Equal Pay Certification Law Requiring Employer Wage Audits",
      text: "Iceland brings the world's first mandatory equal-pay certification statute into force, requiring organizations employing twenty-five or more workers to certify wage equity.",
      article: jan1FirstTimeArticles.jan1_fte_6_iceland_equal_pay_law_2018
    }
  ],
  war: [
    {
      id: "jan1_war_1",
      year: "1776",
      title: "British Naval Bombardment and Patriot Fires Destroy Colonial Port of Norfolk",
      text: "Royal Navy warships bombard the harbor waterfront of Norfolk, Virginia while local Patriot and British fires burn roughly two-thirds of the colonial port town.",
      article: jan1WarArticles.jan1_war_1_burning_of_norfolk_virginia_1776
    },
    {
      id: "jan1_war_2",
      year: "1945",
      title: "German Luftwaffe Launches Costly Operation Bodenplatte Surprise Strike Against Allied Airfields",
      text: "Hundreds of German Luftwaffe fighters launch Operation Bodenplatte against Allied airfields across Belgium and the Netherlands, sacrificing more than 200 pilots in one morning.",
      article: jan1WarArticles.jan1_war_2_operation_bodenplatte_luftwaffe_1945
    },
    {
      id: "jan1_war_3",
      year: "1949",
      title: "United Nations Brokered Ceasefire Halts First India Pakistan War Over Kashmir",
      text: "A United Nations brokered ceasefire takes effect one minute before midnight in Kashmir to suspend fifteen months of fighting between India and Pakistan.",
      article: jan1WarArticles.jan1_war_3_un_kashmir_ceasefire_line_1949
    },
    {
      id: "jan1_war_4",
      year: "1994",
      title: "Armed Zapatista Rebels Seize Chiapas Towns Protesting Mexican Free Trade Pact",
      text: "Masked indigenous Zapatista rebels occupy San Cristóbal de las Casas and three neighboring Chiapas towns on the day NAFTA takes effect in southern Mexico.",
      article: jan1WarArticles.jan1_war_4_zapatista_uprising_chiapas_1994
    },
    {
      id: "jan1_war_5",
      year: "2007",
      title: "Ethiopian and Somali Government Forces Capture Port City of Kismayo From Militias",
      text: "Ethiopian troops and Somali government militias enter the southern port city of Kismayo after overrunning Islamic Courts Union defenses along the Juba River near Jilib.",
      article: jan1WarArticles.jan1_war_5_capture_of_kismayo_somalia_2007
    },
    {
      id: "jan1_war_6",
      year: "2023",
      title: "Ukrainian HIMARS Strike Destroys Russian Mobilized Barracks in Occupied Makiivka",
      text: "Ukrainian HIMARS precision rockets demolish a vocational school in occupied Makiivka housing newly mobilized Russian troops above stored munitions minutes past midnight.",
      article: jan1WarArticles.jan1_war_6_makiivka_himars_missile_strike_2023
    }
  ],
  film: [
    {
      id: "jan1_film_1",
      year: "1954",
      title: "NBC Broadcasts First Coast to Coast Color Television Coverage From Pasadena Parade",
      text: "NBC transmits the Tournament of Roses Parade from Pasadena nationwide in compatible RCA electronic color television for the first time across twenty-one cities.",
      article: jan1FilmArticles.jan1_film_1_nbc_color_television_rose_parade_1954
    },
    {
      id: "jan1_film_2",
      year: "1963",
      title: "Osamu Tezuka Launches Astro Boy Establishing Modern Japanese Television Anime Industry",
      text: "Fuji Television broadcasts the premiere episode of Osamu Tezuka's Tetsuwan Atom (Astro Boy), establishing weekly serialized Japanese animation on home screens.",
      article: jan1FilmArticles.jan1_film_2_astro_boy_tezuka_television_debut_1963
    },
    {
      id: "jan1_film_3",
      year: "1964",
      title: "BBC Television Launches Weekly Chart Show Top of the Pops From Manchester Church Studio",
      text: "BBC Television airs the first edition of Top of the Pops from a converted church studio in Manchester featuring Dusty Springfield, The Rolling Stones, and The Beatles.",
      article: jan1FilmArticles.jan1_film_3_bbc_top_of_the_pops_premiere_1964
    },
    {
      id: "jan1_film_4",
      year: "2016",
      title: "Sherlock Special The Abominable Bride Premieres Simultaneously Across British and American Television",
      text: "BBC One and PBS simultaneously premiere Sherlock special The Abominable Bride, transporting Benedict Cumberbatch and Martin Freeman into Victorian 1895 London.",
      article: jan1FilmArticles.jan1_film_4_sherlock_the_abominable_bride_2016
    },
    {
      id: "jan1_film_5",
      year: "2020",
      title: "Netflix Releases Geopolitical Thriller Messiah Sparking Global Religious and Diplomatic Debate",
      text: "Streaming service Netflix releases all ten episodes of Michael Petroni's geopolitical drama Messiah starring Mehdi Dehbi and Michelle Monaghan amid international controversy.",
      article: jan1FilmArticles.jan1_film_5_netflix_messiah_series_premiere_2020
    }
  ],
  crimes: [
    {
      id: "jan1_crime_1",
      year: "1975",
      title: "Federal Jury Convicts Top Nixon Aides Over White House Watergate Conspiracy",
      text: "A Washington federal jury convicts top former Nixon aides John Mitchell, H. R. Haldeman, John Ehrlichman, and Robert Mardian in the Watergate cover-up trial.",
      article: jan1CrimesArticles.jan1_crime_1_watergate_cover_up_verdicts_1975
    },
    {
      id: "jan1_crime_2",
      year: "1976",
      title: "Cargo Bomb Breaks Up Middle East Airlines Flight Above Saudi Arabian Desert",
      text: "An explosive concealed in the forward baggage hold shatters Middle East Airlines Flight 438 over northern Saudi Arabia, killing all eighty-one people aboard.",
      article: jan1CrimesArticles.jan1_crime_2_middle_east_airlines_flight_438_1976
    },
    {
      id: "jan1_crime_3",
      year: "2009",
      title: "BART Police Officer Fatally Shoots Unarmed Oscar Grant on Oakland Train Platform",
      text: "BART police officer Johannes Mehserle fatally shoots unarmed passenger Oscar Grant III at Fruitvale station in Oakland as commuters film the encounter on cellphones.",
      article: jan1CrimesArticles.jan1_crime_3_oscar_grant_fruitvale_shooting_2009
    },
    {
      id: "jan1_crime_4",
      year: "2010",
      title: "Suicide Car Bomber Kills Over One Hundred Villagers at Pakistani Volleyball Match",
      text: "A suicide bomber drives an explosive-packed SUV into a crowded village volleyball tournament in Lakki Marwat, Pakistan, killing 105 civilians and peace militia elders.",
      article: jan1CrimesArticles.jan1_crime_4_lakki_marwat_volleyball_bombing_2010
    },
    {
      id: "jan1_crime_5",
      year: "2017",
      title: "Islamic State Gunman Slays Thirty Nine Celebrants Inside Istanbul Reina Nightclub",
      text: "An armed Islamic State operative opens fire inside Istanbul's crowded Reina nightclub along the Bosphorus shortly past 1:15 a.m., murdering thirty-nine New Year revelers.",
      article: jan1CrimesArticles.jan1_crime_5_istanbul_reina_nightclub_attack_2017
    }
  ],
  music: [
    {
      id: "jan1_music_1",
      year: "1962",
      title: "Decca Records Auditions The Beatles in Snowy London Before Infamous Rejection",
      text: "The Beatles record fifteen songs at Decca Studios in London under producer Mike Smith before the label notoriously passes on signing the Liverpool group.",
      article: jan1MusicArticles.jan1_music_1_beatles_decca_audition_1962
    },
    {
      id: "jan1_music_2",
      year: "1966",
      title: "Simon and Garfunkel Reach Number One After Electric Overdub Transforms Acoustic Ballad",
      text: "Simon and Garfunkel hit number one on the US Billboard Hot 100 with 'The Sound of Silence' after producer Tom Wilson secretly overdubs electric rock backing.",
      article: jan1MusicArticles.jan1_music_2_simon_garfunkel_sound_of_silence_1966
    },
    {
      id: "jan1_music_3",
      year: "1977",
      title: "The Clash Headline Official Grand Opening Launching London Punk Sanctuary The Roxy",
      text: "British punk band The Clash and New York's The Heartbreakers headline the official New Year opening of London's pioneering punk venue The Roxy in Covent Garden.",
      article: jan1MusicArticles.jan1_music_3_the_clash_roxy_club_opening_1977
    },
    {
      id: "jan1_music_4",
      year: "2000",
      title: "Santana and Rob Thomas Hold Millennium Top Chart Spot With Grammy Smash Smooth",
      text: "Carlos Santana and Rob Thomas ring in the new millennium atop the US Billboard Hot 100 with 'Smooth' during a twelve-week chart reign.",
      article: jan1MusicArticles.jan1_music_4_santana_rob_thomas_smooth_2000
    },
    {
      id: "jan1_music_5",
      year: "2005",
      title: "R&B Singer Mario Claims New Year Billboard Crown With Storch Ballad Let Me Love You",
      text: "Eighteen-year-old R&B vocalist Mario reaches number one on the Billboard Hot 100 with 'Let Me Love You,' starting a nine-week reign written by rising songwriter Ne-Yo.",
      article: jan1MusicArticles.jan1_music_5_mario_let_me_love_you_billboard_2005
    }
  ],
  sport: [
    {
      id: "jan1_sport_1",
      year: "1902",
      title: "Michigan Crushes Stanford Forty Nine Nothing Launching Historic Rose Bowl Tradition",
      text: "Fielding Yost's unbeaten Michigan Wolverines overwhelm Stanford 49-0 in Pasadena's inaugural Tournament East-West football match, launching American bowl tradition.",
      article: jan1SportArticles.jan1_sport_1_first_rose_bowl_michigan_stanford_1902
    },
    {
      id: "jan1_sport_2",
      year: "1973",
      title: "Hibernian Routing Edinburgh Rivals Hearts Seven Nothing at Tynecastle Stadium",
      text: "Hibernian stun city rivals Heart of Midlothian 7-0 on enemy grass at Tynecastle Park in Edinburgh football's most emphatic modern Ne'erday derby triumph.",
      article: jan1SportArticles.jan1_sport_2_hibernian_seven_nil_hearts_derby_1973
    },
    {
      id: "jan1_sport_3",
      year: "2008",
      title: "Sidney Crosby Shootout Winner Captures Snowy First NHL Winter Classic in Buffalo",
      text: "Pittsburgh captain Sidney Crosby scores the shootout winner past Ryan Miller before 71,217 snowy spectators in Orchard Park during the inaugural NHL Winter Classic.",
      article: jan1SportArticles.jan1_sport_3_first_nhl_winter_classic_crosby_2008
    },
    {
      id: "jan1_sport_4",
      year: "2015",
      title: "Harry Kane Inspires Tottenham Five Three Thriller Stunning Premier League Leaders Chelsea",
      text: "Twenty-one-year-old striker Harry Kane nets twice as Tottenham Hotspur stun Premier League leaders Chelsea 5-3 at White Hart Lane.",
      article: jan1SportArticles.jan1_sport_4_tottenham_five_three_chelsea_2015
    },
    {
      id: "jan1_sport_5",
      year: "2026",
      title: "Undefeated Indiana Hoosiers Crush Alabama in Historic Rose Bowl Quarterfinal Rout",
      text: "Top-seeded Indiana crushes Alabama 38-3 in the Rose Bowl College Football Playoff quarterfinal behind Heisman Trophy quarterback Fernando Mendoza.",
      article: jan1SportArticles.jan1_sport_5_indiana_beats_alabama_rose_bowl_2026
    }
  ],
  birthdays: [
    {
      year: "1449 - 1492",
      name: "Lorenzo de' Medici",
      description: "Florentine Renaissance statesman and banker who patronized Leonardo da Vinci, Botticelli, and Michelangelo.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Lorenzo_de_Medici.jpg/500px-Lorenzo_de_Medici.jpg",
      article: jan1BirthdaysArticles.jan1_bday_lorenzo_de_medici
    },
    {
      year: "1863 - 1937",
      name: "Pierre de Coubertin",
      description: "French educator and International Olympic Committee co-founder who revived the modern Olympic Games.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Pierre_de_Coubertin_Anefo.jpg/500px-Pierre_de_Coubertin_Anefo.jpg",
      article: jan1BirthdaysArticles.jan1_bday_pierre_de_coubertin
    },
    {
      year: "1879 - 1970",
      name: "E. M. Forster",
      description: "English novelist acclaimed for A Room with a View, Howards End, and A Passage to India.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/E._M._Forster_von_Dora_Carrington%2C_1924-25.jpg/500px-E._M._Forster_von_Dora_Carrington%2C_1924-25.jpg",
      article: jan1BirthdaysArticles.jan1_bday_em_forster
    },
    {
      year: "1894 - 1974",
      name: "Satyendra Nath Bose",
      description: "Indian theoretical physicist whose quantum photon equations with Albert Einstein named bosons.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fe/SatyenBose1925.jpg",
      article: jan1BirthdaysArticles.jan1_bday_satyendra_nath_bose
    },
    {
      year: "1895 - 1972",
      name: "J. Edgar Hoover",
      description: "Founding FBI director who modernized American crime laboratories while wielding sweeping political surveillance.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Hoover-JEdgar-LOC.jpg/500px-Hoover-JEdgar-LOC.jpg",
      article: jan1BirthdaysArticles.jan1_bday_j_edgar_hoover
    },
    {
      year: "1919 - 2010",
      name: "J. D. Salinger",
      description: "American fiction writer whose 1951 novel The Catcher in the Rye captured postwar adolescent alienation.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/J._D._Salinger_%28Catcher_in_the_Rye_portrait%29.jpg/500px-J._D._Salinger_%28Catcher_in_the_Rye_portrait%29.jpg",
      article: jan1BirthdaysArticles.jan1_bday_j_d_salinger
    }
  ],
  celebrities: [
    {
      year: "1956",
      name: "Christine Lagarde",
      description: "French lawyer and stateswoman who became the first woman to lead both the IMF and European Central Bank.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Lagarde_ECB_Portrait_2019.jpg/500px-Lagarde_ECB_Portrait_2019.jpg",
      article: jan1CelebritiesArticles.jan1_celeb_christine_lagarde
    },
    {
      year: "1969",
      name: "Morris Chestnut",
      description: "American actor acclaimed for Boyz n the Hood, The Best Man franchise, Rosewood, and Watson.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Morris_Chestnut_in_2010_by_Gage_Skidmore.jpg/500px-Morris_Chestnut_in_2010_by_Gage_Skidmore.jpg",
      article: jan1CelebritiesArticles.jan1_celeb_morris_chestnut
    },
    {
      year: "1972",
      name: "Lilian Thuram",
      description: "French 1998 World Cup winning defender and civic anti-racism educator.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Lilian_Thuram_-_F%C3%A9vrier_2013.jpg/500px-Lilian_Thuram_-_F%C3%A9vrier_2013.jpg",
      article: jan1CelebritiesArticles.jan1_celeb_lilian_thuram
    },
    {
      year: "1979",
      name: "Vidya Balan",
      description: "National Film Award winning Indian actress celebrated for Parineeta, Paa, Kahaani, and The Dirty Picture.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Vidya_Balan_at_BB3_interviews%2C_2024_%28cropped%29.jpg",
      article: jan1CelebritiesArticles.jan1_celeb_vidya_balan
    },
    {
      year: "1986",
      name: "Colin Morgan",
      description: "Northern Irish actor celebrated as young Arthurian sorcerer Merlin alongside Humans, Belfast, and stage work.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Colin_Morgan_%28Benjamin%29.jpg/500px-Colin_Morgan_%28Benjamin%29.jpg",
      article: jan1CelebritiesArticles.jan1_celeb_colin_morgan
    },
    {
      year: "2000",
      name: "Ice Spice",
      description: "Grammy-nominated Bronx drill and pop rapper behind 'Munch,' 'Boy's a Liar Pt. 2,' and Y2K!.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Ice_Spice_at_Vetements_SS26_%28cropped%29.jpg/500px-Ice_Spice_at_Vetements_SS26_%28cropped%29.jpg",
      article: jan1CelebritiesArticles.jan1_celeb_ice_spice
    }
  ],
  deaths: [
    {
      year: "1857 - 1894",
      name: "Heinrich Hertz",
      description: "German experimental physicist who first generated and detected electromagnetic radio waves.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/HEINRICH_HERTZ.JPG/500px-HEINRICH_HERTZ.JPG",
      article: jan1DeathsArticles.jan1_death_heinrich_hertz
    },
    {
      year: "1923 - 1953",
      name: "Hank Williams",
      description: "Foundational country singer-songwriter behind 'Lovesick Blues,' 'Your Cheatin' Heart,' and 'I'm So Lonesome I Could Cry.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Hank_Williams_Promotional_Photo.jpg/500px-Hank_Williams_Promotional_Photo.jpg",
      article: jan1DeathsArticles.jan1_death_hank_williams
    },
    {
      year: "1906 - 1992",
      name: "Grace Hopper",
      description: "U.S. Navy Rear Admiral and computer scientist who built the first compiler and shaped COBOL.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Commodore_Grace_M._Hopper%2C_USN_%28covered%29_head_and_shoulders_crop.jpg/500px-Commodore_Grace_M._Hopper%2C_USN_%28covered%29_head_and_shoulders_crop.jpg",
      article: jan1DeathsArticles.jan1_death_grace_hopper
    },
    {
      year: "1924 - 2005",
      name: "Shirley Chisholm",
      description: "First Black woman elected to the U.S. Congress and first Black candidate to pursue a major-party presidential bid.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Shirley_Chisholm.jpg/500px-Shirley_Chisholm.jpg",
      article: jan1DeathsArticles.jan1_death_shirley_chisholm
    },
    {
      year: "1927 - 2013",
      name: "Patti Page",
      description: "Best-selling 1950s pop vocalist who sold over 100 million records led by 'Tennessee Waltz.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Patti_Page.JPG/500px-Patti_Page.JPG",
      article: jan1DeathsArticles.jan1_death_patti_page
    },
    {
      year: "1942 - 2020",
      name: "David Stern",
      description: "Thirty-year NBA Commissioner who grew basketball into a multi-billion-dollar global television brand.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/49/David_Stern.jpg",
      article: jan1DeathsArticles.jan1_death_david_stern
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1857 - 1894",
      name: "Heinrich Hertz",
      description: "German experimental physicist who first generated and detected electromagnetic radio waves.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/HEINRICH_HERTZ.JPG/500px-HEINRICH_HERTZ.JPG",
      article: jan1DeathsArticles.jan1_death_heinrich_hertz
    },
    {
      year: "1923 - 1953",
      name: "Hank Williams",
      description: "Foundational country singer-songwriter behind 'Lovesick Blues,' 'Your Cheatin' Heart,' and 'I'm So Lonesome I Could Cry.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Hank_Williams_Promotional_Photo.jpg/500px-Hank_Williams_Promotional_Photo.jpg",
      article: jan1DeathsArticles.jan1_death_hank_williams
    },
    {
      year: "1906 - 1992",
      name: "Grace Hopper",
      description: "U.S. Navy Rear Admiral and computer scientist who built the first compiler and shaped COBOL.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Commodore_Grace_M._Hopper%2C_USN_%28covered%29_head_and_shoulders_crop.jpg/500px-Commodore_Grace_M._Hopper%2C_USN_%28covered%29_head_and_shoulders_crop.jpg",
      article: jan1DeathsArticles.jan1_death_grace_hopper
    },
    {
      year: "1924 - 2005",
      name: "Shirley Chisholm",
      description: "First Black woman elected to the U.S. Congress and first Black candidate to pursue a major-party presidential bid.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Shirley_Chisholm.jpg/500px-Shirley_Chisholm.jpg",
      article: jan1DeathsArticles.jan1_death_shirley_chisholm
    },
    {
      year: "1927 - 2013",
      name: "Patti Page",
      description: "Best-selling 1950s pop vocalist who sold over 100 million records led by 'Tennessee Waltz.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Patti_Page.JPG/500px-Patti_Page.JPG",
      article: jan1DeathsArticles.jan1_death_patti_page
    },
    {
      year: "1942 - 2020",
      name: "David Stern",
      description: "Thirty-year NBA Commissioner who grew basketball into a multi-billion-dollar global television brand.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/49/David_Stern.jpg",
      article: jan1DeathsArticles.jan1_death_david_stern
    }
  ],
  recordsBroken: [
    {
      year: "1867",
      title: "Roebling Suspension Bridge Opens as World Longest Span Across Ohio River",
      text: "The John A. Roebling Suspension Bridge opens between Cincinnati, Ohio and Covington, Kentucky with a 1,057-foot main span, then the world's longest suspension bridge."
    },
    {
      year: "2014",
      title: "Michigan Stadium Draws Record 105,491 Fans for Snowy NHL Winter Classic",
      text: "A record 105,491 bundled spectators fill Michigan Stadium in Ann Arbor as the Toronto Maple Leafs edge the Detroit Red Wings 3-2 in a shootout."
    },
    {
      year: "2019",
      title: "New Horizons Achieves Farthest Planetary Flyby Passing Kuiper Object Arrokoth",
      text: "NASA's New Horizons spacecraft flies past distant Kuiper Belt world 486958 Arrokoth roughly 4 billion miles away, setting the record for history's farthest planetary flyby."
    },
    {
      year: "2022",
      title: "Regional Comprehensive Economic Partnership Forms World Largest Trade Bloc",
      text: "Fifteen Asia-Pacific countries enact the Regional Comprehensive Economic Partnership (RCEP), forming the world's largest free-trade bloc by combined population and gross domestic product."
    },
    {
      year: "2025",
      title: "Lusail Boulevard Drone Fleet Sets Record Launching Aerial Fireworks in Qatar",
      text: "Five hundred synchronized drones launch 3,865 aerial fireworks over ten minutes along Lusail Boulevard in Qatar, setting a Guinness World Record above Doha."
    }
  ],
  weddings: [
    {
      year: "1979",
      text: "Horror filmmaker John Carpenter marries actress Adrienne Barbeau inside a Los Angeles ceremony before collaborating memorably on classics The Fog and Escape from New York."
    },
    {
      year: "1994",
      text: "Microsoft co-founder Bill Gates marries Melinda French in a private seaside wedding ceremony on the Hawaiian island of Lanai attended by family and close technology executives."
    },
    {
      year: "2002",
      text: "Guitarist Eric Clapton surprises guests gathered for his daughter's christening at St Mary Magdalene Church in Ripley, Surrey by marrying American artist Melia McEnery."
    },
    {
      year: "2011",
      text: "Canadian country superstar Shania Twain exchanges sunset wedding vows with Swiss executive Frédéric Thiébaud before forty guests in Rincón, Puerto Rico."
    },
    {
      year: "2022",
      text: "U.S. Open tennis champion Sloane Stephens marries American international soccer forward Jozy Altidore at a New Year's Day celebration in Bal Harbour, Florida."
    }
  ],
  divorces: [
    {
      year: "1971",
      text: "Dutch stage actors Krijn ter Braak and Willeke van Ammelrooy separate and dissolve their brief Amsterdam marriage early in the new decade before pursuing distinct film paths."
    },
    {
      year: "1985",
      text: "American actor Paul Freeman and actress Judy Matheson formally conclude marital separation proceedings in London following six years of screen work."
    },
    {
      year: "1993",
      text: "Television soap opera performers Vanessa Marcil and Corey Feldman finalize divorce papers in California after an impulsive brief Las Vegas marriage in 1989."
    },
    {
      year: "2024",
      text: "Backstreet Boys vocalist AJ McLean and makeup artist Rochelle DeAnna McLean announce their decision to separate permanently after twelve years of marriage."
    },
    {
      year: "2026",
      text: "Indian television actor Krrip Kapur Suri and actress Simran Kaur confirm their separation in Mumbai after more than a decade together."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "E. M. Forster",
        year: "1879 - 1970",
        description: "English novelist celebrated for Howards End and A Passage to India.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/E._M._Forster_von_Dora_Carrington%2C_1924-25.jpg/500px-E._M._Forster_von_Dora_Carrington%2C_1924-25.jpg",
        article: jan1BirthdaysArticles.jan1_bday_em_forster
      },
      {
        name: "J. D. Salinger",
        year: "1919 - 2010",
        description: "Reclusive American writer behind The Catcher in the Rye and Nine Stories.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/J._D._Salinger_%28Catcher_in_the_Rye_portrait%29.jpg/500px-J._D._Salinger_%28Catcher_in_the_Rye_portrait%29.jpg",
        article: jan1BirthdaysArticles.jan1_bday_j_d_salinger
      }
    ],
    scientists: [
      {
        name: "Heinrich Hertz",
        year: "1857 - 1894",
        description: "German physicist who proved electromagnetic waves exist in laboratory experiments.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/HEINRICH_HERTZ.JPG/500px-HEINRICH_HERTZ.JPG",
        article: jan1DeathsArticles.jan1_death_heinrich_hertz
      },
      {
        name: "Satyendra Nath Bose",
        year: "1894 - 1974",
        description: "Indian quantum physicist whose statistical work with Einstein named bosons.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fe/SatyenBose1925.jpg",
        article: jan1BirthdaysArticles.jan1_bday_satyendra_nath_bose
      },
      {
        name: "Grace Hopper",
        year: "1906 - 1992",
        description: "Navy Rear Admiral who built the first software compiler and shaped COBOL.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Commodore_Grace_M._Hopper%2C_USN_%28covered%29_head_and_shoulders_crop.jpg/500px-Commodore_Grace_M._Hopper%2C_USN_%28covered%29_head_and_shoulders_crop.jpg",
        article: jan1DeathsArticles.jan1_death_grace_hopper
      }
    ],
    revolutionaries: [],
    kings: [],
    inventors: [],
    notable: [
      {
        name: "Lorenzo de' Medici",
        year: "1449 - 1492",
        description: "Florentine statesman and Renaissance arts patron.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Lorenzo_de_Medici.jpg/500px-Lorenzo_de_Medici.jpg",
        article: jan1BirthdaysArticles.jan1_bday_lorenzo_de_medici
      },
      {
        name: "Pierre de Coubertin",
        year: "1863 - 1937",
        description: "French educator who co-founded the modern Olympic Games.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Pierre_de_Coubertin_Anefo.jpg/500px-Pierre_de_Coubertin_Anefo.jpg",
        article: jan1BirthdaysArticles.jan1_bday_pierre_de_coubertin
      },
      {
        name: "J. Edgar Hoover",
        year: "1895 - 1972",
        description: "Longtime FBI director who led federal law enforcement nearly five decades.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Hoover-JEdgar-LOC.jpg/500px-Hoover-JEdgar-LOC.jpg",
        article: jan1BirthdaysArticles.jan1_bday_j_edgar_hoover
      },
      {
        name: "Hank Williams",
        year: "1923 - 1953",
        description: "Country songwriting icon behind 'Lovesick Blues' and 'Your Cheatin' Heart.'",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Hank_Williams_Promotional_Photo.jpg/500px-Hank_Williams_Promotional_Photo.jpg",
        article: jan1DeathsArticles.jan1_death_hank_williams
      },
      {
        name: "Shirley Chisholm",
        year: "1924 - 2005",
        description: "First Black woman elected to U.S. Congress and 1972 presidential trailblazer.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Shirley_Chisholm.jpg/500px-Shirley_Chisholm.jpg",
        article: jan1DeathsArticles.jan1_death_shirley_chisholm
      },
      {
        name: "Patti Page",
        year: "1927 - 2013",
        description: "Million-selling 'Tennessee Waltz' vocalist of 1950s American pop.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Patti_Page.JPG/500px-Patti_Page.JPG",
        article: jan1DeathsArticles.jan1_death_patti_page
      },
      {
        name: "David Stern",
        year: "1942 - 2020",
        description: "NBA Commissioner who transformed professional basketball into a global business.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/49/David_Stern.jpg",
        article: jan1DeathsArticles.jan1_death_david_stern
      }
    ]
  },
  quote: {
    text: "Service is the rent we pay for the privilege of living on this earth.",
    author: "Shirley Chisholm"
  },
  quotes: [
    {
      text: "Service is the rent we pay for the privilege of living on this earth.",
      author: "Shirley Chisholm"
    },
    {
      text: "If I have seen further it is by standing on the shoulders of Giants.",
      author: "Isaac Newton"
    },
    {
      text: "The most damaging phrase in the language is: We've always done it this way.",
      author: "Grace Hopper"
    },
    {
      text: "You have power over your mind, not outside events. Realize this, and you will find strength.",
      author: "Marcus Aurelius"
    }
  ],
  trending: [
    "Emancipation Proclamation 1863",
    "Republic of China 1912",
    "Euro Currency 2002",
    "ARPANET TCP/IP 1983",
    "Indiana Rose Bowl 2026"
  ],
  didYouKnow: {
    year: "1892",
    text: "Fifteen-year-old Irish teenager Annie Moore stepped ashore from County Cork to become the first immigrant processed at New York Harbor's newly opened Ellis Island station on January 1, 1892, receiving a ten-dollar gold coin from federal officials."
  },
  funFact: {
    year: "1845",
    text: "Spanish Governor-General Narciso Clavería ordered residents across the Philippine Islands to jump directly from Monday, December 30, 1844 to Wednesday, January 1, 1845, skipping Tuesday, December 31 entirely so Manila calendars matched neighboring Asian trading ports across the Pacific date line."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1449 - 1492",
        name: "Lorenzo de' Medici",
        description: "Florentine Renaissance arts patron",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Lorenzo_de_Medici.jpg/500px-Lorenzo_de_Medici.jpg",
        article: jan1BirthdaysArticles.jan1_bday_lorenzo_de_medici
      },
      {
        year: "1863 - 1937",
        name: "Pierre de Coubertin",
        description: "Modern Olympic Games co-founder",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Pierre_de_Coubertin_Anefo.jpg/500px-Pierre_de_Coubertin_Anefo.jpg",
        article: jan1BirthdaysArticles.jan1_bday_pierre_de_coubertin
      },
      {
        year: "1879 - 1970",
        name: "E. M. Forster",
        description: "Howards End and Passage author",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/E._M._Forster_von_Dora_Carrington%2C_1924-25.jpg/500px-E._M._Forster_von_Dora_Carrington%2C_1924-25.jpg",
        article: jan1BirthdaysArticles.jan1_bday_em_forster
      },
      {
        year: "1894 - 1974",
        name: "Satyendra Nath Bose",
        description: "Indian quantum physics pioneer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fe/SatyenBose1925.jpg",
        article: jan1BirthdaysArticles.jan1_bday_satyendra_nath_bose
      },
      {
        year: "1895 - 1972",
        name: "J. Edgar Hoover",
        description: "Longtime U.S. FBI director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Hoover-JEdgar-LOC.jpg/500px-Hoover-JEdgar-LOC.jpg",
        article: jan1BirthdaysArticles.jan1_bday_j_edgar_hoover
      },
      {
        year: "1919 - 2010",
        name: "J. D. Salinger",
        description: "The Catcher in the Rye author",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/J._D._Salinger_%28Catcher_in_the_Rye_portrait%29.jpg/500px-J._D._Salinger_%28Catcher_in_the_Rye_portrait%29.jpg",
        article: jan1BirthdaysArticles.jan1_bday_j_d_salinger
      }
    ],
    historicalFact: {
      text: "The London Credit Exchange Company issues the world's first modern traveler's cheques (originally known as circular notes redeemable across ninety European cities) so Grand Tour travelers no longer risk carrying chests of heavy gold coins.",
      year: "1772"
    },
    todaysStars: [
      {
        year: "1956",
        name: "Christine Lagarde",
        description: "ECB President and former IMF head",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Lagarde_ECB_Portrait_2019.jpg/500px-Lagarde_ECB_Portrait_2019.jpg",
        article: jan1CelebritiesArticles.jan1_celeb_christine_lagarde
      },
      {
        year: "1969",
        name: "Morris Chestnut",
        description: "Boyz n the Hood and Best Man actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Morris_Chestnut_in_2010_by_Gage_Skidmore.jpg/500px-Morris_Chestnut_in_2010_by_Gage_Skidmore.jpg",
        article: jan1CelebritiesArticles.jan1_celeb_morris_chestnut
      },
      {
        year: "1972",
        name: "Lilian Thuram",
        description: "1998 French World Cup defender",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Lilian_Thuram_-_F%C3%A9vrier_2013.jpg/500px-Lilian_Thuram_-_F%C3%A9vrier_2013.jpg",
        article: jan1CelebritiesArticles.jan1_celeb_lilian_thuram
      },
      {
        year: "1979",
        name: "Vidya Balan",
        description: "National Award winning Hindi star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Vidya_Balan_at_BB3_interviews%2C_2024_%28cropped%29.jpg",
        article: jan1CelebritiesArticles.jan1_celeb_vidya_balan
      },
      {
        year: "1986",
        name: "Colin Morgan",
        description: "BBC Merlin and Belfast actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Colin_Morgan_%28Benjamin%29.jpg/500px-Colin_Morgan_%28Benjamin%29.jpg",
        article: jan1CelebritiesArticles.jan1_celeb_colin_morgan
      },
      {
        year: "2000",
        name: "Ice Spice",
        description: "Grammy-nominated Bronx rap artist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Ice_Spice_at_Vetements_SS26_%28cropped%29.jpg/500px-Ice_Spice_at_Vetements_SS26_%28cropped%29.jpg",
        article: jan1CelebritiesArticles.jan1_celeb_ice_spice
      }
    ],
    inventionArchive: [
      {
        year: "1970",
        text: "Computer operating systems standardize the Unix Epoch timestamp starting cleanly at 00:00:00 UTC on January 1, 1970, counting digital time in elapsed seconds worldwide."
      },
      {
        year: "1985",
        text: "Michael Harrison places Britain's inaugural cellular call from London's Parliament Square just past midnight to his father, Vodafone chair Ernest Harrison, hours ahead of comedian Ernie Wise's public launch call."
      },
      {
        year: "1998",
        text: "Beijing Television initiates regular nationwide Chinese satellite channel transmissions via modern domestic broadcast relays, expanding regional urban programming across the mainland."
      },
      {
        year: "2006",
        text: "Software developer Shai Coleman releases the ergonomic Colemak English keyboard layout publicly, arranging common letters along the home row to ease finger strain over QWERTY."
      },
      {
        year: "2012",
        text: "Chinese electronics maker Meizu releases its flagship Meizu MX smartphone commercially, signaling rising domestic hardware competition across East Asian mobile engineering."
      },
      {
        year: "2021",
        text: "Dubai's Roads and Transport Authority opens public passenger service along the driverless Route 2020 Metro extension linking urban districts directly toward the Expo site."
      }
    ],
    historicalRecords: [
      {
        year: "1867",
        text: "The John A. Roebling Suspension Bridge opens between Cincinnati, Ohio and Covington, Kentucky with a 1,057-foot main span, then the world's longest suspension bridge."
      },
      {
        year: "2014",
        text: "A record 105,491 bundled spectators fill Michigan Stadium in Ann Arbor as the Toronto Maple Leafs edge the Detroit Red Wings 3-2 in a shootout."
      },
      {
        year: "2019",
        text: "NASA's New Horizons spacecraft flies past distant Kuiper Belt world 486958 Arrokoth roughly 4 billion miles away, setting the record for history's farthest planetary flyby."
      },
      {
        year: "2022",
        text: "Fifteen Asia-Pacific countries enact the Regional Comprehensive Economic Partnership (RCEP), forming the world's largest free-trade bloc by combined population and gross domestic product."
      },
      {
        year: "2025",
        text: "Five hundred synchronized drones launch 3,865 aerial fireworks over ten minutes along Lusail Boulevard in Qatar, setting a Guinness World Record above Doha."
      }
    ]
  }
};
