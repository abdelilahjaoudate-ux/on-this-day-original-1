import { DayData } from "../../types";
import { dec16EventsArticles, dec16FirstTimeEverArticles } from "./dec16/mainAndFirstTimeArticles";
import { dec16WarArticles, dec16FilmArticles } from "./dec16/warAndFilmArticles";
import { dec16CrimesArticles, dec16MusicArticles, dec16SportArticles } from "./dec16/crimesMusicSportArticles";
import { dec16BirthdaysArticles, dec16CelebritiesArticles } from "./dec16/birthdaysAndCelebritiesArticles";
import { dec16DeathsArticles } from "./dec16/deathsArticles";

export const December16Data: DayData = {
  date: "December 16",
  headline: "Bangladesh Victory Day, Boston Tea Party, and Battle of the Bulge",
  events: [
    {
      id: "dec16_1",
      year: "1971",
      title: "Pakistan Army Surrenders in Dhaka",
      imageLabel: "Pakistan Army Surrenders in Dhaka",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Brig_B_C_Pande_briefs_then_Army_Chief_Gen_Sam_Manekshaw_during_the_1971_Liberation_War_of_Bangladesh.jpg/960px-Brig_B_C_Pande_briefs_then_Army_Chief_Gen_Sam_Manekshaw_during_the_1971_Liberation_War_of_Bangladesh.jpg",
      featuredImage: {
        title: "Pakistan Army Surrenders in Dhaka",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Brig_B_C_Pande_briefs_then_Army_Chief_Gen_Sam_Manekshaw_during_the_1971_Liberation_War_of_Bangladesh.jpg/960px-Brig_B_C_Pande_briefs_then_Army_Chief_Gen_Sam_Manekshaw_during_the_1971_Liberation_War_of_Bangladesh.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Instrument_of_Surrender_(1971)",
        credit: "Wikimedia Commons"
      },
      text: "Commanders sign the Instrument of Surrender in Dhaka to end the Bangladesh Liberation War and establish an independent Bangladeshi nation across South Asia.\n[FEATURED_IMAGE]\nTitle: Pakistan Army Surrenders in Dhaka\nImage URL: https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Brig_B_C_Pande_briefs_then_Army_Chief_Gen_Sam_Manekshaw_during_the_1971_Liberation_War_of_Bangladesh.jpg/960px-Brig_B_C_Pande_briefs_then_Army_Chief_Gen_Sam_Manekshaw_during_the_1971_Liberation_War_of_Bangladesh.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Instrument_of_Surrender_(1971)\n[/FEATURED_IMAGE]",
      article: dec16EventsArticles.dec16_1_bangladesh_surrender
    },
    {
      id: "dec16_2",
      year: "1773",
      title: "Boston Tea Party Protesters Dump Taxed Tea",
      text: "Colonial protesters board three East India Company ships in Boston Harbor and dump 342 chests of taxed tea overboard to defy British parliamentary tariffs.",
      article: dec16EventsArticles.dec16_2_boston_tea_party
    },
    {
      id: "dec16_3",
      year: "1689",
      title: "England Enacts the Bill of Rights",
      text: "England's Convention Parliament enacts the Bill of Rights into law to restrict royal authority and guarantee parliamentary oversight plus core civil liberties.",
      article: dec16EventsArticles.dec16_3_english_bill_of_rights
    },
    {
      id: "dec16_4",
      year: "1920",
      title: "Catastrophic Haiyuan Earthquake Strikes China",
      text: "A magnitude 7.8 earthquake strikes Haiyuan County in northwestern China and triggers colossal loess landslides that kill over two hundred thousand residents.",
      article: dec16EventsArticles.dec16_4_haiyuan_earthquake
    },
    {
      id: "dec16_5",
      year: "2012",
      title: "Shinzo Abe Leads LDP to Japanese Election Sweep",
      text: "Voters across Japan deliver a sweeping parliamentary victory to Shinzo Abe's Liberal Democratic Party to return the conservative statesman to the premiership.",
      article: dec16EventsArticles.dec16_5_shinzo_abe_election
    },
    {
      id: "dec16_6",
      year: "2023",
      title: "Somalia Signs East African Community Treaty",
      text: "Somali leaders sign the East African Community treaty of accession in Entebbe, Uganda, as the East African nation enters the trade bloc as its eighth state.",
      article: dec16EventsArticles.dec16_6_somalia_eac_accession
    }
  ],
  firstTimeEver: [
    {
      id: "dec16_fte_1",
      year: "533",
      title: "Justinian Promulgates the Digest of Roman Law",
      text: "Emperor Justinian I promulgates the Digest in Constantinople to issue the first comprehensive codification of classical Roman legal rulings as imperial law.",
      article: dec16FirstTimeEverArticles.dec16_fte_1_justinian_digest
    },
    {
      id: "dec16_fte_2",
      year: "1907",
      title: "First Vocal Radio Broadcast Heard Aboard USS Dolphin",
      text: "Soprano Eugenia H. Farrar becomes the first singer broadcast over wireless radio when she performs live aboard the vessel USS Dolphin at Brooklyn Navy Yard.",
      article: dec16FirstTimeEverArticles.dec16_fte_2_eugenia_farrar_radio
    },
    {
      id: "dec16_fte_3",
      year: "1968",
      title: "Madrid Opens Beth Yaakov Synagogue and Repeals Edict",
      text: "Madrid inaugurates Beth Yaakov Synagogue as Spanish officials formally revoke the medieval Alhambra expulsion edict for the first time since the fifteenth century.",
      article: dec16FirstTimeEverArticles.dec16_fte_3_beth_yaakov_madrid
    },
    {
      id: "dec16_fte_4",
      year: "1991",
      title: "Kazakhstan Becomes Final Republic Exiting USSR",
      text: "Lawmakers in Almaty adopt Kazakhstan's constitutional law on state independence as the country becomes the last republic to exit the dissolving Soviet Union.",
      article: dec16FirstTimeEverArticles.dec16_fte_4_kazakhstan_independence
    },
    {
      id: "dec16_fte_5",
      year: "2004",
      title: "Voyager 1 Crosses Solar Termination Shock",
      text: "NASA's Voyager 1 spacecraft crosses the heliospheric termination shock and becomes the first human-built probe to enter the outer heliosheath of our solar system.",
      article: dec16FirstTimeEverArticles.dec16_fte_5_voyager_termination_shock
    },
    {
      id: "dec16_fte_6",
      year: "2020",
      title: "Chang'e 5 Returns East Asia's First Lunar Samples",
      text: "China's Chang'e 5 capsule lands on Inner Mongolia's snowy steppe to finish East Asia's first lunar sample return mission and Earth's first moon pickup since 1976.",
      article: dec16FirstTimeEverArticles.dec16_fte_6_change_5_lunar_return
    }
  ],
  war: [
    {
      id: "dec16_war_1",
      year: "1598",
      title: "Allied Fleets Win Battle of Noryang",
      text: "Allied Korean Joseon and Chinese Ming fleets shatter a retreating Japanese armada at the Battle of Noryang to conclude the seven-year Imjin War in Asian seas.",
      article: dec16WarArticles.dec16_war_1_battle_of_noryang
    },
    {
      id: "dec16_war_2",
      year: "1864",
      title: "Union Forces Rout Confederates at Nashville",
      text: "Union regiments under General George Thomas rout Confederate defenders at the Battle of Nashville and destroy the Confederate Army of Tennessee as a fighting force.",
      article: dec16WarArticles.dec16_war_2_battle_of_nashville
    },
    {
      id: "dec16_war_3",
      year: "1912",
      title: "Greek Navy Defeats Ottoman Fleet at Elli",
      text: "Greek warships defeat the Ottoman fleet at the Battle of Elli during the First Balkan War to secure firm maritime dominance across the northern Aegean waters.",
      article: dec16WarArticles.dec16_war_3_battle_of_elli
    },
    {
      id: "dec16_war_4",
      year: "1944",
      title: "Battle of the Bulge Opens in Belgium",
      text: "Panzer divisions surge through Belgium's snowbound Ardennes forest at dawn to launch the fierce winter Battle of the Bulge against outnumbered Allied lines.",
      article: dec16WarArticles.dec16_war_4_battle_of_the_bulge
    },
    {
      id: "dec16_war_5",
      year: "2003",
      title: "Chadian Rebel Envoy Adoum Togoi Returns Home",
      text: "Rebel envoy Adoum Togoi returns to N'Djamena after five years in exile as Chad's government and northern insurgents seal a formal ceasefire and amnesty pact.",
      article: dec16WarArticles.dec16_war_5_chad_ceasefire
    },
    {
      id: "dec16_war_6",
      year: "2022",
      title: "Japan Approves Counterstrike Defense Strategy",
      text: "Tokyo's cabinet approves a revised National Defense Strategy that overturns decades of strictly defensive doctrine to authorize long-range counterstrike capabilities.",
      article: dec16WarArticles.dec16_war_6_japan_defense_strategy
    }
  ],
  film: [
    {
      id: "dec16_film_1",
      year: "1969",
      title: "Hello, Dolly! Premieres in New York",
      text: "Musical comedy Hello Dolly starring Barbra Streisand and Walter Matthau premieres in New York theaters on its path to three Academy Awards for studio design.",
      article: dec16FilmArticles.dec16_film_1_hello_dolly
    },
    {
      id: "dec16_film_2",
      year: "1977",
      title: "Saturday Night Fever Opens in North America",
      text: "Dance drama Saturday Night Fever opens across North American movie theaters to launch John Travolta into global stardom and fuel a worldwide disco music craze.",
      article: dec16FilmArticles.dec16_film_2_saturday_night_fever
    },
    {
      id: "dec16_film_3",
      year: "1997",
      title: "Pokemon Episode Triggers Strobe Seizures",
      text: "Network TV Tokyo airs the Pokemon episode Electric Soldier Porygon and triggers strobe-light seizures across Japan that prompt strict broadcast safety rules.",
      article: dec16FilmArticles.dec16_film_3_pokemon_porygon
    },
    {
      id: "dec16_film_4",
      year: "2009",
      title: "James Cameron's Avatar Debuts in France",
      text: "Director James Cameron's science fiction epic Avatar debuts in French cinemas ahead of North America on its march toward the highest worldwide ticket gross.",
      article: dec16FilmArticles.dec16_film_4_avatar_france
    },
    {
      id: "dec16_film_5",
      year: "2016",
      title: "Rogue One Opens Across North American Cinemas",
      text: "Action prequel Rogue One A Star Wars Story opens across North American theaters to earn over one billion dollars worldwide for its gritty Rebellion heist tale.",
      article: dec16FilmArticles.dec16_film_5_rogue_one
    }
  ],
  crimes: [
    {
      id: "dec16_crime_1",
      year: "1922",
      title: "Assassination of Polish President Gabriel Narutowicz",
      text: "Painter Eligiusz Niewiadomski fatally shoots Poland's President Gabriel Narutowicz inside Warsaw's Zacheta art gallery just five days after his inauguration.",
      article: dec16CrimesArticles.dec16_crime_1_gabriel_narutowicz
    },
    {
      id: "dec16_crime_2",
      year: "1930",
      title: "Cornered Bank Robber Herman Lamm Takes Own Life",
      text: "Veteran bank robber Herman Lamm shoots himself in Indiana after an armed posse corners his getaway sedan outside Clinton following a botched small-town heist.",
      article: dec16CrimesArticles.dec16_crime_2_herman_lamm
    },
    {
      id: "dec16_crime_3",
      year: "1985",
      title: "Murder of Paul Castellano at Sparks Steak House",
      text: "Gunmen loyal to rival mobster John Gotti shoot Gambino crime boss Paul Castellano and underboss Thomas Bilotti dead outside Sparks Steak House in New York.",
      article: dec16CrimesArticles.dec16_crime_3_paul_castellano
    },
    {
      id: "dec16_crime_4",
      year: "2011",
      title: "Barefoot Bandit Sentenced in Washington State",
      text: "Teen fugitive Colton Harris-Moore, dubbed the Barefoot Bandit after cross-border plane and boat thefts, receives a seven-year prison term in Washington State.",
      article: dec16CrimesArticles.dec16_crime_4_colton_harris_moore
    },
    {
      id: "dec16_crime_5",
      year: "2024",
      title: "Wall Tunnel Burglary at Union Bank in Surat",
      text: "Burglars tunnel through a rear brick wall into a Union Bank of India branch in Surat and escape with more than ten million rupees in cash and gold jewelry.",
      article: dec16CrimesArticles.dec16_crime_5_surat_bank_burglary
    }
  ],
  music: [
    {
      id: "dec16_music_1",
      year: "1893",
      title: "World Premiere of Dvorak's New World Symphony",
      text: "Composer Antonin Dvorak conducts the New York Philharmonic in the formal world premiere of his Ninth Symphony, From the New World, at New York's Carnegie Hall.",
      article: dec16MusicArticles.dec16_music_1_dvorak_new_world
    },
    {
      id: "dec16_music_2",
      year: "1966",
      title: "Jimi Hendrix Experience Releases Hey Joe in UK",
      text: "Rock trio The Jimi Hendrix Experience releases debut single Hey Joe in Britain on Polydor Records to introduce Jimi Hendrix's blistering guitar to UK audiences.",
      article: dec16MusicArticles.dec16_music_2_jimi_hendrix_hey_joe
    },
    {
      id: "dec16_music_3",
      year: "1993",
      title: "MTV Airs Nirvana Unplugged in New York",
      text: "Cable channel MTV broadcasts Nirvana's acoustic concert special Unplugged in New York to showcase Kurt Cobain's stripped-down set for home television fans.",
      article: dec16MusicArticles.dec16_music_3_nirvana_unplugged
    },
    {
      id: "dec16_music_4",
      year: "2006",
      title: "Beyonce Tops Billboard Hot 100 With Irreplaceable",
      text: "Singer Beyonce climbs to number one on the US Billboard Hot 100 chart with breakup anthem Irreplaceable before holding the top spot for ten consecutive weeks.",
      article: dec16MusicArticles.dec16_music_4_beyonce_irreplaceable
    },
    {
      id: "dec16_music_5",
      year: "2019",
      title: "Mariah Carey Reaches Number One With Christmas Classic",
      text: "Pop vocalist Mariah Carey reaches number one on the Billboard Hot 100 with All I Want for Christmas Is You exactly twenty-five years after the single's release.",
      article: dec16MusicArticles.dec16_music_5_mariah_carey_christmas
    }
  ],
  sport: [
    {
      id: "dec16_sport_1",
      year: "1905",
      title: "Wales Defeats Unbeaten New Zealand All Blacks",
      text: "Cardiff rugby stars defeat New Zealand's unbeaten All Blacks three to zero before forty-seven thousand fans in Wales to hand the tourists their lone tour defeat.",
      article: dec16SportArticles.dec16_sport_1_cardiff_all_blacks
    },
    {
      id: "dec16_sport_2",
      year: "1945",
      title: "Cleveland Rams Win 1945 NFL Championship",
      text: "Cleveland Rams defenders clinch a fifteen to fourteen NFL Championship victory over Washington after Sammy Baugh's pass hits the end-zone goalpost for a safety.",
      article: dec16SportArticles.dec16_sport_2_cleveland_rams_1945
    },
    {
      id: "dec16_sport_3",
      year: "1972",
      title: "Miami Dolphins Complete 14-0 Regular Season",
      text: "Miami Dolphins shut out the Baltimore Colts sixteen to zero at the Orange Bowl to become the first NFL club to finish a fourteen-game regular season undefeated.",
      article: dec16SportArticles.dec16_sport_3_miami_dolphins_1972
    },
    {
      id: "dec16_sport_4",
      year: "2007",
      title: "Brett Favre Breaks Dan Marino Passing Yards Record",
      text: "Quarterback Brett Favre breaks Dan Marino's NFL career passing yardage mark while leading Green Bay to a thirty-three to fourteen road win over the St. Louis Rams.",
      article: dec16SportArticles.dec16_sport_4_brett_favre_record
    },
    {
      id: "dec16_sport_5",
      year: "2018",
      title: "Chicago Bears Beat Green Bay for NFC North Title",
      text: "Chicago Bears defeat rival Green Bay twenty-four to seventeen at Soldier Field to capture the NFC North division crown and end an eight-year playoff drought.",
      article: dec16SportArticles.dec16_sport_5_chicago_bears_2018
    }
  ],
  birthdays: [
    {
      year: "1775 — 1817",
      name: "Jane Austen",
      description: "English novelist celebrated for Pride and Prejudice, Sense and Sensibility, and Emma.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/CassandraAusten-JaneAusten%28c.1810%29_hires.jpg/500px-CassandraAusten-JaneAusten%28c.1810%29_hires.jpg",
      article: dec16BirthdaysArticles.dec16_bday_jane_austen
    },
    {
      year: "1866 — 1944",
      name: "Wassily Kandinsky",
      description: "Russian painter and art theorist recognized as a pioneer of abstract painting and the Bauhaus.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Kandinsky_-_Vassily_Kandinsky_by_Adolf_Elnain_Photo_credits_-_Georges_Meguerditchian.jpg/500px-Kandinsky_-_Vassily_Kandinsky_by_Adolf_Elnain_Photo_credits_-_Georges_Meguerditchian.jpg",
      article: dec16BirthdaysArticles.dec16_bday_wassily_kandinsky
    },
    {
      year: "1882 — 1967",
      name: "Zoltán Kodály",
      description: "Hungarian composer, ethnomusicologist, and creator of the Kodály Method of music education.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kod%C3%A1ly_Zolt%C3%A1n_1930s.jpg",
      article: dec16BirthdaysArticles.dec16_bday_zoltan_kodaly
    },
    {
      year: "1899 — 1973",
      name: "Noël Coward",
      description: "English playwright, composer, and actor acclaimed for Private Lives and Blithe Spirit.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Noel_Coward_Allan_warren_edit_1.jpg/500px-Noel_Coward_Allan_warren_edit_1.jpg",
      article: dec16BirthdaysArticles.dec16_bday_noel_coward
    },
    {
      year: "1901 — 1978",
      name: "Margaret Mead",
      description: "American cultural anthropologist famed for fieldwork in Samoa and New Guinea.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Margaret_Mead_%281901-1978%29.jpg/500px-Margaret_Mead_%281901-1978%29.jpg",
      article: dec16BirthdaysArticles.dec16_bday_margaret_mead
    },
    {
      year: "1917 — 2008",
      name: "Arthur C. Clarke",
      description: "British science fiction author and futurist who proposed geostationary satellites and co-wrote 2001.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Arthur_C._Clarke_sm.jpg/500px-Arthur_C._Clarke_sm.jpg",
      article: dec16BirthdaysArticles.dec16_bday_arthur_c_clarke
    }
  ],
  celebrities: [
    {
      year: "1938",
      name: "Liv Ullmann",
      description: "Norwegian actress and filmmaker celebrated for Ingmar Bergman classics like Persona.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Liv_Ullmann_2024_%28cropped%29.png/500px-Liv_Ullmann_2024_%28cropped%29.png",
      article: dec16CelebritiesArticles.dec16_celeb_liv_ullmann
    },
    {
      year: "1946",
      name: "Benny Andersson",
      description: "Swedish musician and songwriter who co-founded ABBA and co-wrote Mamma Mia! and Chess.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Benny_Andersson_2012-09-24_001_%28cropped%29.jpg/500px-Benny_Andersson_2012-09-24_001_%28cropped%29.jpg",
      article: dec16CelebritiesArticles.dec16_celeb_benny_andersson
    },
    {
      year: "1949",
      name: "Billy Gibbons",
      description: "American rock guitarist and vocalist leading Texas blues-rock trio ZZ Top since 1969.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/ZZ_Top_performing_at_Caesars_Windsor%2C_2025-06-18_20_%28cropped%29.jpg/500px-ZZ_Top_performing_at_Caesars_Windsor%2C_2025-06-18_20_%28cropped%29.jpg",
      article: dec16CelebritiesArticles.dec16_celeb_billy_gibbons
    },
    {
      year: "1963",
      name: "Benjamin Bratt",
      description: "American actor known for Law & Order, Traffic, Piñero, and voicing Ernesto in Coco.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Benjamin_Bratt_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Benjamin_Bratt_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg",
      article: dec16CelebritiesArticles.dec16_celeb_benjamin_bratt
    },
    {
      year: "1981",
      name: "Krysten Ritter",
      description: "American actress acclaimed for Breaking Bad and leading Marvel's Jessica Jones.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Krysten_Ritter_-_LA_Times_Festival_of_Books_2025.jpg/500px-Krysten_Ritter_-_LA_Times_Festival_of_Books_2025.jpg",
      article: dec16CelebritiesArticles.dec16_celeb_krysten_ritter
    },
    {
      year: "1984",
      name: "Theo James",
      description: "British actor recognized for the Divergent trilogy, The White Lotus, and The Gentlemen.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Theo_James_Divergent_premiere.jpg/500px-Theo_James_Divergent_premiere.jpg",
      article: dec16CelebritiesArticles.dec16_celeb_theo_james
    }
  ],
  deaths: [
    {
      year: "624 — 705",
      name: "Wu Zetian",
      description: "Sole woman to rule China as sovereign emperor in her own right under the Zhou dynasty.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/%E5%94%90%E5%90%8E%E8%A1%8C%E5%BE%9E%E5%9C%96_%28%E5%B1%80%E9%83%A8%29_-_%E6%AD%A6%E5%89%87%E5%A4%A9.png/500px-%E5%94%90%E5%90%8E%E8%A1%8C%E5%BE%9E%E5%9C%96_%28%E5%B1%80%E9%83%A8%29_-_%E6%AD%A6%E5%89%87%E5%A4%A9.png",
      article: dec16DeathsArticles.dec16_death_wu_zetian
    },
    {
      year: "1786 — 1859",
      name: "Wilhelm Grimm",
      description: "German philologist and folklorist who co-authored Grimms' Fairy Tales with brother Jacob.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Wilhelm_Grimm_Daguerreotype.jpg",
      article: dec16DeathsArticles.dec16_death_wilhelm_grimm
    },
    {
      year: "1835 — 1921",
      name: "Camille Saint-Saëns",
      description: "French Romantic composer of Danse macabre, Samson et Dalila, and The Carnival of the Animals.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Benjamin_Constant_-_Portrait_de_Camille_Saint-Saens.jpg/500px-Benjamin_Constant_-_Portrait_de_Camille_Saint-Saens.jpg",
      article: dec16DeathsArticles.dec16_death_camille_saint_saens
    },
    {
      year: "1874 — 1965",
      name: "W. Somerset Maugham",
      description: "British novelist and playwright behind Of Human Bondage and The Razor's Edge.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Maugham_retouched.jpg/500px-Maugham_retouched.jpg",
      article: dec16DeathsArticles.dec16_death_w_somerset_maugham
    },
    {
      year: "1890 — 1980",
      name: "Harland Sanders",
      description: "American entrepreneur and restaurateur known worldwide as KFC founder Colonel Sanders.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/01/Colonel_Harland_Sanders_in_character_%283x4_cropped%29.jpg",
      article: dec16DeathsArticles.dec16_death_harland_sanders
    },
    {
      year: "1930 — 2009",
      name: "Roy E. Disney",
      description: "Senior Walt Disney Company executive who championed the studio's animation revival.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Roy_E._Disney.jpg/500px-Roy_E._Disney.jpg",
      article: dec16DeathsArticles.dec16_death_roy_e_disney
    }
  ],
  famousDeathsInHistory: [
    {
      year: "624 — 705",
      name: "Wu Zetian",
      description: "Sole woman to rule China as sovereign emperor in her own right under the Zhou dynasty.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/%E5%94%90%E5%90%8E%E8%A1%8C%E5%BE%9E%E5%9C%96_%28%E5%B1%80%E9%83%A8%29_-_%E6%AD%A6%E5%89%87%E5%A4%A9.png/500px-%E5%94%90%E5%90%8E%E8%A1%8C%E5%BE%9E%E5%9C%96_%28%E5%B1%80%E9%83%A8%29_-_%E6%AD%A6%E5%89%87%E5%A4%A9.png",
      article: dec16DeathsArticles.dec16_death_wu_zetian
    },
    {
      year: "1786 — 1859",
      name: "Wilhelm Grimm",
      description: "German philologist and folklorist who co-authored Grimms' Fairy Tales with brother Jacob.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Wilhelm_Grimm_Daguerreotype.jpg",
      article: dec16DeathsArticles.dec16_death_wilhelm_grimm
    },
    {
      year: "1835 — 1921",
      name: "Camille Saint-Saëns",
      description: "French Romantic composer of Danse macabre, Samson et Dalila, and The Carnival of the Animals.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Benjamin_Constant_-_Portrait_de_Camille_Saint-Saens.jpg/500px-Benjamin_Constant_-_Portrait_de_Camille_Saint-Saens.jpg",
      article: dec16DeathsArticles.dec16_death_camille_saint_saens
    },
    {
      year: "1874 — 1965",
      name: "W. Somerset Maugham",
      description: "British novelist and playwright behind Of Human Bondage and The Razor's Edge.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Maugham_retouched.jpg/500px-Maugham_retouched.jpg",
      article: dec16DeathsArticles.dec16_death_w_somerset_maugham
    },
    {
      year: "1890 — 1980",
      name: "Harland Sanders",
      description: "American entrepreneur and restaurateur known worldwide as KFC founder Colonel Sanders.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/01/Colonel_Harland_Sanders_in_character_%283x4_cropped%29.jpg",
      article: dec16DeathsArticles.dec16_death_harland_sanders
    },
    {
      year: "1930 — 2009",
      name: "Roy E. Disney",
      description: "Senior Walt Disney Company executive who championed the studio's animation revival.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Roy_E._Disney.jpg/500px-Roy_E._Disney.jpg",
      article: dec16DeathsArticles.dec16_death_roy_e_disney
    }
  ],
  recordsBroken: [
    {
      year: "1973",
      title: "O.J. Simpson Becomes First 2,000-Yard NFL Rusher",
      text: "Buffalo Bills running back O.J. Simpson rushes for two hundred yards against New York and finishes with 2,003 yards as football's first single-season two-thousand-yard rusher."
    },
    {
      year: "2005",
      title: "Utah Students Link Record 42,963 Drinking Straws",
      text: "Students at Eisenhower Junior High School in Taylorsville, Utah connect 42,963 drinking straws to stretch nearly five miles as the longest straw chain."
    },
    {
      year: "2010",
      title: "Larry King Concludes 25-Year CNN Run",
      text: "Broadcaster Larry King hosts the final CNN episode of Larry King Live to conclude twenty-five years as the longest-running show in one timeslot."
    },
    {
      year: "2013",
      title: "Dhaka Volunteers Form Largest Human National Flag",
      text: "Over 27,117 volunteers gather on Dhaka's National Parade Ground with red and green placards to assemble the largest human national flag ever certified."
    },
    {
      year: "2025",
      title: "Lagos Concert Sets Afrobeats Orchestra World Record",
      text: "Eighty-five musicians join Dapper Live's Trench Symphony concert in Lagos, Nigeria, to earn a Guinness World Record for the largest Afrobeats concert orchestra."
    }
  ],
  weddings: [
    {
      year: "1839",
      text: "Foreign Secretary Lord Palmerston marries longtime political confidante Emily Lamb, Countess Cowper, in a quiet London winter wedding ceremony."
    },
    {
      year: "1944",
      text: "Master Sergeant Michael McKeogh weds Pearlie Hargrave inside the Palace of Versailles chapel during Allied wartime operations in France."
    },
    {
      year: "1950",
      text: "Former child star Shirley Temple enters into marriage with decorated naval veteran Charles Alden Black in sunny Del Monte, California."
    },
    {
      year: "1984",
      text: "Entertainer Bette Midler exchanges wedding vows with performance artist Martin von Haselberg during an intimate Las Vegas chapel ceremony."
    },
    {
      year: "2016",
      text: "Screen actress Urwa Hocane unites in marriage with singer Farhan Saeed in a grand wedding at Lahore's historic Badshahi Mosque."
    }
  ],
  divorces: [
    {
      year: "1809",
      text: "Emperor Napoleon Bonaparte dissolves marriage with Empress Josephine de Beauharnais after the French Senate ratifies their imperial separation decree."
    },
    {
      year: "1924",
      text: "Silent screen actress Jocelyn Lee divorces film producer Henry Lehrman in Los Angeles after two years of turbulent Hollywood marriage."
    },
    {
      year: "2005",
      text: "Pop singer Nick Lachey files for divorce from vocalist Jessica Simpson in Los Angeles Superior Court over irreconcilable personal differences."
    },
    {
      year: "2015",
      text: "Actress Jane Seymour finalizes divorce from actor and producer James Keach in California after twenty-two years of marriage together."
    },
    {
      year: "2016",
      text: "Singer Marc Anthony ends marriage to model Shannon De Lima when his legal team files formal divorce papers in Miami, Florida."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Jane Austen",
        year: "1775 — 1817",
        description: "English novelist celebrated for Pride and Prejudice and Emma.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/CassandraAusten-JaneAusten%28c.1810%29_hires.jpg/500px-CassandraAusten-JaneAusten%28c.1810%29_hires.jpg",
        article: dec16BirthdaysArticles.dec16_bday_jane_austen
      },
      {
        name: "Wilhelm Grimm",
        year: "1786 — 1859",
        description: "German philologist and co-editor of Grimms' Fairy Tales.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Wilhelm_Grimm_Daguerreotype.jpg",
        article: dec16DeathsArticles.dec16_death_wilhelm_grimm
      },
      {
        name: "W. Somerset Maugham",
        year: "1874 — 1965",
        description: "British novelist and playwright behind Of Human Bondage.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Maugham_retouched.jpg/500px-Maugham_retouched.jpg",
        article: dec16DeathsArticles.dec16_death_w_somerset_maugham
      }
    ],
    scientists: [
      {
        name: "Margaret Mead",
        year: "1901 — 1978",
        description: "American cultural anthropologist famed for fieldwork in Samoa.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Margaret_Mead_%281901-1978%29.jpg/500px-Margaret_Mead_%281901-1978%29.jpg",
        article: dec16BirthdaysArticles.dec16_bday_margaret_mead
      }
    ],
    revolutionaries: [],
    kings: [
      {
        name: "Wu Zetian",
        year: "624 — 705",
        description: "Sole woman to rule China as sovereign emperor in her own right.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/%E5%94%90%E5%90%8E%E8%A1%8C%E5%BE%9E%E5%9C%96_%28%E5%B1%80%E9%83%A8%29_-_%E6%AD%A6%E5%89%87%E5%A4%A9.png/500px-%E5%94%90%E5%90%8E%E8%A1%8C%E5%BE%9E%E5%9C%96_%28%E5%B1%80%E9%83%A8%29_-_%E6%AD%A6%E5%89%87%E5%A4%A9.png",
        article: dec16DeathsArticles.dec16_death_wu_zetian
      }
    ],
    inventors: [
      {
        name: "Arthur C. Clarke",
        year: "1917 — 2008",
        description: "Science fiction author and proposer of geostationary communications satellites.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Arthur_C._Clarke_sm.jpg/500px-Arthur_C._Clarke_sm.jpg",
        article: dec16BirthdaysArticles.dec16_bday_arthur_c_clarke
      }
    ],
    notable: [
      {
        name: "Wassily Kandinsky",
        year: "1866 — 1944",
        description: "Russian pioneer of abstract painting and Bauhaus color theory.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Kandinsky_-_Vassily_Kandinsky_by_Adolf_Elnain_Photo_credits_-_Georges_Meguerditchian.jpg/500px-Kandinsky_-_Vassily_Kandinsky_by_Adolf_Elnain_Photo_credits_-_Georges_Meguerditchian.jpg",
        article: dec16BirthdaysArticles.dec16_bday_wassily_kandinsky
      },
      {
        name: "Zoltán Kodály",
        year: "1882 — 1967",
        description: "Hungarian composer and creator of the Kodály Method.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kod%C3%A1ly_Zolt%C3%A1n_1930s.jpg",
        article: dec16BirthdaysArticles.dec16_bday_zoltan_kodaly
      },
      {
        name: "Noël Coward",
        year: "1899 — 1973",
        description: "English playwright, composer, and actor.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Noel_Coward_Allan_warren_edit_1.jpg/500px-Noel_Coward_Allan_warren_edit_1.jpg",
        article: dec16BirthdaysArticles.dec16_bday_noel_coward
      },
      {
        name: "Camille Saint-Saëns",
        year: "1835 — 1921",
        description: "French Romantic composer and organist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Benjamin_Constant_-_Portrait_de_Camille_Saint-Saens.jpg/500px-Benjamin_Constant_-_Portrait_de_Camille_Saint-Saens.jpg",
        article: dec16DeathsArticles.dec16_death_camille_saint_saens
      },
      {
        name: "Harland Sanders",
        year: "1890 — 1980",
        description: "Founder of Kentucky Fried Chicken.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/01/Colonel_Harland_Sanders_in_character_%283x4_cropped%29.jpg",
        article: dec16DeathsArticles.dec16_death_harland_sanders
      },
      {
        name: "Roy E. Disney",
        year: "1930 — 2009",
        description: "Longtime Walt Disney Company animation executive.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Roy_E._Disney.jpg/500px-Roy_E._Disney.jpg",
        article: dec16DeathsArticles.dec16_death_roy_e_disney
      }
    ]
  },
  quote: {
    text: "The unexamined life is not worth living.",
    author: "Socrates"
  },
  quotes: [
    {
      text: "The unexamined life is not worth living.",
      author: "Socrates"
    },
    {
      text: "Fortune favors the bold.",
      author: "Virgil"
    },
    {
      text: "That which does not kill us makes us stronger.",
      author: "Friedrich Nietzsche"
    },
    {
      text: "Imagination is more important than knowledge.",
      author: "Albert Einstein"
    }
  ],
  trending: [
    "Bangladesh Victory Day",
    "Boston Tea Party",
    "Battle of the Bulge",
    "Jane Austen",
    "Voyager 1 Termination Shock"
  ],
  didYouKnow: {
    year: "1903",
    text: "New York's Majestic Theatre becomes the first playhouse in the United States to hire women as ushers and breaks a strict male-only tradition because theater managers believed polite female attendants guided packed opening-night crowds calmly and courteously to their seats."
  },
  funFact: {
    year: "1901",
    text: "After six London publishers reject her illustrated rabbit story, Beatrix Potter spends her own savings to privately print two hundred fifty copies of The Tale of Peter Rabbit for friends and sparks a holiday rush that quickly convinces a skeptical publisher to release it worldwide."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1775 — 1817",
        name: "Jane Austen",
        description: "English novelist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/CassandraAusten-JaneAusten%28c.1810%29_hires.jpg/500px-CassandraAusten-JaneAusten%28c.1810%29_hires.jpg",
        article: dec16BirthdaysArticles.dec16_bday_jane_austen
      },
      {
        year: "1866 — 1944",
        name: "Wassily Kandinsky",
        description: "Abstract painter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Kandinsky_-_Vassily_Kandinsky_by_Adolf_Elnain_Photo_credits_-_Georges_Meguerditchian.jpg/500px-Kandinsky_-_Vassily_Kandinsky_by_Adolf_Elnain_Photo_credits_-_Georges_Meguerditchian.jpg",
        article: dec16BirthdaysArticles.dec16_bday_wassily_kandinsky
      },
      {
        year: "1882 — 1967",
        name: "Zoltán Kodály",
        description: "Hungarian composer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kod%C3%A1ly_Zolt%C3%A1n_1930s.jpg",
        article: dec16BirthdaysArticles.dec16_bday_zoltan_kodaly
      },
      {
        year: "1899 — 1973",
        name: "Noël Coward",
        description: "English playwright",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Noel_Coward_Allan_warren_edit_1.jpg/500px-Noel_Coward_Allan_warren_edit_1.jpg",
        article: dec16BirthdaysArticles.dec16_bday_noel_coward
      },
      {
        year: "1901 — 1978",
        name: "Margaret Mead",
        description: "Cultural anthropologist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Margaret_Mead_%281901-1978%29.jpg/500px-Margaret_Mead_%281901-1978%29.jpg",
        article: dec16BirthdaysArticles.dec16_bday_margaret_mead
      },
      {
        year: "1917 — 2008",
        name: "Arthur C. Clarke",
        description: "Science fiction author",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Arthur_C._Clarke_sm.jpg/500px-Arthur_C._Clarke_sm.jpg",
        article: dec16BirthdaysArticles.dec16_bday_arthur_c_clarke
      }
    ],
    historicalFact: {
      text: "A ferocious earthquake near New Madrid, Missouri shakes North America so violently that church bells ring in Boston and stretches of the Mississippi River briefly run backward against their normal downstream current.",
      year: "1811"
    },
    todaysStars: [
      {
        year: "1938",
        name: "Liv Ullmann",
        description: "Norwegian actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Liv_Ullmann_2024_%28cropped%29.png/500px-Liv_Ullmann_2024_%28cropped%29.png",
        article: dec16CelebritiesArticles.dec16_celeb_liv_ullmann
      },
      {
        year: "1946",
        name: "Benny Andersson",
        description: "ABBA co-founder",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Benny_Andersson_2012-09-24_001_%28cropped%29.jpg/500px-Benny_Andersson_2012-09-24_001_%28cropped%29.jpg",
        article: dec16CelebritiesArticles.dec16_celeb_benny_andersson
      },
      {
        year: "1949",
        name: "Billy Gibbons",
        description: "ZZ Top guitarist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/ZZ_Top_performing_at_Caesars_Windsor%2C_2025-06-18_20_%28cropped%29.jpg/500px-ZZ_Top_performing_at_Caesars_Windsor%2C_2025-06-18_20_%28cropped%29.jpg",
        article: dec16CelebritiesArticles.dec16_celeb_billy_gibbons
      },
      {
        year: "1963",
        name: "Benjamin Bratt",
        description: "American actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Benjamin_Bratt_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Benjamin_Bratt_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg",
        article: dec16CelebritiesArticles.dec16_celeb_benjamin_bratt
      },
      {
        year: "1981",
        name: "Krysten Ritter",
        description: "American actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Krysten_Ritter_-_LA_Times_Festival_of_Books_2025.jpg/500px-Krysten_Ritter_-_LA_Times_Festival_of_Books_2025.jpg",
        article: dec16CelebritiesArticles.dec16_celeb_krysten_ritter
      },
      {
        year: "1984",
        name: "Theo James",
        description: "British actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Theo_James_Divergent_premiere.jpg/500px-Theo_James_Divergent_premiere.jpg",
        article: dec16CelebritiesArticles.dec16_celeb_theo_james
      }
    ],
    inventionArchive: [
      {
        year: "1851",
        text: "Metalworker H.W. Hayden invents a mechanized brass-spinning lathe that shapes one-piece brass household kettles far faster than traditional hand hammering inside workshops."
      },
      {
        year: "1934",
        text: "Belgrade engineers open the King Alexander Bridge over the Sava River to give Serbia's capital its first permanent modern steel road crossing."
      },
      {
        year: "1947",
        text: "Bell Telephone Laboratories physicists John Bardeen and Walter Brattain demonstrate the first working point-contact transistor to launch solid-state electronics worldwide."
      },
      {
        year: "2008",
        text: "Fujitsu Laboratories researchers design low-power 32-nanometer logic chip structures on specialized silicon crystal planes to cut energy draw without slowing speed."
      },
      {
        year: "2015",
        text: "India's space agency launches Singapore's commercial Earth-observation satellite TeLEOS-1 into equatorial orbit aboard a Polar Satellite Launch Vehicle from Sriharikota."
      },
      {
        year: "2017",
        text: "Automaker NIO introduces its first mass-produced seven-seat ES8 electric sport utility vehicle alongside rapid battery-swapping stations at NIO Day in Beijing."
      }
    ],
    historicalRecords: [
      {
        year: "1973",
        text: "Buffalo Bills running back O.J. Simpson rushes for two hundred yards against New York and finishes with 2,003 yards as football's first single-season two-thousand-yard rusher."
      },
      {
        year: "2005",
        text: "Students at Eisenhower Junior High School in Taylorsville, Utah connect 42,963 drinking straws to stretch nearly five miles as the longest straw chain."
      },
      {
        year: "2010",
        text: "Broadcaster Larry King hosts the final CNN episode of Larry King Live to conclude twenty-five years as the longest-running show in one timeslot."
      },
      {
        year: "2013",
        text: "Over 27,117 volunteers gather on Dhaka's National Parade Ground with red and green placards to assemble the largest human national flag ever certified."
      },
      {
        year: "2025",
        text: "Eighty-five musicians join Dapper Live's Trench Symphony concert in Lagos, Nigeria, to earn a Guinness World Record for the largest Afrobeats concert orchestra."
      }
    ]
  }
};
