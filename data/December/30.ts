import { DayData } from "../../types";
import { dec30EventsArticles } from "./dec30/eventsArticles";
import { dec30FirstTimeArticles } from "./dec30/firstTimeArticles";
import { dec30WarArticles } from "./dec30/warArticles";
import { dec30FilmArticles } from "./dec30/filmArticles";
import { dec30CrimesArticles } from "./dec30/crimesArticles";
import { dec30MusicArticles } from "./dec30/musicArticles";
import { dec30SportArticles } from "./dec30/sportArticles";
import { dec30BirthdaysArticles } from "./dec30/birthdaysArticles";
import { dec30CelebritiesArticles } from "./dec30/celebritiesArticles";
import { dec30DeathsArticles } from "./dec30/deathsArticles";

export const December30Data: DayData = {
  date: "December 30",
  headline: "Iroquois Theatre Fire, Gadsden Purchase, and Soviet Union Formed",
  events: [
    {
      id: "dec30_1",
      year: "1903",
      title: "Iroquois Theatre Fire Kills Over Six Hundred Patrons During Chicago Matinee",
      imageLabel: "Iroquois Theatre Fire in Chicago",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Incendie_du_th%C3%A9atre_Iroquois_%28Chicago%2C_1904%29.jpg",
      featuredImage: {
        title: "Iroquois Theatre Fire in Chicago",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Incendie_du_th%C3%A9atre_Iroquois_%28Chicago%2C_1904%29.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Iroquois_Theatre_fire",
        credit: "Wikimedia Commons"
      },
      text: "A stage spotlight sparks an inferno inside Chicago's crowded Iroquois Theatre during a packed holiday matinee, killing more than 600 patrons behind locked exit doors.\n[FEATURED_IMAGE]\nTitle: Iroquois Theatre Fire in Chicago\nURL: https://upload.wikimedia.org/wikipedia/commons/f/f6/Incendie_du_th%C3%A9atre_Iroquois_%28Chicago%2C_1904%29.jpg\nCaption: A contemporary French illustration depicts frantic escapes from Chicago's Iroquois Theatre after a stage blaze killed over 600 theatergoers on December 30, 1903.\n[/FEATURED_IMAGE]",
      article: dec30EventsArticles.dec30_1_iroquois_theatre_fire_1903
    },
    {
      id: "dec30_2",
      year: "1853",
      title: "United States Envoy and Mexican President Sign Gadsden Purchase Treaty in Mexico City",
      text: "United States Minister James Gadsden and Mexican President Antonio López de Santa Anna sign a treaty transferring nearly 30,000 square miles for $10 million.",
      article: dec30EventsArticles.dec30_2_gadsden_purchase_1853
    },
    {
      id: "dec30_3",
      year: "1922",
      title: "Bolshoi Theatre Delegates Ratify Treaty Establishing Union of Soviet Socialist Republics",
      text: "Delegates meeting at Moscow's Bolshoi Theatre ratify the Treaty on the Creation of the USSR, uniting Russia, Ukraine, Belarus, and Transcaucasia under Soviet rule.",
      article: dec30EventsArticles.dec30_3_ussr_union_treaty_1922
    },
    {
      id: "dec30_4",
      year: "1943",
      title: "Subhas Chandra Bose Hoists Indian Flag at Port Blair Over Liberated Andaman Islands",
      text: "Nationalist leader Subhas Chandra Bose raises India's tricolor flag at Port Blair in the Andaman Islands after Japanese forces transfer nominal governance to Azad Hind.",
      article: dec30EventsArticles.dec30_4_subhas_chandra_bose_andamans_1943
    },
    {
      id: "dec30_5",
      year: "2004",
      title: "Buenos Aires Nightclub Fire Kills Nearly Two Hundred Concertgoers Inside Overcrowded Hall",
      text: "A stray flare ignites ceiling foam inside Buenos Aires nightclub República Cromañón during a rock show, killing 194 concertgoers beside locked emergency exits.",
      article: dec30EventsArticles.dec30_5_republica_cromagnon_fire_2004
    },
    {
      id: "dec30_6",
      year: "2006",
      title: "Former Iraqi President Saddam Hussein Executed by Hanging in Baghdad After Trial",
      text: "Former Iraqi dictator Saddam Hussein is executed by hanging at Camp Justice in northern Baghdad following his conviction by an Iraqi tribunal for Dujail killings.",
      article: dec30EventsArticles.dec30_6_saddam_hussein_execution_2006
    }
  ],
  firstTimeEver: [
    {
      id: "dec30_fte_1",
      year: "1906",
      title: "Muslim Leaders Establish All India Muslim League at Dhaka Palace Gathering",
      text: "Over three thousand delegates gather at Ahsan Manzil Palace in Dhaka to found the All-India Muslim League as an organized political voice across British India.",
      article: dec30FirstTimeArticles.dec30_fte_1_all_india_muslim_league_1906
    },
    {
      id: "dec30_fte_2",
      year: "1927",
      title: "Tokyo Opens Ginza Line Marking First Underground Subway System Across Asia",
      text: "Commuters ride bright yellow railcars along a 2.2-kilometer tunnel between Ueno and Asakusa as Tokyo inaugurates Asia's first underground rapid-transit subway line.",
      article: dec30FirstTimeArticles.dec30_fte_2_tokyo_ginza_line_subway_1927
    },
    {
      id: "dec30_fte_3",
      year: "1940",
      title: "California Dedicates Arroyo Seco Parkway Opening First Divided Freeway in Western States",
      text: "Governor Culbert Olson cuts the ribbon opening California's Arroyo Seco Parkway between Los Angeles and Pasadena as the first modern divided freeway in the western states.",
      article: dec30FirstTimeArticles.dec30_fte_3_arroyo_seco_parkway_1940
    },
    {
      id: "dec30_fte_4",
      year: "1993",
      title: "Holy See and Israel Sign Historic Agreement Establishing Mutual Diplomatic Relations",
      text: "Vatican and Israeli negotiators sign the Fundamental Agreement in Jerusalem, formally establishing full diplomatic relations between the Holy See and Israel.",
      article: dec30FirstTimeArticles.dec30_fte_4_vatican_israel_agreement_1993
    },
    {
      id: "dec30_fte_5",
      year: "2018",
      title: "Six Pacific Rim Nations Launch Major Regional Free Trade Bloc After US Exit",
      text: "Australia, Canada, Japan, Mexico, New Zealand, and Singapore bring the Comprehensive and Progressive Agreement for Trans-Pacific Partnership into force across Asia-Pacific.",
      article: dec30FirstTimeArticles.dec30_fte_5_cptpp_trade_pact_2018
    },
    {
      id: "dec30_fte_6",
      year: "2020",
      title: "Argentine Senate Passes Historic Bill Legalizing Elective Abortion Across South America",
      text: "Argentina's Senate votes 38 to 29 after an overnight session to legalize elective abortion up to fourteen weeks, setting a historic legal shift across Latin America.",
      article: dec30FirstTimeArticles.dec30_fte_6_argentina_abortion_law_2020
    }
  ],
  war: [
    {
      id: "dec30_war_1",
      year: "999",
      title: "High King Brian Boru Crushes Leinster and Dublin Norse Alliance at Glenmama",
      text: "Munster king Brian Boru and High King Máel Sechnaill defeat the combined forces of Leinster and Norse Dublin at Glenmama in County Wicklow, cementing Brian's supremacy.",
      article: dec30WarArticles.dec30_war_1_battle_of_glenmama_999
    },
    {
      id: "dec30_war_2",
      year: "1148",
      title: "Ramon Berenguer Coalition Captures Walled Mediterranean City of Tortosa After Siege",
      text: "Count Ramon Berenguer IV's Catalan, Aragonese, Genoese, and Crusader coalition forces the Almoravid garrison of Tortosa to surrender after a fierce six-month siege.",
      article: dec30WarArticles.dec30_war_2_siege_of_tortosa_1148
    },
    {
      id: "dec30_war_3",
      year: "1460",
      title: "Lancastrian Army Overwhelms Yorkist Forces Slaying Duke Richard at Wakefield",
      text: "Lancastrian nobles overwhelm Yorkist troops outside Sandal Castle at Wakefield during England's Wars of the Roses, killing claimant Richard, Duke of York, in battle.",
      article: dec30WarArticles.dec30_war_3_battle_of_wakefield_1460
    },
    {
      id: "dec30_war_4",
      year: "1987",
      title: "Major General Bantu Holomisa Topples Stella Sigcau Government in Bloodless Transkei Coup",
      text: "Thirty-two-year-old Major General Bantu Holomisa executes a bloodless military coup in apartheid-era Transkei, ousting Prime Minister Stella Sigcau over corruption claims.",
      article: dec30WarArticles.dec30_war_4_transkei_military_coup_1987
    },
    {
      id: "dec30_war_5",
      year: "2009",
      title: "Triple Agent Bomber Infiltrates Camp Chapman Compound Killing Seven CIA Officers",
      text: "Jordanian triple agent Humam al-Balawi detonates an explosive vest inside Forward Operating Base Chapman near Khost, killing seven CIA personnel and two allies.",
      article: dec30WarArticles.dec30_war_5_camp_chapman_khost_attack_2009
    },
    {
      id: "dec30_war_6",
      year: "2025",
      title: "Saudi Led Coalition Strikes Weapons Shipments at Mukalla Port Amid Yemen Rift",
      text: "Saudi-led coalition warplanes bomb weapons and armored shipments at Yemen's port of Mukalla unloaded without clearance for separatist Southern Transitional Council forces.",
      article: dec30WarArticles.dec30_war_6_mukalla_port_airstrike_2025
    }
  ],
  film: [
    {
      id: "dec30_film_1",
      year: "1939",
      title: "Lewis Milestone Drama Of Mice and Men Opens From John Steinbeck Novella",
      text: "Director Lewis Milestone's screen adaptation of John Steinbeck's Of Mice and Men opens in Los Angeles starring Burgess Meredith and Lon Chaney Jr. as migrant laborers.",
      article: dec30FilmArticles.dec30_film_1_of_mice_and_men_1939
    },
    {
      id: "dec30_film_2",
      year: "1963",
      title: "NBC Premieres Daytime Game Show Lets Make a Deal Hosted by Monty Hall",
      text: "Host Monty Hall premieres NBC's daytime game show Let's Make a Deal, turning costumed studio traders and curtain choices into a television staple across six decades.",
      article: dec30FilmArticles.dec30_film_2_lets_make_a_deal_1963
    },
    {
      id: "dec30_film_3",
      year: "1999",
      title: "Channel Four Launches Youth Survival Social Experiment Shipwrecked Across Pacific Islands",
      text: "British Channel 4 debuts its youth reality social experiment Shipwrecked across remote Cook Islands beaches, pioneering early survival television months before Survivor.",
      article: dec30FilmArticles.dec30_film_3_shipwrecked_channel_4_1999
    },
    {
      id: "dec30_film_4",
      year: "2016",
      title: "Stephen Gaghan Mining Drama Gold Opens Starring Matthew McConaughey as Prospector",
      text: "Director Stephen Gaghan releases mining crime drama Gold starring Matthew McConaughey and Édgar Ramírez, loosely inspired by the 1990s Bre-X Borneo gold scam.",
      article: dec30FilmArticles.dec30_film_4_gold_movie_2016
    },
    {
      id: "dec30_film_5",
      year: "2022",
      title: "Netflix Premieres South Korean Revenge Drama The Glory Starring Song Hye Kyo",
      text: "Netflix drops South Korean psychological thriller The Glory worldwide starring Song Hye-kyo as a school bullying survivor plotting methodical retribution decades later.",
      article: dec30FilmArticles.dec30_film_5_the_glory_netflix_2022
    }
  ],
  crimes: [
    {
      id: "dec30_crime_1",
      year: "1905",
      title: "Gate Bomb Kills Former Idaho Governor Frank Steunenberg Sparking Labor Trial",
      text: "Former Idaho Governor Frank Steunenberg is fatally wounded by a dynamite booby trap wired to his Caldwell garden gate, triggering Clarence Darrow's famous Boise trial.",
      article: dec30CrimesArticles.dec30_crime_1_steunenberg_assassination_1905
    },
    {
      id: "dec30_crime_2",
      year: "1916",
      title: "Russian Nobles Assassinate Mystic Grigori Rasputin Inside Petrograd Moika Palace",
      text: "Prince Felix Yusupov and royal conspirators assassinate imperial mystic Grigori Rasputin inside Petrograd's Moika Palace before dumping his body into the icy Neva.",
      article: dec30CrimesArticles.dec30_crime_2_rasputin_murder_petrograd_1916
    },
    {
      id: "dec30_crime_3",
      year: "1959",
      title: "Las Vegas Police Arrest Clutter Family Murderers Perry Smith and Richard Hickock",
      text: "Las Vegas police arrest fugitive ex-convicts Perry Smith and Richard Hickock six weeks after the Kansas Clutter family killings chronicled later by Truman Capote.",
      article: dec30CrimesArticles.dec30_crime_3_clutter_murderers_arrested_1959
    },
    {
      id: "dec30_crime_4",
      year: "2000",
      title: "Coordinated Rizal Day Bombings Strike Manila Commuter Train and City Sites",
      text: "Coordinated militant bombings strike five locations across Metro Manila including a Blumentritt LRT commuter train on Rizal Day, killing 22 people and injuring over 100.",
      article: dec30CrimesArticles.dec30_crime_4_rizal_day_bombings_manila_2000
    },
    {
      id: "dec30_crime_5",
      year: "2013",
      title: "Suicide Bomber Destroys Morning Trolleybus in Volgograd Hours After Station Blast",
      text: "A morning suicide bomber destroys crowded trolleybus Route 15A in Volgograd just one day after a deadly rail station attack ahead of Russia's Sochi Winter Olympics.",
      article: dec30CrimesArticles.dec30_crime_5_volgograd_trolleybus_bombing_2013
    }
  ],
  music: [
    {
      id: "dec30_music_1",
      year: "1948",
      title: "Cole Porter Musical Kiss Me Kate Premieres on Broadway Winning First Musical Tony",
      text: "Cole Porter's backstage Shakespearean musical Kiss Me, Kate premieres at Broadway's New Century Theatre, running 1,077 performances and winning the first Best Musical Tony.",
      article: dec30MusicArticles.dec30_music_1_kiss_me_kate_broadway_1948
    },
    {
      id: "dec30_music_2",
      year: "1967",
      title: "The Beatles Hit Number One With Hello Goodbye Closing Psychedelic Chart Year",
      text: "The Beatles reach number one on the US Billboard Hot 100 with Paul McCartney's joyful pop contrast Hello, Goodbye, capping a year of historic studio experimentation.",
      article: dec30MusicArticles.dec30_music_2_beatles_hello_goodbye_1967
    },
    {
      id: "dec30_music_3",
      year: "1968",
      title: "Frank Sinatra Records My Way From Paul Anka Lyrics in Hollywood Session",
      text: "Frank Sinatra steps into Hollywood's Western Recorders to cut Paul Anka's English lyric to My Way in a single afternoon, creating his signature late-career anthem.",
      article: dec30MusicArticles.dec30_music_3_sinatra_records_my_way_1968
    },
    {
      id: "dec30_music_4",
      year: "2014",
      title: "Sandaime J Soul Brothers Captures Japan Record Awards Grand Prix With Dance Hit",
      text: "Seven-member vocal and dance unit Sandaime J Soul Brothers captures the 56th Japan Record Awards Grand Prix in Tokyo for R.Y.U.S.E.I. and its viral Running Man step.",
      article: dec30MusicArticles.dec30_music_4_sandaime_ryusei_japan_awards_2014
    },
    {
      id: "dec30_music_5",
      year: "2017",
      title: "Ed Sheeran and Beyonce Hold Billboard Hot 100 Summit With Acoustic Duet Perfect",
      text: "Ed Sheeran and Beyoncé keep their acoustic ballad duet Perfect atop the US Billboard Hot 100 chart heading into New Year's Eve across radio and streaming platforms.",
      article: dec30MusicArticles.dec30_music_5_ed_sheeran_beyonce_perfect_2017
    }
  ],
  sport: [
    {
      id: "dec30_sport_1",
      year: "1896",
      title: "Forward Ernie McLea Scores First Stanley Cup Hat Trick Lifting Montreal Victorias",
      text: "Montreal Victorias forward Ernie McLea scores three goals in a tense 6-5 challenge victory over Winnipeg, recording the earliest documented hat trick in Stanley Cup history.",
      article: dec30SportArticles.dec30_sport_1_stanley_cup_first_hat_trick_1896
    },
    {
      id: "dec30_sport_2",
      year: "1956",
      title: "New York Giants Overwhelm Chicago Bears at Freezing Yankee Stadium Winning NFL Crown",
      text: "Lacing up rubber-soled sneakers on frozen turf at Yankee Stadium, the New York Giants crush the Chicago Bears 47-7 to win the 1956 NFL Championship.",
      article: dec30SportArticles.dec30_sport_2_giants_crush_bears_1956
    },
    {
      id: "dec30_sport_3",
      year: "1981",
      title: "Wayne Gretzky Scores Five Against Philadelphia Reaching Fifty Goals in Thirty Nine Games",
      text: "Edmonton Oilers star Wayne Gretzky fires five goals past Philadelphia in a 7-5 win to hit 50 NHL goals in just 39 games, obliterating the classic 50-in-50 mark.",
      article: dec30SportArticles.dec30_sport_3_wayne_gretzky_50_in_39_1981
    },
    {
      id: "dec30_sport_4",
      year: "2002",
      title: "TCU Women Hold Texas Southern to Sixteen Points Setting NCAA Defensive Record",
      text: "TCU defeats Texas Southern 76-16 in Fort Worth women's basketball, holding the visiting Tigers to 11.1 percent shooting and an NCAA Division I low point total.",
      article: dec30SportArticles.dec30_sport_4_tcu_womens_defense_record_2002
    },
    {
      id: "dec30_sport_5",
      year: "2007",
      title: "Drew Brees Breaks NFL Single Season Completions Record Against Chicago Bears",
      text: "New Orleans Saints quarterback Drew Brees completes 35 passes against Chicago to reach 443 completions, shattering Rich Gannon's single-season NFL passing mark.",
      article: dec30SportArticles.dec30_sport_5_drew_brees_completions_record_2007
    }
  ],
  birthdays: [
    {
      year: "1865 - 1936",
      name: "Rudyard Kipling",
      description: "British author and 1907 Nobel laureate famed for The Jungle Book, Kim, and Just So Stories.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Rudyard_Kipling_%28portrait%29.jpg/500px-Rudyard_Kipling_%28portrait%29.jpg",
      article: dec30BirthdaysArticles.dec30_bday_rudyard_kipling
    },
    {
      year: "1867 - 1941",
      name: "Simon Guggenheim",
      description: "U.S. Senator from Colorado and ASARCO president who endowed the Guggenheim Fellowships.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Simon_Guggenheim_cph.3a02257.jpg/500px-Simon_Guggenheim_cph.3a02257.jpg",
      article: dec30BirthdaysArticles.dec30_bday_simon_guggenheim
    },
    {
      year: "1906 - 1976",
      name: "Carol Reed",
      description: "Oscar-winning British filmmaker acclaimed for Odd Man Out, The Third Man, and Oliver!.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Fillmregisseur_Carol_Reed_%28van_de_film_The_Third_Man%29_in_Amsterdam%2C_Bestanddeelnr_903-7970_%28cropped%29.png/500px-Fillmregisseur_Carol_Reed_%28van_de_film_The_Third_Man%29_in_Amsterdam%2C_Bestanddeelnr_903-7970_%28cropped%29.png",
      article: dec30BirthdaysArticles.dec30_bday_carol_reed
    },
    {
      year: "1928 - 2008",
      name: "Bo Diddley",
      description: "Rock and Roll Hall of Fame pioneer behind the Bo Diddley beat and signature square guitars.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Bo_Diddley_%281957_publicity_portrait%29.jpg/500px-Bo_Diddley_%281957_publicity_portrait%29.jpg",
      article: dec30BirthdaysArticles.dec30_bday_bo_diddley
    },
    {
      year: "1942 - 2021",
      name: "Michael Nesmith",
      description: "Monkees guitarist, country-rock songwriter, and music-video pioneer who won the first Video Grammy.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/The_Monkees_1966_-_Nesmith.JPG/500px-The_Monkees_1966_-_Nesmith.JPG",
      article: dec30BirthdaysArticles.dec30_bday_michael_nesmith
    },
    {
      year: "1945 - 2012",
      name: "Davy Jones",
      description: "Manchester-born Broadway actor and charismatic lead vocalist of pop phenomenon The Monkees.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/The_Monkees_1966_-_Jones.JPG/500px-The_Monkees_1966_-_Jones.JPG",
      article: dec30BirthdaysArticles.dec30_bday_davy_jones
    }
  ],
  celebrities: [
    {
      year: "1935",
      name: "Sandy Koufax",
      description: "Hall of Fame Dodgers pitcher with four no-hitters and three unanimous Cy Young Awards.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Sandy_Koufax.jpg/500px-Sandy_Koufax.jpg",
      article: dec30CelebritiesArticles.dec30_celeb_sandy_koufax
    },
    {
      year: "1946",
      name: "Patti Smith",
      description: "Punk rock laureate behind Horses and National Book Award-winning memoirist of Just Kids.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Patti_Smith_at_the_81st_Venice_International_Film_Festival_in_2024.jpg/500px-Patti_Smith_at_the_81st_Venice_International_Film_Festival_in_2024.jpg",
      article: dec30CelebritiesArticles.dec30_celeb_patti_smith
    },
    {
      year: "1959",
      name: "Tracey Ullman",
      description: "Seven-time Emmy-winning British-American comedian whose Fox show launched The Simpsons.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/TraceyUllman-TIFF2025-01-Cropped.png/500px-TraceyUllman-TIFF2025-01-Cropped.png",
      article: dec30CelebritiesArticles.dec30_celeb_tracey_ullman
    },
    {
      year: "1975",
      name: "Tiger Woods",
      description: "Fifteen-time major golf champion who achieved the Tiger Slam and tied 82 PGA Tour wins.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/President_Donald_Trump_hosts_a_reception_honoring_Black_History_Month_%2854341713089%29_%28cropped%29.jpg/500px-President_Donald_Trump_hosts_a_reception_honoring_Black_History_Month_%2854341713089%29_%28cropped%29.jpg",
      article: dec30CelebritiesArticles.dec30_celeb_tiger_woods
    },
    {
      year: "1984",
      name: "LeBron James",
      description: "Four-time NBA champion, Olympic MVP, and all-time NBA regular-season scoring leader.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/LeBron_James%2C_Olympic_Games_2024_%28cropped%29.jpg/500px-LeBron_James%2C_Olympic_Games_2024_%28cropped%29.jpg",
      article: dec30CelebritiesArticles.dec30_celeb_lebron_james
    },
    {
      year: "1986",
      name: "Ellie Goulding",
      description: "English pop singer with four UK number one albums and UN environmental advocacy.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b2/%D0%A3%D1%87%D0%B0%D1%81%D1%82%D1%8C_%D0%9F%D1%80%D0%B5%D0%B7%D0%B8%D0%B4%D0%B5%D0%BD%D1%82%D0%B0_%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D0%B8_%D1%83_%D0%B4%D1%80%D1%83%D0%B3%D0%BE%D0%BC%D1%83_%D0%A1%D0%B0%D0%BC%D1%96%D1%82%D1%96_%D0%BF%D0%B5%D1%80%D1%88%D0%B8%D1%85_%D0%BB%D0%B5%D0%B4%D1%96_%D1%82%D0%B0_%D0%B4%D0%B6%D0%B5%D0%BD%D1%82%D0%BB%D1%8C%D0%BC%D0%B5%D0%BD%D1%96%D0%B2_95_%28cropped%29_%28cropped%29.jpg",
      article: dec30CelebritiesArticles.dec30_celeb_ellie_goulding
    }
  ],
  deaths: [
    {
      year: "1627 - 1691",
      name: "Robert Boyle",
      description: "Anglo-Irish pioneer of modern experimental chemistry and formulator of Boyle's Law.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Robert_Boyle_by_Johann_Kerseboom.jpg/500px-Robert_Boyle_by_Johann_Kerseboom.jpg",
      article: dec30DeathsArticles.dec30_death_robert_boyle
    },
    {
      year: "1866 - 1944",
      name: "Romain Rolland",
      description: "French novelist, 1915 Nobel Literature laureate, and pacifist author of Jean-Christophe.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Romain_Rolland_de_face_au_balcon%2C_Meurisse%2C_1914_retouche.jpg/500px-Romain_Rolland_de_face_au_balcon%2C_Meurisse%2C_1914_retouche.jpg",
      article: dec30DeathsArticles.dec30_death_romain_rolland
    },
    {
      year: "1909 - 2012",
      name: "Rita Levi-Montalcini",
      description: "Italian Nobel neurobiologist who isolated Nerve Growth Factor and lived to 103.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Rita_Levi-Montalcini_%281986%29.png/500px-Rita_Levi-Montalcini_%281986%29.png",
      article: dec30DeathsArticles.dec30_death_rita_levi_montalcini
    },
    {
      year: "1910 - 2004",
      name: "Artie Shaw",
      description: "Swing Era clarinetist and bandleader famed for Begin the Beguine, Frenesi, and Stardust.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Artie_Shaw_%28Gottlieb_07773%29.jpg/500px-Artie_Shaw_%28Gottlieb_07773%29.jpg",
      article: dec30DeathsArticles.dec30_death_artie_shaw
    },
    {
      year: "1929 - 2022",
      name: "Barbara Walters",
      description: "Pioneering television news anchor of Today, 20/20, and creator of The View.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Barbara_Walters_Lynn_Gilbert.jpg/500px-Barbara_Walters_Lynn_Gilbert.jpg",
      article: dec30DeathsArticles.dec30_death_barbara_walters
    },
    {
      year: "1948 - 2023",
      name: "Tom Wilkinson",
      description: "Two-time Oscar-nominated English actor praised in The Full Monty and Michael Clayton.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/65/Tom_Wilkinson.jpg",
      article: dec30DeathsArticles.dec30_death_tom_wilkinson
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1627 - 1691",
      name: "Robert Boyle",
      description: "Anglo-Irish pioneer of modern experimental chemistry and formulator of Boyle's Law.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Robert_Boyle_by_Johann_Kerseboom.jpg/500px-Robert_Boyle_by_Johann_Kerseboom.jpg",
      article: dec30DeathsArticles.dec30_death_robert_boyle
    },
    {
      year: "1866 - 1944",
      name: "Romain Rolland",
      description: "French novelist, 1915 Nobel Literature laureate, and pacifist author of Jean-Christophe.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Romain_Rolland_de_face_au_balcon%2C_Meurisse%2C_1914_retouche.jpg/500px-Romain_Rolland_de_face_au_balcon%2C_Meurisse%2C_1914_retouche.jpg",
      article: dec30DeathsArticles.dec30_death_romain_rolland
    },
    {
      year: "1909 - 2012",
      name: "Rita Levi-Montalcini",
      description: "Italian Nobel neurobiologist who isolated Nerve Growth Factor and lived to 103.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Rita_Levi-Montalcini_%281986%29.png/500px-Rita_Levi-Montalcini_%281986%29.png",
      article: dec30DeathsArticles.dec30_death_rita_levi_montalcini
    },
    {
      year: "1910 - 2004",
      name: "Artie Shaw",
      description: "Swing Era clarinetist and bandleader famed for Begin the Beguine, Frenesi, and Stardust.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Artie_Shaw_%28Gottlieb_07773%29.jpg/500px-Artie_Shaw_%28Gottlieb_07773%29.jpg",
      article: dec30DeathsArticles.dec30_death_artie_shaw
    },
    {
      year: "1929 - 2022",
      name: "Barbara Walters",
      description: "Pioneering television news anchor of Today, 20/20, and creator of The View.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Barbara_Walters_Lynn_Gilbert.jpg/500px-Barbara_Walters_Lynn_Gilbert.jpg",
      article: dec30DeathsArticles.dec30_death_barbara_walters
    },
    {
      year: "1948 - 2023",
      name: "Tom Wilkinson",
      description: "Two-time Oscar-nominated English actor praised in The Full Monty and Michael Clayton.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/65/Tom_Wilkinson.jpg",
      article: dec30DeathsArticles.dec30_death_tom_wilkinson
    }
  ],
  recordsBroken: [
    {
      year: "1902",
      title: "Scott Expedition Reaches 82 Degrees South Across Ross Ice Shelf",
      text: "British explorers Robert Falcon Scott, Ernest Shackleton, and Edward Wilson reach 82 degrees 17 minutes south latitude, setting a new Farthest South record."
    },
    {
      year: "1990",
      title: "Scott Skiles Dishes Thirty Assists Setting Single Game NBA Mark",
      text: "Orlando Magic guard Scott Skiles hands out thirty assists in a 155-116 victory over Denver, setting the all-time NBA single-game assist record."
    },
    {
      year: "2005",
      title: "Tropical Storm Zeta Caps Unprecedented 2005 Atlantic Hurricane Season",
      text: "Tropical Storm Zeta forms over the eastern Atlantic as the twenty-eighth named storm of 2005, stretching the record Atlantic hurricane season into year-end."
    },
    {
      year: "2015",
      title: "Shenzhen Opens Futian Underground High Speed Railway Complex",
      text: "Shenzhen opens underground Futian railway station on the Guangzhou-Shenzhen-Hong Kong express corridor as Asia's largest subterranean high-speed rail complex."
    },
    {
      year: "2019",
      title: "Mariah Carey Tops Billboard Hot 100 Across Four Separate Decades",
      text: "Mariah Carey's All I Want for Christmas Is You holds number one on the Billboard Hot 100 chart dated into 2020, spanning four distinct decades atop the tally."
    }
  ],
  weddings: [
    {
      year: "1918",
      text: "Future Chicago crime boss Al Capone marries Mae Josephine Coughlin inside a quiet parish ceremony in Brooklyn, New York weeks after their son is born."
    },
    {
      year: "1953",
      text: "Woolworth heiress Barbara Hutton exchanges wedding vows with Dominican diplomat Porfirio Rubirosa in Manhattan before separating less than two months later."
    },
    {
      year: "1999",
      text: "Spanish pop singer Alejandro Sanz marries Mexican model and actress Jaydy Michel during a traditional ceremonial wedding held on the island of Bali."
    },
    {
      year: "2002",
      text: "Curb Your Enthusiasm actress Cheryl Hines weds talent manager Paul Young in a private winter ceremony after years working in Los Angeles comedy circles."
    },
    {
      year: "2006",
      text: "Actor Bradley Cooper marries actress Jennifer Esposito during a quiet intimate ceremony in the south of France near the close of the year."
    }
  ],
  divorces: [
    {
      year: "2008",
      text: "Michelle Schrenker files for divorce in Indiana from indicted financial advisor Marcus Schrenker days before his staged airplane disappearance across Florida."
    },
    {
      year: "2011",
      text: "Comedian Russell Brand files divorce papers in Los Angeles ending his fourteen-month marriage to pop singer Katy Perry due to irreconcilable differences."
    },
    {
      year: "2014",
      text: "Model Sonni Pacheco files for divorce from actor Jeremy Renner in California court after less than a year of marriage following their daughter's birth."
    },
    {
      year: "2024",
      text: "Film stars Angelina Jolie and Brad Pitt sign off on final divorce settlement papers in Los Angeles to end their eight-year legal split."
    },
    {
      year: "2025",
      text: "Social media creator Kristy Scott files for divorce from husband Desmond Scott in Harris County after eleven years of marriage."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Rudyard Kipling",
        year: "1865 - 1936",
        description: "Nobel-winning British writer behind The Jungle Book and Kim.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Rudyard_Kipling_%28portrait%29.jpg/500px-Rudyard_Kipling_%28portrait%29.jpg",
        article: dec30BirthdaysArticles.dec30_bday_rudyard_kipling
      },
      {
        name: "Romain Rolland",
        year: "1866 - 1944",
        description: "French pacifist novelist and 1915 Nobel Literature laureate.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Romain_Rolland_de_face_au_balcon%2C_Meurisse%2C_1914_retouche.jpg/500px-Romain_Rolland_de_face_au_balcon%2C_Meurisse%2C_1914_retouche.jpg",
        article: dec30DeathsArticles.dec30_death_romain_rolland
      }
    ],
    scientists: [
      {
        name: "Robert Boyle",
        year: "1627 - 1691",
        description: "Pioneer of experimental chemistry and formulator of Boyle's Law.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Robert_Boyle_by_Johann_Kerseboom.jpg/500px-Robert_Boyle_by_Johann_Kerseboom.jpg",
        article: dec30DeathsArticles.dec30_death_robert_boyle
      },
      {
        name: "Rita Levi-Montalcini",
        year: "1909 - 2012",
        description: "Nobel neurobiologist who discovered Nerve Growth Factor.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Rita_Levi-Montalcini_%281986%29.png/500px-Rita_Levi-Montalcini_%281986%29.png",
        article: dec30DeathsArticles.dec30_death_rita_levi_montalcini
      }
    ],
    revolutionaries: [],
    kings: [],
    inventors: [],
    notable: [
      {
        name: "Simon Guggenheim",
        year: "1867 - 1941",
        description: "U.S. Senator and founder of the Guggenheim Fellowships.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Simon_Guggenheim_cph.3a02257.jpg/500px-Simon_Guggenheim_cph.3a02257.jpg",
        article: dec30BirthdaysArticles.dec30_bday_simon_guggenheim
      },
      {
        name: "Carol Reed",
        year: "1906 - 1976",
        description: "British director behind The Third Man and Oliver!.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Fillmregisseur_Carol_Reed_%28van_de_film_The_Third_Man%29_in_Amsterdam%2C_Bestanddeelnr_903-7970_%28cropped%29.png/500px-Fillmregisseur_Carol_Reed_%28van_de_film_The_Third_Man%29_in_Amsterdam%2C_Bestanddeelnr_903-7970_%28cropped%29.png",
        article: dec30BirthdaysArticles.dec30_bday_carol_reed
      },
      {
        name: "Bo Diddley",
        year: "1928 - 2008",
        description: "Rock and Roll pioneer behind the signature Bo Diddley beat.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Bo_Diddley_%281957_publicity_portrait%29.jpg/500px-Bo_Diddley_%281957_publicity_portrait%29.jpg",
        article: dec30BirthdaysArticles.dec30_bday_bo_diddley
      },
      {
        name: "Michael Nesmith",
        year: "1942 - 2021",
        description: "Monkees songwriter, country-rock innovator, and video pioneer.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/The_Monkees_1966_-_Nesmith.JPG/500px-The_Monkees_1966_-_Nesmith.JPG",
        article: dec30BirthdaysArticles.dec30_bday_michael_nesmith
      },
      {
        name: "Davy Jones",
        year: "1945 - 2012",
        description: "Broadway Tony nominee and Monkees singer of Daydream Believer.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/The_Monkees_1966_-_Jones.JPG/500px-The_Monkees_1966_-_Jones.JPG",
        article: dec30BirthdaysArticles.dec30_bday_davy_jones
      },
      {
        name: "Artie Shaw",
        year: "1910 - 2004",
        description: "Swing Era clarinet virtuoso behind Begin the Beguine.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Artie_Shaw_%28Gottlieb_07773%29.jpg/500px-Artie_Shaw_%28Gottlieb_07773%29.jpg",
        article: dec30DeathsArticles.dec30_death_artie_shaw
      },
      {
        name: "Barbara Walters",
        year: "1929 - 2022",
        description: "Trailblazing network news anchor and creator of The View.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Barbara_Walters_Lynn_Gilbert.jpg/500px-Barbara_Walters_Lynn_Gilbert.jpg",
        article: dec30DeathsArticles.dec30_death_barbara_walters
      },
      {
        name: "Tom Wilkinson",
        year: "1948 - 2023",
        description: "Oscar-nominated English actor of The Full Monty and Michael Clayton.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/65/Tom_Wilkinson.jpg",
        article: dec30DeathsArticles.dec30_death_tom_wilkinson
      }
    ]
  },
  quote: {
    text: "Be the change that you wish to see in the world.",
    author: "Mahatma Gandhi"
  },
  quotes: [
    {
      text: "Be the change that you wish to see in the world.",
      author: "Mahatma Gandhi"
    },
    {
      text: "The future belongs to those who believe in the beauty of their dreams.",
      author: "Eleanor Roosevelt"
    },
    {
      text: "Keep your eyes on the stars, and your feet on the ground.",
      author: "Theodore Roosevelt"
    },
    {
      text: "The best way to predict the future is to invent it.",
      author: "Alan Kay"
    }
  ],
  trending: [
    "Iroquois Theatre 1903",
    "Soviet Union 1922",
    "Gadsden Purchase 1853",
    "Gretzky 50 in 39",
    "LeBron James 1984"
  ],
  didYouKnow: {
    year: "1941",
    text: "Addressing the Canadian Parliament in Ottawa during World War II, British Prime Minister Winston Churchill mocked defeated French generals who predicted Britain would soon have her neck wrung like a chicken. He brought the chamber to roaring cheers with four sharp words: Some chicken, some neck!"
  },
  funFact: {
    year: "1879",
    text: "Gilbert and Sullivan staged the world copyright premiere of The Pirates of Penzance inside a tiny Devon seaside hall in Paignton just twenty-four hours before its Broadway debut. Traveling actors wore rented costumes while clutching handwritten scripts to secure British stage rights in time."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1865 - 1936",
        name: "Rudyard Kipling",
        description: "Author of The Jungle Book",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Rudyard_Kipling_%28portrait%29.jpg/500px-Rudyard_Kipling_%28portrait%29.jpg",
        article: dec30BirthdaysArticles.dec30_bday_rudyard_kipling
      },
      {
        year: "1867 - 1941",
        name: "Simon Guggenheim",
        description: "Guggenheim Fellowships founder",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Simon_Guggenheim_cph.3a02257.jpg/500px-Simon_Guggenheim_cph.3a02257.jpg",
        article: dec30BirthdaysArticles.dec30_bday_simon_guggenheim
      },
      {
        year: "1906 - 1976",
        name: "Carol Reed",
        description: "Oscar-winning Third Man director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Fillmregisseur_Carol_Reed_%28van_de_film_The_Third_Man%29_in_Amsterdam%2C_Bestanddeelnr_903-7970_%28cropped%29.png/500px-Fillmregisseur_Carol_Reed_%28van_de_film_The_Third_Man%29_in_Amsterdam%2C_Bestanddeelnr_903-7970_%28cropped%29.png",
        article: dec30BirthdaysArticles.dec30_bday_carol_reed
      },
      {
        year: "1928 - 2008",
        name: "Bo Diddley",
        description: "Rock rhythm pioneer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Bo_Diddley_%281957_publicity_portrait%29.jpg/500px-Bo_Diddley_%281957_publicity_portrait%29.jpg",
        article: dec30BirthdaysArticles.dec30_bday_bo_diddley
      },
      {
        year: "1942 - 2021",
        name: "Michael Nesmith",
        description: "Monkees guitarist and producer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/The_Monkees_1966_-_Nesmith.JPG/500px-The_Monkees_1966_-_Nesmith.JPG",
        article: dec30BirthdaysArticles.dec30_bday_michael_nesmith
      },
      {
        year: "1945 - 2012",
        name: "Davy Jones",
        description: "Lead singer of The Monkees",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/The_Monkees_1966_-_Jones.JPG/500px-The_Monkees_1966_-_Jones.JPG",
        article: dec30BirthdaysArticles.dec30_bday_davy_jones
      }
    ],
    historicalFact: {
      text: "Byzantine Emperor Justinian I puts the revised second edition of the Code of Justinian into legal force in Constantinople, creating the foundation for civil law systems across Europe.",
      year: "534"
    },
    todaysStars: [
      {
        year: "1935",
        name: "Sandy Koufax",
        description: "Hall of Fame Dodgers pitcher",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Sandy_Koufax.jpg/500px-Sandy_Koufax.jpg",
        article: dec30CelebritiesArticles.dec30_celeb_sandy_koufax
      },
      {
        year: "1946",
        name: "Patti Smith",
        description: "Horses singer and poet",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Patti_Smith_at_the_81st_Venice_International_Film_Festival_in_2024.jpg/500px-Patti_Smith_at_the_81st_Venice_International_Film_Festival_in_2024.jpg",
        article: dec30CelebritiesArticles.dec30_celeb_patti_smith
      },
      {
        year: "1959",
        name: "Tracey Ullman",
        description: "Seven-time Emmy comedian",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/TraceyUllman-TIFF2025-01-Cropped.png/500px-TraceyUllman-TIFF2025-01-Cropped.png",
        article: dec30CelebritiesArticles.dec30_celeb_tracey_ullman
      },
      {
        year: "1975",
        name: "Tiger Woods",
        description: "15-time major golf champion",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/President_Donald_Trump_hosts_a_reception_honoring_Black_History_Month_%2854341713089%29_%28cropped%29.jpg/500px-President_Donald_Trump_hosts_a_reception_honoring_Black_History_Month_%2854341713089%29_%28cropped%29.jpg",
        article: dec30CelebritiesArticles.dec30_celeb_tiger_woods
      },
      {
        year: "1984",
        name: "LeBron James",
        description: "NBA all-time scoring leader",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/LeBron_James%2C_Olympic_Games_2024_%28cropped%29.jpg/500px-LeBron_James%2C_Olympic_Games_2024_%28cropped%29.jpg",
        article: dec30CelebritiesArticles.dec30_celeb_lebron_james
      },
      {
        year: "1986",
        name: "Ellie Goulding",
        description: "Four-time UK #1 album star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b2/%D0%A3%D1%87%D0%B0%D1%81%D1%82%D1%8C_%D0%9F%D1%80%D0%B5%D0%B7%D0%B8%D0%B4%D0%B5%D0%BD%D1%82%D0%B0_%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D0%B8_%D1%83_%D0%B4%D1%80%D1%83%D0%B3%D0%BE%D0%BC%D1%83_%D0%A1%D0%B0%D0%BC%D1%96%D1%82%D1%96_%D0%BF%D0%B5%D1%80%D1%88%D0%B8%D1%85_%D0%BB%D0%B5%D0%B4%D1%96_%D1%82%D0%B0_%D0%B4%D0%B6%D0%B5%D0%BD%D1%82%D0%BB%D1%8C%D0%BC%D0%B5%D0%BD%D1%96%D0%B2_95_%28cropped%29_%28cropped%29.jpg",
        article: dec30CelebritiesArticles.dec30_celeb_ellie_goulding
      }
    ],
    inventionArchive: [
      {
        year: "1775",
        text: "English horologist John Arnold secures his influential marine chronometer patent, improving helical balance springs and temperature compensation for open-ocean navigation."
      },
      {
        year: "1913",
        text: "American physicist William David Coolidge patents ductile tungsten wire technology at General Electric, transforming durable electric light bulbs and X-ray tubes."
      },
      {
        year: "1924",
        text: "Astronomer Edwin Hubble announces Cepheid variable star measurements inside the Andromeda nebula, proving separate galaxies exist far beyond our Milky Way."
      },
      {
        year: "1953",
        text: "Radio Corporation of America ships its first commercial CT-100 color television receivers to dealers across the United States weeks after FCC color approval."
      },
      {
        year: "2012",
        text: "Beijing completes the full 57-kilometer underground loop of Subway Line 10, creating one of the busiest continuous circular metro corridors on Earth."
      },
      {
        year: "2024",
        text: "India's PSLV-C60 rocket lifts off from Sriharikota carrying twin SpaDeX spacecraft designed to test autonomous orbital rendezvous and docking in low Earth orbit."
      }
    ],
    historicalRecords: [
      {
        year: "1902",
        text: "British explorers Robert Falcon Scott, Ernest Shackleton, and Edward Wilson reach 82 degrees 17 minutes south latitude, setting a new Farthest South record."
      },
      {
        year: "1990",
        text: "Orlando Magic guard Scott Skiles hands out thirty assists in a 155-116 victory over Denver, setting the all-time NBA single-game assist record."
      },
      {
        year: "2005",
        text: "Tropical Storm Zeta forms over the eastern Atlantic as the twenty-eighth named storm of 2005, stretching the record Atlantic hurricane season into year-end."
      },
      {
        year: "2015",
        text: "Shenzhen opens underground Futian railway station on the Guangzhou-Shenzhen-Hong Kong express corridor as Asia's largest subterranean high-speed rail complex."
      },
      {
        year: "2019",
        text: "Mariah Carey's All I Want for Christmas Is You holds number one on the Billboard Hot 100 chart dated into 2020, spanning four distinct decades atop the tally."
      }
    ]
  }
};
