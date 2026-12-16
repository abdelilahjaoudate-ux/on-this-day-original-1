import { DayData } from "../../types";
import { dec17EventsArticles, dec17FirstTimeEverArticles } from "./dec17/mainAndFirstTimeArticles";
import { dec17WarArticles, dec17FilmArticles } from "./dec17/warAndFilmArticles";
import { dec17CrimesArticles, dec17MusicArticles, dec17SportArticles } from "./dec17/crimesMusicSportArticles";
import { dec17BirthdaysArticles, dec17CelebritiesArticles } from "./dec17/birthdaysAndCelebritiesArticles";
import { dec17DeathsArticles } from "./dec17/deathsArticles";

export const December17Data: DayData = {
  date: "December 17",
  headline: "Aztec Sun Stone, Nuclear Fission, and US-Cuba Diplomatic Thaw",
  events: [
    {
      id: "dec17_1",
      year: "1790",
      title: "Aztec Sun Stone Unearthed",
      imageLabel: "Aztec Sun Stone Unearthed",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Aztekischer_Kalenderstein.jpg/960px-Aztekischer_Kalenderstein.jpg",
      featuredImage: {
        title: "Aztec Sun Stone Unearthed",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Aztekischer_Kalenderstein.jpg/960px-Aztekischer_Kalenderstein.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Aztec_sun_stone",
        credit: "Wikimedia Commons"
      },
      text: "Excavation crews in Mexico City uncover the massive twenty-four-ton Aztec Sun Stone beneath the main plaza after centuries of burial following the Spanish conquest.\n[FEATURED_IMAGE]\nTitle: Aztec Sun Stone Unearthed\nImage URL: https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Aztekischer_Kalenderstein.jpg/960px-Aztekischer_Kalenderstein.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Aztec_sun_stone\n[/FEATURED_IMAGE]",
      article: dec17EventsArticles.dec17_1_aztec_sun_stone
    },
    {
      id: "dec17_2",
      year: "1297",
      title: "Myinsaing Brothers Depose King Kyawswa",
      text: "Three brothers from Myinsaing depose Burmese monarch Kyawswa in Upper Burma and dismantle over three centuries of unified Pagan Kingdom rule across the river valley.",
      article: dec17EventsArticles.dec17_2_myinsaing_kyawswa
    },
    {
      id: "dec17_3",
      year: "1938",
      title: "Hahn and Strassmann Split Uranium Nuclei",
      text: "Chemists Otto Hahn and Fritz Strassmann split uranium nuclei inside a Berlin laboratory to achieve nuclear fission and unlock atomic energy for the modern world.",
      article: dec17EventsArticles.dec17_3_nuclear_fission
    },
    {
      id: "dec17_4",
      year: "1943",
      title: "Roosevelt Signs Magnuson Act Repealing Exclusion",
      text: "President Franklin Roosevelt signs the Magnuson Act in Washington to repeal the Chinese Exclusion Act after six decades and let Chinese immigrants gain citizenship.",
      article: dec17EventsArticles.dec17_4_magnuson_act
    },
    {
      id: "dec17_5",
      year: "2005",
      title: "Farmers Clash With Police Outside Hong Kong WTO Talks",
      text: "Protesters led by South Korean farmers clash with riot police near Hong Kong's convention center during fierce demonstrations outside World Trade Organization talks.",
      article: dec17EventsArticles.dec17_5_hong_kong_wto_protests
    },
    {
      id: "dec17_6",
      year: "2014",
      title: "United States and Cuba Restore Diplomatic Ties",
      text: "Leaders in Washington and Havana simultaneously announce the restoration of United States and Cuban diplomatic relations after fifty-three years of Cold War rupture.",
      article: dec17EventsArticles.dec17_6_us_cuba_relations
    }
  ],
  firstTimeEver: [
    {
      id: "dec17_fte_1",
      year: "1777",
      title: "France Agrees to Recognize American Independence",
      text: "Royal ministers in Paris make France the first foreign nation to formally recognize United States independence and clear the path for a decisive transatlantic pact.",
      article: dec17FirstTimeEverArticles.dec17_fte_1_france_recognizes_us
    },
    {
      id: "dec17_fte_2",
      year: "1907",
      title: "Ugyen Wangchuck Crowned Bhutan's First Hereditary King",
      text: "Chieftains and Buddhist clergy crown Ugyen Wangchuck as Bhutan's first hereditary monarch at Punakha Dzong and unite the Himalayan kingdom under a single dynasty.",
      article: dec17FirstTimeEverArticles.dec17_fte_2_bhutan_wangchuck_dynasty
    },
    {
      id: "dec17_fte_3",
      year: "1945",
      title: "Kurdish National Flag Raised in Mahabad",
      text: "Residents in the Iranian city of Mahabad hoist the Kurdistan flag above a municipal building for the very first time ahead of their short-lived autonomous republic.",
      article: dec17FirstTimeEverArticles.dec17_fte_3_kurdistan_flag_mahabad
    },
    {
      id: "dec17_fte_4",
      year: "1957",
      title: "First Successful Atlas ICBM Test Flight",
      text: "Air Force launch crews at Cape Canaveral complete the first successful test flight of an American Atlas intercontinental ballistic missile over the Atlantic Ocean.",
      article: dec17FirstTimeEverArticles.dec17_fte_4_atlas_icbm_test
    },
    {
      id: "dec17_fte_5",
      year: "2003",
      title: "SpaceShipOne Achieves Private Supersonic Flight",
      text: "Test pilot Brian Binnie fires SpaceShipOne's hybrid rocket engine high above Mojave to achieve the first powered supersonic flight by a privately funded spacecraft.",
      article: dec17FirstTimeEverArticles.dec17_fte_5_spaceshipone_supersonic
    },
    {
      id: "dec17_fte_6",
      year: "2025",
      title: "Ariane 6 Launches First Galileo Navigation Satellites",
      text: "Arianespace launches an Ariane 6 rocket from French Guiana to deploy European Galileo navigation satellites into medium Earth orbit for the very first time.",
      article: dec17FirstTimeEverArticles.dec17_fte_6_ariane_6_galileo
    }
  ],
  war: [
    {
      id: "dec17_war_1",
      year: "546",
      title: "King Totila Enters Rome Through Asinarian Gate",
      text: "King Totila leads his Ostrogothic army through Rome's Asinarian Gate after a yearlong siege and plunders the imperial capital until the ancient city lies deserted.",
      article: dec17WarArticles.dec17_war_1_totila_sacks_rome
    },
    {
      id: "dec17_war_2",
      year: "1398",
      title: "Timur Defeats Sultan Mahmud Outside Delhi",
      text: "Central Asian conqueror Timur defeats Sultan Mahmud Shah II outside Delhi's walls and unleashes his victorious cavalry to sack the wealthy Indian sultanate capital.",
      article: dec17WarArticles.dec17_war_2_timur_battle_of_delhi
    },
    {
      id: "dec17_war_3",
      year: "1939",
      title: "Captain Langsdorff Scuttles Admiral Graf Spee",
      text: "Captain Hans Langsdorff scuttles the damaged German warship Admiral Graf Spee outside Montevideo Harbor rather than face an expected Royal Navy squadron.",
      article: dec17WarArticles.dec17_war_3_admiral_graf_spee
    },
    {
      id: "dec17_war_4",
      year: "1944",
      title: "SS Troops Carry Out Malmedy Massacre",
      text: "Waffen-SS soldiers of Kampfgruppe Peiper execute eighty-four unarmed American prisoners in a Belgian pasture near Malmedy during the opening Battle of the Bulge.",
      article: dec17WarArticles.dec17_war_4_malmedy_massacre
    },
    {
      id: "dec17_war_5",
      year: "2001",
      title: "Coalition Forces Clear Tora Bora Cave Stronghold",
      text: "Allied Afghan fighters and United States special operations teams clear the Tora Bora cave stronghold in eastern Afghanistan without capturing al-Qaeda leadership.",
      article: dec17WarArticles.dec17_war_5_battle_of_tora_bora
    },
    {
      id: "dec17_war_6",
      year: "2019",
      title: "Sudan Council and Malik Agar Faction Sign Ceasefire",
      text: "Sudan's transitional Sovereign Council and Malik Agar's SPLM-N faction sign a ceasefire framework in Juba covering Blue Nile and South Kordofan.",
      article: dec17WarArticles.dec17_war_6_sudan_juba_ceasefire
    }
  ],
  film: [
    {
      id: "dec17_film_1",
      year: "1953",
      title: "FCC Approves Compatible RCA Color Television Standard",
      text: "Federal Communications Commission regulators approve RCA's compatible NTSC electronic color television standard for commercial American broadcasting stations.",
      article: dec17FilmArticles.dec17_film_1_rca_color_television
    },
    {
      id: "dec17_film_2",
      year: "1989",
      title: "The Simpsons Premieres on Fox Television",
      text: "Animated family comedy The Simpsons premieres as a full half-hour Fox series with holiday episode Simpsons Roasting on an Open Fire.",
      article: dec17FilmArticles.dec17_film_2_the_simpsons_premiere
    },
    {
      id: "dec17_film_3",
      year: "1993",
      title: "What's Eating Gilbert Grape Opens in Theaters",
      text: "Lasse Hallström's drama What's Eating Gilbert Grape opens in United States cinemas starring Johnny Depp and Oscar nominee Leonardo DiCaprio.",
      article: dec17FilmArticles.dec17_film_3_gilbert_grape
    },
    {
      id: "dec17_film_4",
      year: "2004",
      title: "Martin Scorsese Releases The Aviator",
      text: "Martin Scorsese's aviation biography The Aviator opens in American theaters with Leonardo DiCaprio portraying industrialist Howard Hughes.",
      article: dec17FilmArticles.dec17_film_4_the_aviator
    },
    {
      id: "dec17_film_5",
      year: "2010",
      title: "Disney Releases Sci-Fi Sequel Tron: Legacy",
      text: "Walt Disney Pictures releases Tron: Legacy across North American theaters pairing Joseph Kosinski's neon Grid with an electronic score by Daft Punk.",
      article: dec17FilmArticles.dec17_film_5_tron_legacy
    }
  ],
  crimes: [
    {
      id: "dec17_crime_1",
      year: "1928",
      title: "Bhagat Singh and Rajguru Shoot John Saunders",
      text: "Indian revolutionaries Bhagat Singh and Shivaram Rajguru fatally shoot British police officer John Saunders outside Lahore headquarters in a case of mistaken identity.",
      article: dec17CrimesArticles.dec17_crime_1_john_saunders_lahore
    },
    {
      id: "dec17_crime_2",
      year: "1981",
      title: "Red Brigades Abduct General James Dozier",
      text: "Italian Red Brigades militants disguised as plumbers abduct NATO Brigadier General James Dozier from his apartment in Verona before hiding him in Padua.",
      article: dec17CrimesArticles.dec17_crime_2_james_dozier_abduction
    },
    {
      id: "dec17_crime_3",
      year: "1996",
      title: "MRTA Rebels Seize Japanese Ambassador Residence in Lima",
      text: "Armed Túpac Amaru rebels blast into the Japanese ambassador's residence in Lima during a reception and initiate a 126-day diplomatic hostage crisis.",
      article: dec17CrimesArticles.dec17_crime_3_lima_hostage_crisis
    },
    {
      id: "dec17_crime_4",
      year: "2009",
      title: "Serial Bank Robber Chad Schaffner Pleads Guilty",
      text: "Indianapolis fugitive Chad Schaffner enters guilty pleas in Tennessee federal court for armed bank robberies carried out across East Tennessee.",
      article: dec17CrimesArticles.dec17_crime_4_chad_schaffner
    },
    {
      id: "dec17_crime_5",
      year: "2011",
      title: "Indiana Deputies Seize Illegal Machine Gun Arsenal",
      text: "Sheriff's deputies answering a domestic call near Coatesville, Indiana uncover Jackie Richardson's illegal cache of 175 firearms and automatic weapons.",
      article: dec17CrimesArticles.dec17_crime_5_jackie_richardson_arsenal
    }
  ],
  music: [
    {
      id: "dec17_music_1",
      year: "1865",
      title: "Schubert's Unfinished Symphony Premieres in Vienna",
      text: "Conductor Johann Herbeck leads the delayed Vienna world premiere of Franz Schubert's Symphony No. 8, the Unfinished Symphony, thirty-seven years after the composer's death.",
      article: dec17MusicArticles.dec17_music_1_schubert_unfinished
    },
    {
      id: "dec17_music_2",
      year: "1963",
      title: "WWDC DJ Carroll James Airs The Beatles",
      text: "Washington radio host Carroll James and teenager Marsha Albert introduce The Beatles' single I Want to Hold Your Hand on WWDC radio, sparking nationwide demand.",
      article: dec17MusicArticles.dec17_music_2_beatles_wwdc_radio
    },
    {
      id: "dec17_music_3",
      year: "1971",
      title: "David Bowie Releases Album Hunky Dory",
      text: "Musician David Bowie issues his fourth studio album Hunky Dory on RCA Records in Britain featuring Changes and Life on Mars?.",
      article: dec17MusicArticles.dec17_music_3_david_bowie_hunky_dory
    },
    {
      id: "dec17_music_4",
      year: "2007",
      title: "Arctic Monkeys Film Live Finale at Manchester Apollo",
      text: "English rock group Arctic Monkeys perform their Favourite Worst Nightmare tour finale at Manchester Apollo on Super 16mm film for At the Apollo.",
      article: dec17MusicArticles.dec17_music_4_arctic_monkeys_apollo
    },
    {
      id: "dec17_music_5",
      year: "2013",
      title: "Ariana Grande Releases Christmas Kisses EP",
      text: "Pop singer Ariana Grande releases her four-track holiday extended play Christmas Kisses across the United States featuring R&B covers and winter originals.",
      article: dec17MusicArticles.dec17_music_5_ariana_grande_christmas_kisses
    }
  ],
  sport: [
    {
      id: "dec17_sport_1",
      year: "1933",
      title: "Chicago Bears Win First Scheduled NFL Title Game",
      text: "Chicago Bears defeat the New York Giants twenty-three to twenty-one at Wrigley Field behind Bronko Nagurski's late touchdown pass in the NFL's inaugural championship game.",
      article: dec17SportArticles.dec17_sport_1_1933_nfl_championship
    },
    {
      id: "dec17_sport_2",
      year: "1983",
      title: "Wayne Gretzky Tallies 500th NHL Assist",
      text: "Edmonton Oilers captain Wayne Gretzky notches one goal and five assists against Quebec to reach five hundred assists and eight hundred NHL points in 352 games.",
      article: dec17SportArticles.dec17_sport_2_gretzky_500th_assist
    },
    {
      id: "dec17_sport_3",
      year: "2000",
      title: "Terrell Owens Catches Record Twenty Passes",
      text: "San Francisco 49ers wide receiver Terrell Owens catches an NFL single-game record twenty passes for 283 yards in a win over Chicago on Jerry Rice Day.",
      article: dec17SportArticles.dec17_sport_3_terrell_owens_20_catches
    },
    {
      id: "dec17_sport_4",
      year: "2022",
      title: "Croatia Defeats Morocco for World Cup Third Place",
      text: "Croatia beats Morocco two to one at Khalifa International Stadium in Qatar on goals by Joško Gvardiol and Mislav Oršić to claim World Cup bronze.",
      article: dec17SportArticles.dec17_sport_4_croatia_morocco_2022
    },
    {
      id: "dec17_sport_5",
      year: "2024",
      title: "Milwaukee Bucks Win Second NBA Cup Championship",
      text: "Milwaukee Bucks overpower the Oklahoma City Thunder ninety-seven to eighty-one in Las Vegas behind Giannis Antetokounmpo's triple-double to win the NBA Cup.",
      article: dec17SportArticles.dec17_sport_5_bucks_nba_cup_2024
    }
  ],
  birthdays: [
    {
      year: "1706 — 1749",
      name: "Émilie du Châtelet",
      description: "French mathematician and physicist celebrated for translating and commenting on Isaac Newton's Principia.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Emilie_Chatelet_portrait_by_Latour.jpg/500px-Emilie_Chatelet_portrait_by_Latour.jpg",
      article: dec17BirthdaysArticles.dec17_bday_emilie_du_chatelet
    },
    {
      year: "1778 — 1829",
      name: "Humphry Davy",
      description: "British chemist who isolated potassium and sodium alongside alkaline earths and invented the miner's safety lamp.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg/500px-Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg",
      article: dec17BirthdaysArticles.dec17_bday_humphry_davy
    },
    {
      year: "1874 — 1950",
      name: "William Lyon Mackenzie King",
      description: "Longest-serving Canadian prime minister who guided Canada through the Great Depression and World War II.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Prime_Minister_William_Lyon_Mackenzie_King_1941_%28cropped%29.jpg/500px-Prime_Minister_William_Lyon_Mackenzie_King_1941_%28cropped%29.jpg",
      article: dec17BirthdaysArticles.dec17_bday_mackenzie_king
    },
    {
      year: "1908 — 1980",
      name: "Willard Libby",
      description: "American physical chemist awarded the 1960 Nobel Prize for developing radiocarbon dating.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/24_Tagung_1974_Chemiker_Willard_F._Libby_-_W134Nr.101113a_-_Willy_Pragher.jpg/500px-24_Tagung_1974_Chemiker_Willard_F._Libby_-_W134Nr.101113a_-_Willy_Pragher.jpg",
      article: dec17BirthdaysArticles.dec17_bday_willard_libby
    },
    {
      year: "1936 — 2025",
      name: "Pope Francis",
      description: "Argentine Jesuit pontiff who led the Catholic Church from 2013 until his passing in April 2025.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Pope_Francis_Korea_Haemi_Castle_19_%284x5_cropped%29.jpg/500px-Pope_Francis_Korea_Haemi_Castle_19_%284x5_cropped%29.jpg",
      article: dec17BirthdaysArticles.dec17_bday_pope_francis
    },
    {
      year: "1944 — 2024",
      name: "Bernard Hill",
      description: "British actor acclaimed for Boys from the Blackstuff, Captain Smith in Titanic, and King Théoden.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Bernard_Hill2_%28cropped%29.jpg/500px-Bernard_Hill2_%28cropped%29.jpg",
      article: dec17BirthdaysArticles.dec17_bday_bernard_hill
    }
  ],
  celebrities: [
    {
      year: "1945",
      name: "Ernie Hudson",
      description: "American actor best known as Winston Zeddemore in Ghostbusters and Warden Leo Glynn in Oz.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Ernie_Hudson_Photo_Op_GalaxyCon_Raleigh_2024.jpg/500px-Ernie_Hudson_Photo_Op_GalaxyCon_Raleigh_2024.jpg",
      article: dec17CelebritiesArticles.dec17_celeb_ernie_hudson
    },
    {
      year: "1953",
      name: "Bill Pullman",
      description: "American film and stage actor noted for Spaceballs, Independence Day, Lost Highway, and The Sinner.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Bill_Pullmann_at_Berlinale_2026-2.jpg/500px-Bill_Pullmann_at_Berlinale_2026-2.jpg",
      article: dec17CelebritiesArticles.dec17_celeb_bill_pullman
    },
    {
      year: "1974",
      name: "Sarah Paulson",
      description: "Emmy and Tony-winning American actress starred in American Horror Story and The People v. O. J. Simpson.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/SarahPaulson-byPhilipRomano3.jpg/500px-SarahPaulson-byPhilipRomano3.jpg",
      article: dec17CelebritiesArticles.dec17_celeb_sarah_paulson
    },
    {
      year: "1975",
      name: "Milla Jovovich",
      description: "Ukrainian-born actress and model celebrated for The Fifth Element and the Resident Evil action films.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Milla_Jovovich_-_Protector.jpg/500px-Milla_Jovovich_-_Protector.jpg",
      article: dec17CelebritiesArticles.dec17_celeb_milla_jovovich
    },
    {
      year: "1978",
      name: "Manny Pacquiao",
      description: "Filipino boxer who won world titles in eight weight divisions before serving as a Philippine senator.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Former_senator_Manny_Pacquiao_speaks_in_event_%2810-01-2025%29_%28cropped%29.jpg/500px-Former_senator_Manny_Pacquiao_speaks_in_event_%2810-01-2025%29_%28cropped%29.jpg",
      article: dec17CelebritiesArticles.dec17_celeb_manny_pacquiao
    },
    {
      year: "1998",
      name: "Martin Ødegaard",
      description: "Norwegian international midfielder serving as captain for Premier League club Arsenal and Norway.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Martin_Odegaard_France_v_Norway_26_June_26-014.jpg/500px-Martin_Odegaard_France_v_Norway_26_June_26-014.jpg",
      article: dec17CelebritiesArticles.dec17_celeb_martin_odegaard
    }
  ],
  deaths: [
    {
      year: "1207 — 1273",
      name: "Rumi",
      description: "Persian poet and Sufi mystic whose Masnavi shaped spiritual literature across continents.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/%D9%85%D9%88%D9%84%D8%A7%D9%86%D8%A7_%D8%A7%D8%AB%D8%B1_%D8%AD%D8%B3%DB%8C%D9%86_%D8%A8%D9%87%D8%B2%D8%A7%D8%AF_%28cropped%29.jpg/500px-%D9%85%D9%88%D9%84%D8%A7%D9%86%D8%A7_%D8%A7%D8%AB%D8%B1_%D8%AD%D8%B3%DB%8C%D9%86_%D8%A8%D9%87%D8%B2%D8%A7%D8%AF_%28cropped%29.jpg",
      article: dec17DeathsArticles.dec17_death_rumi
    },
    {
      year: "1583 — 1663",
      name: "Nzinga of Ndongo and Matamba",
      description: "Angolan monarch and diplomat who resisted Portuguese expansion across Ndongo and Matamba for forty years.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Ann_Zingha.jpg/500px-Ann_Zingha.jpg",
      article: dec17DeathsArticles.dec17_death_queen_nzinga
    },
    {
      year: "1783 — 1830",
      name: "Simón Bolívar",
      description: "Venezuelan military and political leader who guided six South American nations out of Spanish rule.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Sim%C3%B3n_Bol%C3%ADvar._Toro_Moreno%2C_Luis._1922%2C_Legislative_Palace%2C_La_Paz.png/500px-Sim%C3%B3n_Bol%C3%ADvar._Toro_Moreno%2C_Luis._1922%2C_Legislative_Palace%2C_La_Paz.png",
      article: dec17DeathsArticles.dec17_death_simon_bolivar
    },
    {
      year: "1774 — 1857",
      name: "Francis Beaufort",
      description: "Irish-born Royal Navy rear admiral and hydrographer who devised the twelve-point Beaufort Wind Scale.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Francis_Beaufort_%28cropped%29.jpg/500px-Francis_Beaufort_%28cropped%29.jpg",
      article: dec17DeathsArticles.dec17_death_francis_beaufort
    },
    {
      year: "1836 — 1917",
      name: "Elizabeth Garrett Anderson",
      description: "First woman to qualify as a physician in Britain and the first female mayor elected in England.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Elizabeth_Garrett_Anderson_%28detail_of_painting%29.jpg/500px-Elizabeth_Garrett_Anderson_%28detail_of_painting%29.jpg",
      article: dec17DeathsArticles.dec17_death_elizabeth_garrett_anderson
    },
    {
      year: "1908 — 1967",
      name: "Harold Holt",
      description: "Seventeenth Prime Minister of Australia who vanished while swimming off Victoria's Cheviot Beach.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/40/Harold_Holt_SEATO.jpg",
      article: dec17DeathsArticles.dec17_death_harold_holt
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1207 — 1273",
      name: "Rumi",
      description: "Persian poet and Sufi mystic whose Masnavi shaped spiritual literature across continents.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/%D9%85%D9%88%D9%84%D8%A7%D9%86%D8%A7_%D8%A7%D8%AB%D8%B1_%D8%AD%D8%B3%DB%8C%D9%86_%D8%A8%D9%87%D8%B2%D8%A7%D8%AF_%28cropped%29.jpg/500px-%D9%85%D9%88%D9%84%D8%A7%D9%86%D8%A7_%D8%A7%D8%AB%D8%B1_%D8%AD%D8%B3%DB%8C%D9%86_%D8%A8%D9%87%D8%B2%D8%A7%D8%AF_%28cropped%29.jpg",
      article: dec17DeathsArticles.dec17_death_rumi
    },
    {
      year: "1583 — 1663",
      name: "Nzinga of Ndongo and Matamba",
      description: "Angolan monarch and diplomat who resisted Portuguese expansion across Ndongo and Matamba for forty years.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Ann_Zingha.jpg/500px-Ann_Zingha.jpg",
      article: dec17DeathsArticles.dec17_death_queen_nzinga
    },
    {
      year: "1783 — 1830",
      name: "Simón Bolívar",
      description: "Venezuelan military and political leader who guided six South American nations out of Spanish rule.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Sim%C3%B3n_Bol%C3%ADvar._Toro_Moreno%2C_Luis._1922%2C_Legislative_Palace%2C_La_Paz.png/500px-Sim%C3%B3n_Bol%C3%ADvar._Toro_Moreno%2C_Luis._1922%2C_Legislative_Palace%2C_La_Paz.png",
      article: dec17DeathsArticles.dec17_death_simon_bolivar
    },
    {
      year: "1774 — 1857",
      name: "Francis Beaufort",
      description: "Irish-born Royal Navy rear admiral and hydrographer who devised the twelve-point Beaufort Wind Scale.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Francis_Beaufort_%28cropped%29.jpg/500px-Francis_Beaufort_%28cropped%29.jpg",
      article: dec17DeathsArticles.dec17_death_francis_beaufort
    },
    {
      year: "1836 — 1917",
      name: "Elizabeth Garrett Anderson",
      description: "First woman to qualify as a physician in Britain and the first female mayor elected in England.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Elizabeth_Garrett_Anderson_%28detail_of_painting%29.jpg/500px-Elizabeth_Garrett_Anderson_%28detail_of_painting%29.jpg",
      article: dec17DeathsArticles.dec17_death_elizabeth_garrett_anderson
    },
    {
      year: "1908 — 1967",
      name: "Harold Holt",
      description: "Seventeenth Prime Minister of Australia who vanished while swimming off Victoria's Cheviot Beach.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/40/Harold_Holt_SEATO.jpg",
      article: dec17DeathsArticles.dec17_death_harold_holt
    }
  ],
  recordsBroken: [
    {
      year: "1991",
      title: "Cleveland Cavaliers Win by Record 68 Points",
      text: "Cleveland Cavaliers crush the Miami Heat 148 to 80 at Richfield Coliseum to set an NBA single-game record with a sixty-eight-point margin of victory."
    },
    {
      year: "2002",
      title: "Egypt Opens Cable-Stayed Aswan Bridge Over Nile",
      text: "Egyptian President Hosni Mubarak inaugurates the cable-stayed Aswan Bridge spanning the Nile River north of Aswan to give Upper Egypt its broadest modern crossing."
    },
    {
      year: "2012",
      title: "Jiroemon Kimura Becomes World's Oldest Living Person",
      text: "Japanese supercentenarian Jiroemon Kimura becomes the oldest verified living human being at 115 years old following the passing of Dina Manfredini in Iowa."
    },
    {
      year: "2017",
      title: "François Gabart Sets Solo Sailing Circumnavigation Record",
      text: "French sailor François Gabart finishes a solo nonstop circumnavigation aboard trimaran Macif in 42 days, 16 hours, 40 minutes, slicing six days off the prior mark."
    },
    {
      year: "2018",
      title: "Astronomers Announce Distant Object Farout Beyond Pluto",
      text: "Astronomers report discovering minor planet 2018 VG18, nicknamed Farout, roughly 120 astronomical units from the Sun as the farthest solar system object yet seen."
    }
  ],
  weddings: [
    {
      year: "769",
      text: "Future Byzantine Empress Irene of Athens marries co-emperor Leo IV in Constantinople inside the imperial palace chapel."
    },
    {
      year: "1969",
      text: "Eccentric ukulele musician Tiny Tim marries seventeen-year-old Victoria May Budinger live on NBC's Tonight Show before forty-five million television viewers."
    },
    {
      year: "1978",
      text: "Star Wars actor Mark Hamill marries dental hygienist Marilou York during a quiet private ceremony at home in Malibu, California."
    },
    {
      year: "1994",
      text: "Canadian pop singer Céline Dion weds longtime manager René Angélil in a grand televised ceremony inside Montreal's Notre-Dame Basilica."
    },
    {
      year: "2022",
      text: "British singer Rose Farquhar marries businessman George Gemmell at St Mary the Virgin Church in Tetbury, Gloucestershire, with Prince William attending."
    }
  ],
  divorces: [
    {
      year: "1925",
      text: "Costume designer Natacha Rambova files for divorce in Paris from silent film superstar Rudolph Valentino after three turbulent years of marriage."
    },
    {
      year: "1926",
      text: "Fencing champion Kathryn Marie Mullin files for divorce from Greenwich Village scenic designer Cleon Throckmorton in New York."
    },
    {
      year: "1946",
      text: "Hollywood screen actor Jack La Rue divorces his first wife Constance Deighton Simpson in Los Angeles."
    },
    {
      year: "2001",
      text: "Country music star Garth Brooks finalizes his divorce from songwriter Sandy Mahl in Oklahoma while Drew Barrymore and Tom Green file to split in Los Angeles."
    },
    {
      year: "2016",
      text: "Television personality Khloé Kardashian and former NBA forward Lamar Odom officially finalize their divorce in Los Angeles."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Rumi",
        year: "1207 — 1273",
        description: "Persian poet and Sufi mystic whose Masnavi became a spiritual classic.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/%D9%85%D9%88%D9%84%D8%A7%D9%86%D8%A7_%D8%A7%D8%AB%D8%B1_%D8%AD%D8%B3%DB%8C%D9%86_%D8%A8%D9%87%D8%B2%D8%A7%D8%AF_%28cropped%29.jpg/500px-%D9%85%D9%88%D9%84%D8%A7%D9%86%D8%A7_%D8%A7%D8%AB%D8%B1_%D8%AD%D8%B3%DB%8C%D9%86_%D8%A8%D9%87%D8%B2%D8%A7%D8%AF_%28cropped%29.jpg",
        article: dec17DeathsArticles.dec17_death_rumi
      }
    ],
    scientists: [
      {
        name: "Émilie du Châtelet",
        year: "1706 — 1749",
        description: "French mathematician and translator of Isaac Newton's Principia.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Emilie_Chatelet_portrait_by_Latour.jpg/500px-Emilie_Chatelet_portrait_by_Latour.jpg",
        article: dec17BirthdaysArticles.dec17_bday_emilie_du_chatelet
      },
      {
        name: "Humphry Davy",
        year: "1778 — 1829",
        description: "Cornish chemist who isolated alkali and alkaline earth metals.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg/500px-Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg",
        article: dec17BirthdaysArticles.dec17_bday_humphry_davy
      },
      {
        name: "Willard Libby",
        year: "1908 — 1980",
        description: "Nobel chemist who pioneered radiocarbon dating.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/24_Tagung_1974_Chemiker_Willard_F._Libby_-_W134Nr.101113a_-_Willy_Pragher.jpg/500px-24_Tagung_1974_Chemiker_Willard_F._Libby_-_W134Nr.101113a_-_Willy_Pragher.jpg",
        article: dec17BirthdaysArticles.dec17_bday_willard_libby
      },
      {
        name: "Elizabeth Garrett Anderson",
        year: "1836 — 1917",
        description: "Britain's first female registered physician and hospital founder.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Elizabeth_Garrett_Anderson_%28detail_of_painting%29.jpg/500px-Elizabeth_Garrett_Anderson_%28detail_of_painting%29.jpg",
        article: dec17DeathsArticles.dec17_death_elizabeth_garrett_anderson
      }
    ],
    revolutionaries: [
      {
        name: "Simón Bolívar",
        year: "1783 — 1830",
        description: "South American liberator who led six republics to independence.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Sim%C3%B3n_Bol%C3%ADvar._Toro_Moreno%2C_Luis._1922%2C_Legislative_Palace%2C_La_Paz.png/500px-Sim%C3%B3n_Bol%C3%ADvar._Toro_Moreno%2C_Luis._1922%2C_Legislative_Palace%2C_La_Paz.png",
        article: dec17DeathsArticles.dec17_death_simon_bolivar
      }
    ],
    kings: [
      {
        name: "Nzinga of Ndongo and Matamba",
        year: "1583 — 1663",
        description: "Angolan sovereign who defied Portuguese colonial rule for four decades.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Ann_Zingha.jpg/500px-Ann_Zingha.jpg",
        article: dec17DeathsArticles.dec17_death_queen_nzinga
      }
    ],
    inventors: [
      {
        name: "Francis Beaufort",
        year: "1774 — 1857",
        description: "Admiralty hydrographer who standardized the Beaufort Wind Force Scale.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Francis_Beaufort_%28cropped%29.jpg/500px-Francis_Beaufort_%28cropped%29.jpg",
        article: dec17DeathsArticles.dec17_death_francis_beaufort
      }
    ],
    notable: [
      {
        name: "William Lyon Mackenzie King",
        year: "1874 — 1950",
        description: "Longest-serving Prime Minister of Canada.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Prime_Minister_William_Lyon_Mackenzie_King_1941_%28cropped%29.jpg/500px-Prime_Minister_William_Lyon_Mackenzie_King_1941_%28cropped%29.jpg",
        article: dec17BirthdaysArticles.dec17_bday_mackenzie_king
      },
      {
        name: "Pope Francis",
        year: "1936 — 2025",
        description: "First Jesuit and Latin American pontiff of the Catholic Church.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Pope_Francis_Korea_Haemi_Castle_19_%284x5_cropped%29.jpg/500px-Pope_Francis_Korea_Haemi_Castle_19_%284x5_cropped%29.jpg",
        article: dec17BirthdaysArticles.dec17_bday_pope_francis
      },
      {
        name: "Bernard Hill",
        year: "1944 — 2024",
        description: "British character actor known for Titanic and King Théoden.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Bernard_Hill2_%28cropped%29.jpg/500px-Bernard_Hill2_%28cropped%29.jpg",
        article: dec17BirthdaysArticles.dec17_bday_bernard_hill
      },
      {
        name: "Harold Holt",
        year: "1908 — 1967",
        description: "Australian prime minister who vanished off Cheviot Beach.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/40/Harold_Holt_SEATO.jpg",
        article: dec17DeathsArticles.dec17_death_harold_holt
      }
    ]
  },
  quote: {
    text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
    author: "Maya Angelou"
  },
  quotes: [
    {
      text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
      author: "Maya Angelou"
    },
    {
      text: "Try not to become a man of success, but rather try to become a man of value.",
      author: "Albert Einstein"
    },
    {
      text: "Never give in, never give in, never, never, never, never, in nothing great or small, large or petty, never give in except to convictions of honour and good sense.",
      author: "Winston Churchill"
    },
    {
      text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
      author: "Marie Curie"
    }
  ],
  trending: [
    "Aztec Sun Stone",
    "Nuclear Fission Discovery",
    "US-Cuba Diplomatic Thaw",
    "The Simpsons Premiere",
    "Queen Nzinga"
  ],
  didYouKnow: {
    year: "1835",
    text: "A devastating winter conflagration dubbed the Great Fire of New York sweeps through Lower Manhattan in subzero cold, freezing fire hoses solid and destroying roughly seventeen city blocks of warehouses and the Merchants' Exchange."
  },
  funFact: {
    year: "1892",
    text: "Publisher Arthur Baldwin Turnure prints the very first weekly issue of Vogue magazine in New York City as a ten-cent society gazette reporting etiquette and debutante news decades before Condé Montrose Nast bought it and turned it into a fashion powerhouse."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1706 — 1749",
        name: "Émilie du Châtelet",
        description: "French mathematician",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Emilie_Chatelet_portrait_by_Latour.jpg/500px-Emilie_Chatelet_portrait_by_Latour.jpg",
        article: dec17BirthdaysArticles.dec17_bday_emilie_du_chatelet
      },
      {
        year: "1778 — 1829",
        name: "Humphry Davy",
        description: "Cornish chemist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg/500px-Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg",
        article: dec17BirthdaysArticles.dec17_bday_humphry_davy
      },
      {
        year: "1874 — 1950",
        name: "William Lyon Mackenzie King",
        description: "Canadian prime minister",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Prime_Minister_William_Lyon_Mackenzie_King_1941_%28cropped%29.jpg/500px-Prime_Minister_William_Lyon_Mackenzie_King_1941_%28cropped%29.jpg",
        article: dec17BirthdaysArticles.dec17_bday_mackenzie_king
      },
      {
        year: "1908 — 1980",
        name: "Willard Libby",
        description: "Nobel chemist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/24_Tagung_1974_Chemiker_Willard_F._Libby_-_W134Nr.101113a_-_Willy_Pragher.jpg/500px-24_Tagung_1974_Chemiker_Willard_F._Libby_-_W134Nr.101113a_-_Willy_Pragher.jpg",
        article: dec17BirthdaysArticles.dec17_bday_willard_libby
      },
      {
        year: "1936 — 2025",
        name: "Pope Francis",
        description: "Catholic pontiff",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Pope_Francis_Korea_Haemi_Castle_19_%284x5_cropped%29.jpg/500px-Pope_Francis_Korea_Haemi_Castle_19_%284x5_cropped%29.jpg",
        article: dec17BirthdaysArticles.dec17_bday_pope_francis
      },
      {
        year: "1944 — 2024",
        name: "Bernard Hill",
        description: "British actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Bernard_Hill2_%28cropped%29.jpg/500px-Bernard_Hill2_%28cropped%29.jpg",
        article: dec17BirthdaysArticles.dec17_bday_bernard_hill
      }
    ],
    historicalFact: {
      text: "Pope Paul III formally promulgates a papal bull excommunicating King Henry VIII of England after Henry dissolved monasteries, broke ties with Rome, and ordered the destruction of Thomas Becket's shrine at Canterbury.",
      year: "1538"
    },
    todaysStars: [
      {
        year: "1945",
        name: "Ernie Hudson",
        description: "American actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Ernie_Hudson_Photo_Op_GalaxyCon_Raleigh_2024.jpg/500px-Ernie_Hudson_Photo_Op_GalaxyCon_Raleigh_2024.jpg",
        article: dec17CelebritiesArticles.dec17_celeb_ernie_hudson
      },
      {
        year: "1953",
        name: "Bill Pullman",
        description: "American actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Bill_Pullmann_at_Berlinale_2026-2.jpg/500px-Bill_Pullmann_at_Berlinale_2026-2.jpg",
        article: dec17CelebritiesArticles.dec17_celeb_bill_pullman
      },
      {
        year: "1974",
        name: "Sarah Paulson",
        description: "American actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/SarahPaulson-byPhilipRomano3.jpg/500px-SarahPaulson-byPhilipRomano3.jpg",
        article: dec17CelebritiesArticles.dec17_celeb_sarah_paulson
      },
      {
        year: "1975",
        name: "Milla Jovovich",
        description: "Ukrainian-born actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Milla_Jovovich_-_Protector.jpg/500px-Milla_Jovovich_-_Protector.jpg",
        article: dec17CelebritiesArticles.dec17_celeb_milla_jovovich
      },
      {
        year: "1978",
        name: "Manny Pacquiao",
        description: "Filipino boxer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Former_senator_Manny_Pacquiao_speaks_in_event_%2810-01-2025%29_%28cropped%29.jpg/500px-Former_senator_Manny_Pacquiao_speaks_in_event_%2810-01-2025%29_%28cropped%29.jpg",
        article: dec17CelebritiesArticles.dec17_celeb_manny_pacquiao
      },
      {
        year: "1998",
        name: "Martin Ødegaard",
        description: "Norwegian footballer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Martin_Odegaard_France_v_Norway_26_June_26-014.jpg/500px-Martin_Odegaard_France_v_Norway_26_June_26-014.jpg",
        article: dec17CelebritiesArticles.dec17_celeb_martin_odegaard
      }
    ],
    inventionArchive: [
      {
        year: "1666",
        text: "The Royal Society's Philosophical Transactions publishes Oxford physician Richard Lower's method detailing the first successful direct blood transfusion performed between living dogs."
      },
      {
        year: "1903",
        text: "Orville and Wilbur Wright execute four controlled powered flights in their Wright Flyer at Kill Devil Hills near Kitty Hawk, reaching 852 feet over fifty-nine seconds on Wilbur's fourth flight."
      },
      {
        year: "1935",
        text: "Douglas Aircraft completes the maiden flight of the Douglas Sleeper Transport prototype in Santa Monica, inaugurating the legendary DC-3 commercial airliner series."
      },
      {
        year: "2015",
        text: "China launches the Dark Matter Particle Explorer space telescope, nicknamed Wukong, aboard a Long March rocket from Jiuquan to hunt high-energy gamma rays and cosmic particles."
      },
      {
        year: "2020",
        text: "India's Polar Satellite Launch Vehicle lifts off from Sriharikota carrying communications satellite CMS-01 to expand extended C-band coverage across India's islands."
      },
      {
        year: "2021",
        text: "São Paulo Metro inaugurates Vila Sônia station on driverless Line 4-Yellow, adding integrated regional bus terminal links to the western transit corridor."
      }
    ],
    historicalRecords: [
      {
        year: "1991",
        text: "Cleveland Cavaliers crush the Miami Heat 148 to 80 at Richfield Coliseum to set an NBA single-game record with a sixty-eight-point margin of victory."
      },
      {
        year: "2002",
        text: "Egyptian President Hosni Mubarak inaugurates the cable-stayed Aswan Bridge spanning the Nile River north of Aswan to give Upper Egypt its broadest modern crossing."
      },
      {
        year: "2012",
        text: "Japanese supercentenarian Jiroemon Kimura becomes the oldest verified living human being at 115 years old following the passing of Dina Manfredini in Iowa."
      },
      {
        year: "2017",
        text: "French sailor François Gabart finishes a solo nonstop circumnavigation aboard trimaran Macif in 42 days, 16 hours, 40 minutes, slicing six days off the prior mark."
      },
      {
        year: "2018",
        text: "Astronomers report discovering minor planet 2018 VG18, nicknamed Farout, roughly 120 astronomical units from the Sun as the farthest solar system object yet seen."
      }
    ]
  }
};
