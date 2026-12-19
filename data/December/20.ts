import { DayData } from "../../types";
import { dec20EventsArticles } from "./dec20/eventsArticles";
import { dec20FirstTimeArticles } from "./dec20/firstTimeArticles";
import { dec20WarArticles } from "./dec20/warArticles";
import { dec20FilmArticles } from "./dec20/filmArticles";
import { dec20CrimesArticles } from "./dec20/crimesArticles";
import { dec20MusicArticles } from "./dec20/musicArticles";
import { dec20SportArticles } from "./dec20/sportArticles";
import { dec20BirthdaysArticles } from "./dec20/birthdaysArticles";
import { dec20CelebritiesArticles } from "./dec20/celebritiesArticles";
import { dec20DeathsArticles } from "./dec20/deathsArticles";

export const December20Data: DayData = {
  date: "December 20",
  headline: "Louisiana Purchase Transfer, Macau Handover, and It's a Wonderful Life",
  events: [
    {
      id: "dec20_1",
      year: "1803",
      title: "Officials Sign Louisiana Purchase Transfer in New Orleans",
      imageLabel: "Louisiana Purchase Transfer in New Orleans",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/11/Handover_ceremony_of_Lousiana.jpg",
      featuredImage: {
        title: "Louisiana Purchase Transfer in New Orleans",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/11/Handover_ceremony_of_Lousiana.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Louisiana_Purchase",
        credit: "Wikimedia Commons"
      },
      text: "Officials from France and the United States sign transfer documents in New Orleans and place the vast Louisiana Purchase territory under American civil authority.\n[FEATURED_IMAGE]\nTitle: Louisiana Purchase Transfer in New Orleans\nImage URL: https://upload.wikimedia.org/wikipedia/commons/1/11/Handover_ceremony_of_Lousiana.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Louisiana_Purchase\n[/FEATURED_IMAGE]",
      article: dec20EventsArticles.dec20_1_louisiana_purchase_transfer_1803
    },
    {
      id: "dec20_2",
      year: "1192",
      title: "Duke Leopold V Arrests King Richard I Near Vienna",
      text: "Duke Leopold V of Austria arrests King Richard I of England near Vienna after the monarch travels home in disguise from the Third Crusade through hostile territory.",
      article: dec20EventsArticles.dec20_2_richard_lionheart_captured_1192
    },
    {
      id: "dec20_3",
      year: "1987",
      title: "Ferry Dona Paz Sinks After Collision in Tablas Strait",
      text: "Passenger ferry Dona Paz collides with oil tanker Vector in the Tablas Strait of the Philippines and sinks in one of peacetime history's deadliest maritime disasters.",
      article: dec20EventsArticles.dec20_3_dona_paz_maritime_disaster_1987
    },
    {
      id: "dec20_4",
      year: "1999",
      title: "Portugal Transfers Sovereignty Over Macau Back to China",
      text: "Portugal formally transfers sovereignty over Macau back to China at midnight in a handover ceremony that closes more than four centuries of European rule in East Asia.",
      article: dec20EventsArticles.dec20_4_macau_handover_china_1999
    },
    {
      id: "dec20_5",
      year: "2015",
      title: "Spain General Election Breaks Two-Party Political Dominance",
      text: "Spain holds a national parliamentary election that breaks decades of two-party dominance as challenger parties Podemos and Ciudadanos win major blocs of seats in Madrid.",
      article: dec20EventsArticles.dec20_5_spain_general_election_2015
    },
    {
      id: "dec20_6",
      year: "2016",
      title: "UN Security Council Passes Resolution Against Human Trafficking",
      text: "United Nations Security Council members unanimously pass Resolution 2331 to condemn human trafficking by armed groups and urge global action against wartime captivity.",
      article: dec20EventsArticles.dec20_6_un_resolution_2331_trafficking_2016
    }
  ],
  firstTimeEver: [
    {
      id: "dec20_fte_1",
      year: "1606",
      title: "Virginia Company Fleet Sails From London for Jamestown",
      text: "Three Virginia Company vessels depart London under Captain Christopher Newport to plant England's first lasting North American colony on the banks of the James River.",
      article: dec20FirstTimeArticles.dec20_fte_1_jamestown_expedition_1606
    },
    {
      id: "dec20_fte_2",
      year: "1777",
      title: "Morocco Becomes First Nation to Recognize United States",
      text: "Sultan Mohammed III opens Moroccan ports to United States merchant ships and makes Morocco the first sovereign nation on Earth to recognize American independence.",
      article: dec20FirstTimeArticles.dec20_fte_2_morocco_recognizes_us_1777
    },
    {
      id: "dec20_fte_3",
      year: "1848",
      title: "Louis-Napoleon Bonaparte Inaugurated as First French President",
      text: "Lawmakers in Paris inaugurate Louis-Napoleon Bonaparte as the first elected president of France after his sweeping popular victory under the Second Republic.",
      article: dec20FirstTimeArticles.dec20_fte_3_louis_napoleon_president_1848
    },
    {
      id: "dec20_fte_4",
      year: "1860",
      title: "South Carolina Adopts First Ordinance of Secession",
      text: "Delegates meeting in Charleston adopt South Carolina's Ordinance of Secession, making the state the first to declare withdrawal from the American Union.",
      article: dec20FirstTimeArticles.dec20_fte_4_south_carolina_secession_1860
    },
    {
      id: "dec20_fte_5",
      year: "2002",
      title: "J-PHONE Launches Commercial 3G Network in Tokyo",
      text: "Japanese mobile carrier J-PHONE switches on its commercial third-generation W-CDMA network in Tokyo, introducing high-speed mobile data service to early consumers.",
      article: dec20FirstTimeArticles.dec20_fte_5_jphone_commercial_3g_2002
    },
    {
      id: "dec20_fte_6",
      year: "2013",
      title: "China Launches Bolivia's First Telecommunications Satellite",
      text: "A Long March rocket lifts off from Xichang carrying Tupac Katari 1 into orbit, giving Bolivia its first communications satellite.",
      article: dec20FirstTimeArticles.dec20_fte_6_bolivia_tupac_katari_satellite_2013
    }
  ],
  war: [
    {
      id: "dec20_war_1",
      year: "69",
      title: "Flavian Legions Topple Emperor Vitellius Inside Rome",
      text: "Forces loyal to Vespasian storm Rome during the Year of the Four Emperors, capturing and executing Emperor Vitellius to establish the Flavian dynasty.",
      article: dec20WarArticles.dec20_war_1_vitellius_overthrown_69
    },
    {
      id: "dec20_war_2",
      year: "1305",
      title: "Malik Kafur Defeats Chagatai Mongols Near Amroha",
      text: "Delhi Sultanate general Malik Kafur crushes invading Chagatai Mongol horsemen near Amroha in northern India, halting Mongol raids across the Doab plains.",
      article: dec20WarArticles.dec20_war_2_battle_amroha_1305
    },
    {
      id: "dec20_war_3",
      year: "1852",
      title: "Basotho Warriors Repulse British Troops at Battle of Berea",
      text: "Basotho warriors under King Moshoeshoe I repel British forces led by George Cathcart at the Battle of Berea, defending Highland sovereignty through strength and diplomacy.",
      article: dec20WarArticles.dec20_war_3_battle_of_berea_1852
    },
    {
      id: "dec20_war_4",
      year: "1941",
      title: "Flying Tigers Score First Combat Victory Over Kunming",
      text: "American Volunteer Group pilots of the Flying Tigers intercept Japanese bombers approaching Kunming, China, shooting down several attackers in their first air battle.",
      article: dec20WarArticles.dec20_war_4_flying_tigers_kunming_1941
    },
    {
      id: "dec20_war_5",
      year: "1989",
      title: "United States Launches Operation Just Cause in Panama",
      text: "United States military forces launch Operation Just Cause across Panama before dawn to capture ruler Manuel Noriega and secure the Panama Canal Zone.",
      article: dec20WarArticles.dec20_war_5_operation_just_cause_1989
    },
    {
      id: "dec20_war_6",
      year: "2019",
      title: "United States Establishes Space Force Military Branch",
      text: "President Donald Trump signs the defense authorization act establishing the United States Space Force as the first new independent armed service branch since 1947.",
      article: dec20WarArticles.dec20_war_6_us_space_force_established_2019
    }
  ],
  film: [
    {
      id: "dec20_film_1",
      year: "1946",
      title: "Frank Capra's Classic It's a Wonderful Life Premieres",
      text: "Frank Capra's holiday drama It's a Wonderful Life premieres in New York City starring James Stewart as George Bailey and Donna Reed as Mary Hatch.",
      article: dec20FilmArticles.dec20_film_1_its_a_wonderful_life_1946
    },
    {
      id: "dec20_film_2",
      year: "1996",
      title: "Wes Craven's Slasher Hit Scream Opens in Theaters",
      text: "Director Wes Craven and writer Kevin Williamson reinvent modern horror as Scream opens across North American cinemas starring Neve Campbell and Courteney Cox.",
      article: dec20FilmArticles.dec20_film_2_scream_1996
    },
    {
      id: "dec20_film_3",
      year: "2006",
      title: "Sylvester Stallone Returns in Boxing Drama Rocky Balboa",
      text: "Sylvester Stallone writes, directs, and stars in Rocky Balboa, bringing the aging Philadelphia heavyweight back into the ring thirty years after the original film.",
      article: dec20FilmArticles.dec20_film_3_rocky_balboa_2006
    },
    {
      id: "dec20_film_4",
      year: "2017",
      title: "The Greatest Showman and Jumanji Sequel Open Wide",
      text: "Movie musicals and adventure dominate holiday box offices as Hugh Jackman's The Greatest Showman and Dwayne Johnson's Jumanji: Welcome to the Jungle open simultaneously.",
      article: dec20FilmArticles.dec20_film_4_greatest_showman_jumanji_2017
    },
    {
      id: "dec20_film_5",
      year: "2023",
      title: "Bradley Cooper's Leonard Bernstein Biopic Maestro Releases",
      text: "Bradley Cooper's biographical drama Maestro debuts on streaming worldwide, chronicling conductor Leonard Bernstein's life and marriage alongside Carey Mulligan.",
      article: dec20FilmArticles.dec20_film_5_maestro_2023
    }
  ],
  crimes: [
    {
      id: "dec20_crime_1",
      year: "1924",
      title: "Adolf Hitler Released on Parole From Landsberg Prison",
      text: "Bavarian authorities release Adolf Hitler on parole from Landsberg Prison after he serves just over eight months of a five-year treason sentence for the Beer Hall Putsch.",
      article: dec20CrimesArticles.dec20_crime_1_hitler_paroled_landsberg_1924
    },
    {
      id: "dec20_crime_2",
      year: "1968",
      title: "Zodiac Killer Strikes Victims at Lake Herman Road",
      text: "An unidentified gunman fatally shoots teenagers Betty Lou Jensen and David Faraday near Benicia, California, in the first confirmed attack by the Zodiac Killer.",
      article: dec20CrimesArticles.dec20_crime_2_zodiac_lake_herman_road_1968
    },
    {
      id: "dec20_crime_3",
      year: "2004",
      title: "Robbers Seize Record Sum in Northern Bank Heist in Belfast",
      text: "Armed raiders abduct bank executives' families in Northern Ireland and empty 26.5 million pounds from Northern Bank's Belfast headquarters in Britain's largest cash heist.",
      article: dec20CrimesArticles.dec20_crime_3_northern_bank_robbery_2004
    },
    {
      id: "dec20_crime_4",
      year: "2007",
      title: "Thieves Steal Picasso and Portinari Works in Sao Paulo",
      text: "Burglars break into the Sao Paulo Museum of Art before dawn and escape in three minutes with Pablo Picasso's Portrait of Suzanne Bloch and a Candido Portinari canvas.",
      article: dec20CrimesArticles.dec20_crime_4_masp_art_theft_2007
    },
    {
      id: "dec20_crime_5",
      year: "2021",
      title: "Egyptian Court Sentences Activist Alaa Abd El-Fattah",
      text: "An Egyptian emergency court sentences pro-democracy writer Alaa Abd El-Fattah to five years in prison over spreading false news, drawing wide international outcry.",
      article: dec20CrimesArticles.dec20_crime_5_alaa_abd_el_fattah_sentenced_2021
    }
  ],
  music: [
    {
      id: "dec20_music_1",
      year: "1969",
      title: "Peter, Paul and Mary Reach Number One With Leaving on a Jet Plane",
      text: "Folk trio Peter, Paul and Mary climb to number one on the Billboard Hot 100 with John Denver's ballad \"Leaving on a Jet Plane,\" their sole chart-topping single.",
      article: dec20MusicArticles.dec20_music_1_leaving_on_a_jet_plane_1969
    },
    {
      id: "dec20_music_2",
      year: "1971",
      title: "George Harrison Releases The Concert for Bangladesh Album",
      text: "Apple Records releases the triple live album The Concert for Bangladesh, capturing George Harrison, Bob Dylan, Eric Clapton, and Ravi Shankar's historic charity show.",
      article: dec20MusicArticles.dec20_music_2_concert_for_bangladesh_album_1971
    },
    {
      id: "dec20_music_3",
      year: "1986",
      title: "The Bangles Top Billboard Hot 100 With Walk Like an Egyptian",
      text: "Los Angeles pop-rock quartet The Bangles hit number one on the Billboard Hot 100 with \"Walk Like an Egyptian,\" capping 1986 with a worldwide dance craze.",
      article: dec20MusicArticles.dec20_music_3_walk_like_an_egyptian_1986
    },
    {
      id: "dec20_music_4",
      year: "2011",
      title: "Our Lady Peace Releases Single Heavyweight Ahead of Curve",
      text: "Canadian alternative rock band Our Lady Peace issues \"Heavyweight\" as the lead single for their eighth studio album Curve.",
      article: dec20MusicArticles.dec20_music_4_our_lady_peace_heavyweight_2011
    },
    {
      id: "dec20_music_5",
      year: "2018",
      title: "K-Pop Group Seventeen Drops High-Energy Single Getting Closer",
      text: "South Korean boy band Seventeen unveils the dynamic performance single \"Getting Closer\" ahead of their sixth extended play You Made My Dawn.",
      article: dec20MusicArticles.dec20_music_5_seventeen_getting_closer_2018
    }
  ],
  sport: [
    {
      id: "dec20_sport_1",
      year: "1966",
      title: "NBA Awards Expansion Franchise to Seattle SuperSonics",
      text: "The National Basketball Association awards an expansion franchise to Sam Schulman and Eugene Klein in Seattle, creating the Seattle SuperSonics.",
      article: dec20SportArticles.dec20_sport_1_seattle_supersonics_franchise_1966
    },
    {
      id: "dec20_sport_2",
      year: "1983",
      title: "Guy Lafleur Scores 500th Career NHL Goal for Montreal",
      text: "Montreal Canadiens forward Guy Lafleur scores his 500th career NHL goal against the New Jersey Devils, becoming the tenth player in league history to reach the milestone.",
      article: dec20SportArticles.dec20_sport_2_guy_lafleur_500_goals_1983
    },
    {
      id: "dec20_sport_3",
      year: "2003",
      title: "Saint John's Beats Mount Union in Division III Stagg Bowl",
      text: "Saint John's University upsets Mount Union 24-6 in Salem, Virginia, snapping the Purple Raiders' fifty-five-game winning streak to capture the Division III national title.",
      article: dec20SportArticles.dec20_sport_3_saint_johns_stagg_bowl_2003
    },
    {
      id: "dec20_sport_4",
      year: "2005",
      title: "Kobe Bryant Outscores Entire Dallas Mavericks Team With 62",
      text: "Los Angeles Lakers guard Kobe Bryant pours in sixty-two points through just three quarters at Staples Center, single-handedly outscoring the Dallas Mavericks 62-61 before sitting out the fourth.",
      article: dec20SportArticles.dec20_sport_4_kobe_bryant_62_points_2005
    },
    {
      id: "dec20_sport_5",
      year: "2008",
      title: "Baltimore Ravens Defeat Dallas in Final Texas Stadium Game",
      text: "The Baltimore Ravens spoil the Dallas Cowboys' farewell to Irving with a 33-24 victory fueled by two late defensive-minded long touchdown runs in the final NFL game at Texas Stadium.",
      article: dec20SportArticles.dec20_sport_5_final_game_texas_stadium_2008
    }
  ],
  birthdays: [
    {
      year: "1629 — 1684",
      name: "Pieter de Hooch",
      description: "Dutch Golden Age genre painter celebrated for luminous Delft courtyard scenes and quiet domestic interiors.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Angebliche_zelfportret_van_de_schilder_Pieter_de_Hooch%2C_Rijksmuseum_SK-A-181.jpg/500px-Angebliche_zelfportret_van_de_schilder_Pieter_de_Hooch%2C_Rijksmuseum_SK-A-181.jpg",
      article: dec20BirthdaysArticles.dec20_bday_pieter_de_hooch
    },
    {
      year: "1838 — 1926",
      name: "Edwin Abbott Abbott",
      description: "English schoolmaster, theologian, and author of the mathematical satire Flatland: A Romance of Many Dimensions.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Abbott_older-medium.gif",
      article: dec20BirthdaysArticles.dec20_bday_edwin_abbott_abbott
    },
    {
      year: "1868 — 1938",
      name: "Harvey S. Firestone",
      description: "American industrialist who founded the Firestone Tire and Rubber Company and helped motorize modern transport.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Harvey_Samuel_Firestone_by_Underwood_c1910.jpeg/500px-Harvey_Samuel_Firestone_by_Underwood_c1910.jpeg",
      article: dec20BirthdaysArticles.dec20_bday_harvey_firestone
    },
    {
      year: "1881 — 1965",
      name: "Branch Rickey",
      description: "Hall of Fame Major League Baseball executive who signed Jackie Robinson to break baseball's color barrier and pioneered farm systems.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/47/Branch_Rickey_Cardinals.jpg",
      article: dec20BirthdaysArticles.dec20_bday_branch_rickey
    },
    {
      year: "1890 — 1967",
      name: "Jaroslav Heyrovsky",
      description: "Czech chemist awarded the 1959 Nobel Prize in Chemistry for discovering and developing polarographic analysis.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Heyrovsky_Jaroslav.jpg/500px-Heyrovsky_Jaroslav.jpg",
      article: dec20BirthdaysArticles.dec20_bday_jaroslav_heyrovsky
    },
    {
      year: "1927 — 2015",
      name: "Kim Young-sam",
      description: "South Korean pro-democracy leader who served as President from 1993 to 1998, ending decades of military-backed rule.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Kim_Young-sam_presidential_portrait_%28cropped%29.jpg/500px-Kim_Young-sam_presidential_portrait_%28cropped%29.jpg",
      article: dec20BirthdaysArticles.dec20_bday_kim_young_sam
    }
  ],
  celebrities: [
    {
      year: "1946",
      name: "Dick Wolf",
      description: "Emmy-winning American television creator and producer behind the Law & Order and Chicago franchises.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/DickWolfJan10.jpg/500px-DickWolfJan10.jpg",
      article: dec20CelebritiesArticles.dec20_celeb_dick_wolf
    },
    {
      year: "1948",
      name: "Alan Parsons",
      description: "British audio engineer, record producer, and leader of The Alan Parsons Project who engineered Pink Floyd's The Dark Side of the Moon.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Alan_Parsons_2017-05-19_ap0033cwo.jpg/500px-Alan_Parsons_2017-05-19_ap0033cwo.jpg",
      article: dec20CelebritiesArticles.dec20_celeb_alan_parsons
    },
    {
      year: "1954",
      name: "Sandra Cisneros",
      description: "MacArthur Fellow and Chicana novelist acclaimed worldwide for The House on Mango Street and Caramelo.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Sandra_Cisneros_by_Gage_Skidmore.jpg/500px-Sandra_Cisneros_by_Gage_Skidmore.jpg",
      article: dec20CelebritiesArticles.dec20_celeb_sandra_cisneros
    },
    {
      year: "1980",
      name: "Ashley Cole",
      description: "English left-back who won multiple Premier League titles with Arsenal and Chelsea plus the 2012 UEFA Champions League.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d5/ACole.JPG",
      article: dec20CelebritiesArticles.dec20_celeb_ashley_cole
    },
    {
      year: "1983",
      name: "Jonah Hill",
      description: "Two-time Academy Award-nominated American actor and filmmaker known for Superbad, Moneyball, and The Wolf of Wall Street.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Jonah_Hill-4939_%28cropped%29_%28cropped%29.jpg/500px-Jonah_Hill-4939_%28cropped%29_%28cropped%29.jpg",
      article: dec20CelebritiesArticles.dec20_celeb_jonah_hill
    },
    {
      year: "1998",
      name: "Kylian Mbappé",
      description: "French World Cup-winning forward and global football superstar celebrated for his pace and goalscoring prowess.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/500px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg",
      article: dec20CelebritiesArticles.dec20_celeb_kylian_mbappe
    }
  ],
  deaths: [
    {
      year: "1902 — 1968",
      name: "John Steinbeck",
      description: "Nobel Prize-winning American author of The Grapes of Wrath, Of Mice and Men, and East of Eden.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/John_Steinbeck_1939_%28cropped%29.jpg/500px-John_Steinbeck_1939_%28cropped%29.jpg",
      article: dec20DeathsArticles.dec20_death_john_steinbeck
    },
    {
      year: "1893 — 1971",
      name: "Roy O. Disney",
      description: "Co-founder and financial architect of Walt Disney Productions who oversaw the completion of Walt Disney World.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Roy_O._Disney_with_Company_at_Press_Conference.jpg",
      article: dec20DeathsArticles.dec20_death_roy_o_disney
    },
    {
      year: "1936 — 1973",
      name: "Bobby Darin",
      description: "Grammy-winning American pop, jazz, and rock singer behind \"Mack the Knife,\" \"Splish Splash,\" and \"Beyond the Sea.\"",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Bobby_Darin_1959.JPG/500px-Bobby_Darin_1959.JPG",
      article: dec20DeathsArticles.dec20_death_bobby_darin
    },
    {
      year: "1887 — 1982",
      name: "Arthur Rubinstein",
      description: "Polish-American classical concert pianist hailed as one of the finest twentieth-century interpreters of Chopin.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Arthur_Rubinstein.jpg/500px-Arthur_Rubinstein.jpg",
      article: dec20DeathsArticles.dec20_death_arthur_rubinstein
    },
    {
      year: "1934 — 1996",
      name: "Carl Sagan",
      description: "Planetary astronomer, Pulitzer Prize-winning author, and host of the landmark television series Cosmos.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/be/Carl_Sagan_Planetary_Society.JPG",
      article: dec20DeathsArticles.dec20_death_carl_sagan
    },
    {
      year: "1906 — 2001",
      name: "Léopold Sédar Senghor",
      description: "Renowned Francophone poet, Négritude philosopher, and the first President of independent Senegal.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/UNESCO_History%2C_Visite_de_S._Exc._M._L%C3%A9opold_Sedar_Senghor%2C_Pr%C3%A9sident_de_la_R%C3%A9publique_du_S%C3%A9n%C3%A9gal_-_UNESCO_-_PHOTO0000002688_0001_%28cropped%29.tiff/lossy-page1-500px-UNESCO_History%2C_Visite_de_S._Exc._M._L%C3%A9opold_Sedar_Senghor%2C_Pr%C3%A9sident_de_la_R%C3%A9publique_du_S%C3%A9n%C3%A9gal_-_UNESCO_-_PHOTO0000002688_0001_%28cropped%29.tiff.jpg",
      article: dec20DeathsArticles.dec20_death_leopold_sedar_senghor
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1902 — 1968",
      name: "John Steinbeck",
      description: "Nobel Prize-winning American author of The Grapes of Wrath, Of Mice and Men, and East of Eden.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/John_Steinbeck_1939_%28cropped%29.jpg/500px-John_Steinbeck_1939_%28cropped%29.jpg",
      article: dec20DeathsArticles.dec20_death_john_steinbeck
    },
    {
      year: "1893 — 1971",
      name: "Roy O. Disney",
      description: "Co-founder and financial architect of Walt Disney Productions who oversaw the completion of Walt Disney World.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Roy_O._Disney_with_Company_at_Press_Conference.jpg",
      article: dec20DeathsArticles.dec20_death_roy_o_disney
    },
    {
      year: "1936 — 1973",
      name: "Bobby Darin",
      description: "Grammy-winning American pop, jazz, and rock singer behind \"Mack the Knife,\" \"Splish Splash,\" and \"Beyond the Sea.\"",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Bobby_Darin_1959.JPG/500px-Bobby_Darin_1959.JPG",
      article: dec20DeathsArticles.dec20_death_bobby_darin
    },
    {
      year: "1887 — 1982",
      name: "Arthur Rubinstein",
      description: "Polish-American classical concert pianist hailed as one of the finest twentieth-century interpreters of Chopin.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Arthur_Rubinstein.jpg/500px-Arthur_Rubinstein.jpg",
      article: dec20DeathsArticles.dec20_death_arthur_rubinstein
    },
    {
      year: "1934 — 1996",
      name: "Carl Sagan",
      description: "Planetary astronomer, Pulitzer Prize-winning author, and host of the landmark television series Cosmos.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/be/Carl_Sagan_Planetary_Society.JPG",
      article: dec20DeathsArticles.dec20_death_carl_sagan
    },
    {
      year: "1906 — 2001",
      name: "Léopold Sédar Senghor",
      description: "Renowned Francophone poet, Négritude philosopher, and the first President of independent Senegal.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/UNESCO_History%2C_Visite_de_S._Exc._M._L%C3%A9opold_Sedar_Senghor%2C_Pr%C3%A9sident_de_la_R%C3%A9publique_du_S%C3%A9n%C3%A9gal_-_UNESCO_-_PHOTO0000002688_0001_%28cropped%29.tiff/lossy-page1-500px-UNESCO_History%2C_Visite_de_S._Exc._M._L%C3%A9opold_Sedar_Senghor%2C_Pr%C3%A9sident_de_la_R%C3%A9publique_du_S%C3%A9n%C3%A9gal_-_UNESCO_-_PHOTO0000002688_0001_%28cropped%29.tiff.jpg",
      article: dec20DeathsArticles.dec20_death_leopold_sedar_senghor
    }
  ],
  recordsBroken: [
    {
      year: "1981",
      title: "Doug Smail Scores Five-Second Fastest NHL Opening Goal",
      text: "Winnipeg Jets forward Doug Smail scores just five seconds after the opening face-off against the St. Louis Blues, tying the NHL record for the fastest goal to start a game."
    },
    {
      year: "2001",
      title: "Ley Hill School Pulls World's Longest Christmas Cracker",
      text: "Parents and pupils at Ley Hill School in Buckinghamshire build and pull a 63.1-meter-long Christmas cracker to enter the Guinness Book of World Records."
    },
    {
      year: "2022",
      title: "Baihetan Hydropower Station Connects Final Turbine to Grid",
      text: "China connects the sixteenth and final one-million-kilowatt turbine at the Baihetan Dam on the Jinsha River, completing the world's largest single-unit capacity hydro plant."
    },
    {
      year: "2024",
      title: "Turkish Airlines Sets Guinness Record for Most Countries Flown",
      text: "Guinness World Records certifies Turkish Airlines as flying to 120 countries over the preceding twelve months, establishing the global commercial aviation reach record."
    },
    {
      year: "2025",
      title: "Mariah Carey Reaches Record Twenty Weeks at Number One",
      text: "Mariah Carey's holiday classic \"All I Want for Christmas Is You\" spends its twentieth non-consecutive week atop the Billboard Hot 100, breaking the chart's all-time longevity record."
    }
  ],
  weddings: [
    {
      year: "1949",
      text: "Film actor Clark Gable marries British socialite and model Sylvia Ashley at a private ceremony in Santa Barbara, California."
    },
    {
      year: "1952",
      text: "Eighteen-year-old French actress Brigitte Bardot weds filmmaker Roger Vadim at Passy town hall in Paris before launching international stardom."
    },
    {
      year: "1959",
      text: "Iranian Shah Mohammad Reza Pahlavi marries architecture student Farah Diba inside the Marble Palace in Tehran."
    },
    {
      year: "1993",
      text: "Real estate developer Donald Trump marries actress Marla Maples in an opulent ceremony at New York's Plaza Hotel."
    },
    {
      year: "2015",
      text: "England footballer Frank Lampard marries Northern Irish television presenter Christine Bleakley in Knightsbridge, London."
    }
  ],
  divorces: [
    {
      year: "1961",
      text: "Former Korean War prisoner Claude Batchelor ends his marriage to Kyoko Araki in court proceedings following his return to civilian life."
    },
    {
      year: "1977",
      text: "American poet and translator David R. Slavitt divorces Lynn Nita Meyer after twenty-one years of marriage."
    },
    {
      year: "2007",
      text: "Actress Valerie Bertinelli and rock guitarist Eddie Van Halen finalize their divorce in Los Angeles after twenty-six years of marriage."
    },
    {
      year: "2016",
      text: "Australian singer-songwriter Sia Furler files for divorce from filmmaker Erik Anders Lang after two years of marriage."
    },
    {
      year: "2017",
      text: "Television actress Melissa Benoist finalizes divorce from actor Blake Jenner in California just over a year after filing court papers."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "John Steinbeck",
        year: "1902 — 1968",
        description: "Nobel laureate novelist of The Grapes of Wrath and Of Mice and Men.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/John_Steinbeck_1939_%28cropped%29.jpg/500px-John_Steinbeck_1939_%28cropped%29.jpg",
        article: dec20DeathsArticles.dec20_death_john_steinbeck
      },
      {
        name: "Edwin Abbott Abbott",
        year: "1838 — 1926",
        description: "English educator and author of the dimensional classic Flatland.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Abbott_older-medium.gif",
        article: dec20BirthdaysArticles.dec20_bday_edwin_abbott_abbott
      }
    ],
    scientists: [
      {
        name: "Carl Sagan",
        year: "1934 — 1996",
        description: "Astronomer, planetary scientist, and beloved creator of Cosmos.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/be/Carl_Sagan_Planetary_Society.JPG",
        article: dec20DeathsArticles.dec20_death_carl_sagan
      },
      {
        name: "Jaroslav Heyrovsky",
        year: "1890 — 1967",
        description: "Nobel Prize-winning Czech chemist who invented polarography.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Heyrovsky_Jaroslav.jpg/500px-Heyrovsky_Jaroslav.jpg",
        article: dec20BirthdaysArticles.dec20_bday_jaroslav_heyrovsky
      }
    ],
    revolutionaries: [
      {
        name: "Léopold Sédar Senghor",
        year: "1906 — 2001",
        description: "Poet, Négritude theorist, and Senegal's founding President.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/UNESCO_History%2C_Visite_de_S._Exc._M._L%C3%A9opold_Sedar_Senghor%2C_Pr%C3%A9sident_de_la_R%C3%A9publique_du_S%C3%A9n%C3%A9gal_-_UNESCO_-_PHOTO0000002688_0001_%28cropped%29.tiff/lossy-page1-500px-UNESCO_History%2C_Visite_de_S._Exc._M._L%C3%A9opold_Sedar_Senghor%2C_Pr%C3%A9sident_de_la_R%C3%A9publique_du_S%C3%A9n%C3%A9gal_-_UNESCO_-_PHOTO0000002688_0001_%28cropped%29.tiff.jpg",
        article: dec20DeathsArticles.dec20_death_leopold_sedar_senghor
      }
    ],
    kings: [],
    inventors: [
      {
        name: "Harvey S. Firestone",
        year: "1868 — 1938",
        description: "American tire pioneer and industrial leader of Firestone Rubber.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Harvey_Samuel_Firestone_by_Underwood_c1910.jpeg/500px-Harvey_Samuel_Firestone_by_Underwood_c1910.jpeg",
        article: dec20BirthdaysArticles.dec20_bday_harvey_firestone
      }
    ],
    notable: [
      {
        name: "Pieter de Hooch",
        year: "1629 — 1684",
        description: "Dutch Golden Age painter famed for Delft domestic scenes.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Angebliche_zelfportret_van_de_schilder_Pieter_de_Hooch%2C_Rijksmuseum_SK-A-181.jpg/500px-Angebliche_zelfportret_van_de_schilder_Pieter_de_Hooch%2C_Rijksmuseum_SK-A-181.jpg",
        article: dec20BirthdaysArticles.dec20_bday_pieter_de_hooch
      },
      {
        name: "Branch Rickey",
        year: "1881 — 1965",
        description: "Baseball executive who broke MLB's color line with Jackie Robinson.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/47/Branch_Rickey_Cardinals.jpg",
        article: dec20BirthdaysArticles.dec20_bday_branch_rickey
      },
      {
        name: "Kim Young-sam",
        year: "1927 — 2015",
        description: "South Korean democratic leader and President from 1993 to 1998.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Kim_Young-sam_presidential_portrait_%28cropped%29.jpg/500px-Kim_Young-sam_presidential_portrait_%28cropped%29.jpg",
        article: dec20BirthdaysArticles.dec20_bday_kim_young_sam
      },
      {
        name: "Roy O. Disney",
        year: "1893 — 1971",
        description: "Co-founder of Walt Disney Productions and business builder.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Roy_O._Disney_with_Company_at_Press_Conference.jpg",
        article: dec20DeathsArticles.dec20_death_roy_o_disney
      },
      {
        name: "Bobby Darin",
        year: "1936 — 1973",
        description: "Grammy-winning singer of \"Mack the Knife\" and \"Beyond the Sea.\"",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Bobby_Darin_1959.JPG/500px-Bobby_Darin_1959.JPG",
        article: dec20DeathsArticles.dec20_death_bobby_darin
      },
      {
        name: "Arthur Rubinstein",
        year: "1887 — 1982",
        description: "Celebrated Polish-American classical concert pianist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Arthur_Rubinstein.jpg/500px-Arthur_Rubinstein.jpg",
        article: dec20DeathsArticles.dec20_death_arthur_rubinstein
      }
    ]
  },
  quote: {
    text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
    author: "Marie Curie"
  },
  quotes: [
    {
      text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
      author: "Marie Curie"
    },
    {
      text: "Education is the most powerful weapon which you can use to change the world.",
      author: "Nelson Mandela"
    },
    {
      text: "You cannot cross the sea merely by standing and staring at the water.",
      author: "Rabindranath Tagore"
    },
    {
      text: "There is no greater agony than bearing an untold story inside you.",
      author: "Maya Angelou"
    }
  ],
  trending: [
    "Louisiana Purchase",
    "Macau Handover",
    "It's a Wonderful Life",
    "Carl Sagan",
    "Kylian Mbappé"
  ],
  didYouKnow: {
    year: "1977",
    text: "China publishes a sweeping second round of simplified Chinese characters aimed at raising national literacy, only to withdraw the entire reform eight years later after widespread public confusion."
  },
  funFact: {
    year: "1980",
    text: "NBC broadcasts the Miami Dolphins versus New York Jets NFL game completely without play-by-play announcers as an experimental broadcast, relying purely on stadium crowd noise and graphic overlays."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1629 — 1684",
        name: "Pieter de Hooch",
        description: "Dutch Golden Age painter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Angebliche_zelfportret_van_de_schilder_Pieter_de_Hooch%2C_Rijksmuseum_SK-A-181.jpg/500px-Angebliche_zelfportret_van_de_schilder_Pieter_de_Hooch%2C_Rijksmuseum_SK-A-181.jpg",
        article: dec20BirthdaysArticles.dec20_bday_pieter_de_hooch
      },
      {
        year: "1838 — 1926",
        name: "Edwin Abbott Abbott",
        description: "Author of Flatland",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Abbott_older-medium.gif",
        article: dec20BirthdaysArticles.dec20_bday_edwin_abbott_abbott
      },
      {
        year: "1868 — 1938",
        name: "Harvey S. Firestone",
        description: "Tire industry pioneer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Harvey_Samuel_Firestone_by_Underwood_c1910.jpeg/500px-Harvey_Samuel_Firestone_by_Underwood_c1910.jpeg",
        article: dec20BirthdaysArticles.dec20_bday_harvey_firestone
      },
      {
        year: "1881 — 1965",
        name: "Branch Rickey",
        description: "Hall of Fame MLB executive",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/47/Branch_Rickey_Cardinals.jpg",
        article: dec20BirthdaysArticles.dec20_bday_branch_rickey
      },
      {
        year: "1890 — 1967",
        name: "Jaroslav Heyrovsky",
        description: "Nobel laureate chemist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Heyrovsky_Jaroslav.jpg/500px-Heyrovsky_Jaroslav.jpg",
        article: dec20BirthdaysArticles.dec20_bday_jaroslav_heyrovsky
      },
      {
        year: "1927 — 2015",
        name: "Kim Young-sam",
        description: "South Korean President",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Kim_Young-sam_presidential_portrait_%28cropped%29.jpg/500px-Kim_Young-sam_presidential_portrait_%28cropped%29.jpg",
        article: dec20BirthdaysArticles.dec20_bday_kim_young_sam
      }
    ],
    historicalFact: {
      text: "British Home Secretary Gwilym Lloyd George announces that Cardiff has officially been designated the capital city of Wales.",
      year: "1955"
    },
    todaysStars: [
      {
        year: "1946",
        name: "Dick Wolf",
        description: "TV creator and producer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/DickWolfJan10.jpg/500px-DickWolfJan10.jpg",
        article: dec20CelebritiesArticles.dec20_celeb_dick_wolf
      },
      {
        year: "1948",
        name: "Alan Parsons",
        description: "Musician and audio engineer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Alan_Parsons_2017-05-19_ap0033cwo.jpg/500px-Alan_Parsons_2017-05-19_ap0033cwo.jpg",
        article: dec20CelebritiesArticles.dec20_celeb_alan_parsons
      },
      {
        year: "1954",
        name: "Sandra Cisneros",
        description: "American novelist and poet",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Sandra_Cisneros_by_Gage_Skidmore.jpg/500px-Sandra_Cisneros_by_Gage_Skidmore.jpg",
        article: dec20CelebritiesArticles.dec20_celeb_sandra_cisneros
      },
      {
        year: "1980",
        name: "Ashley Cole",
        description: "English footballer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d5/ACole.JPG",
        article: dec20CelebritiesArticles.dec20_celeb_ashley_cole
      },
      {
        year: "1983",
        name: "Jonah Hill",
        description: "American actor and director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Jonah_Hill-4939_%28cropped%29_%28cropped%29.jpg/500px-Jonah_Hill-4939_%28cropped%29_%28cropped%29.jpg",
        article: dec20CelebritiesArticles.dec20_celeb_jonah_hill
      },
      {
        year: "1998",
        name: "Kylian Mbappé",
        description: "French football forward",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/500px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg",
        article: dec20CelebritiesArticles.dec20_celeb_kylian_mbappe
      }
    ],
    inventionArchive: [
      {
        year: "1880",
        text: "Charles F. Brush demonstrates bright carbon-arc electric streetlamps illuminating a stretch of New York City's Broadway for the first time."
      },
      {
        year: "1892",
        text: "Inventors Alexander T. Brown and George F. Stillman receive an early U.S. patent for a detachable pneumatic rubber bicycle tire."
      },
      {
        year: "1951",
        text: "Scientists at Experimental Breeder Reactor I in Arco, Idaho, generate the world's first usable electric current from nuclear fission to light four bulbs."
      },
      {
        year: "2000",
        text: "Arianespace launches an Ariane 5 rocket during a night flight from French Guiana carrying commercial communications satellites and military payloads into geostationary orbit."
      },
      {
        year: "2009",
        text: "Hong Kong opens the cable-stayed Stonecutters Bridge across Rambler Channel, linking Tsing Yi and Stonecutters Island as an engineering showcase."
      },
      {
        year: "2014",
        text: "China inaugurates the Chengdu-Mianyang-Leshan intercity high-speed railway across Sichuan province, linking regional cities at 250 kilometers per hour."
      }
    ],
    historicalRecords: [
      {
        year: "1981",
        text: "Winnipeg Jets forward Doug Smail scores five seconds after the opening face-off against St. Louis, tying the NHL record for the fastest goal to start a game."
      },
      {
        year: "2001",
        text: "Parents and pupils at Ley Hill School in Buckinghamshire build and pull a 63.1-meter Christmas cracker to enter the Guinness Book of World Records."
      },
      {
        year: "2022",
        text: "China connects the sixteenth and final one-million-kilowatt turbine at the Baihetan Dam on the Jinsha River, completing the world's largest single-unit capacity hydro plant."
      },
      {
        year: "2024",
        text: "Guinness World Records certifies Turkish Airlines for flying to 120 countries over the past year, setting a global airline country-reach benchmark."
      },
      {
        year: "2025",
        text: "Mariah Carey's \"All I Want for Christmas Is You\" spends its twentieth non-consecutive week atop the Billboard Hot 100, setting the all-time chart longevity record."
      }
    ]
  }
};
