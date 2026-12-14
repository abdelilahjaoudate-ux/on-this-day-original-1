import { DayData } from "../../types";
import { dec15EventsArticles, dec15FirstTimeEverArticles } from "./dec15/mainAndFirstTimeArticles";
import { dec15WarArticles, dec15FilmArticles } from "./dec15/warAndFilmArticles";
import { dec15CrimesArticles, dec15MusicArticles, dec15SportArticles } from "./dec15/crimesMusicSportArticles";
import { dec15BirthdaysArticles, dec15CelebritiesArticles } from "./dec15/birthdaysAndCelebritiesArticles";
import { dec15DeathsArticles } from "./dec15/deathsArticles";

export const December15Data: DayData = {
  date: "December 15",
  headline: "United States Bill of Rights Ratified, Gemini Rendezvous, and Battle of Nashville",
  events: [
    {
      id: "dec15_1",
      year: "1791",
      title: "American Bill of Rights Monument",
      imageLabel: "American Bill of Rights Monument",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/15/Heritage_-_sculpture.JPG",
      featuredImage: {
        title: "American Bill of Rights Monument",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/15/Heritage_-_sculpture.JPG",
        wikipediaPage: "https://en.wikipedia.org/wiki/United_States_Bill_of_Rights",
        credit: "Wikimedia Commons"
      },
      text: "Virginia legislators ratify the United States Bill of Rights and embed core protections for free speech, worship, press, and trials into federal constitutional law.\n[FEATURED_IMAGE]\nTitle: American Bill of Rights Monument\nImage URL: https://upload.wikimedia.org/wikipedia/commons/1/15/Heritage_-_sculpture.JPG\nWikipedia Page: https://en.wikipedia.org/wiki/United_States_Bill_of_Rights\n[/FEATURED_IMAGE]",
      article: dec15EventsArticles.dec15_1_bill_of_rights
    },
    {
      id: "dec15_2",
      year: "1869",
      title: "Proclamation of the Republic of Ezo",
      text: "Former shogunate naval officer Enomoto Takeaki proclaims the Republic of Ezo on Hokkaido in Japan's earliest attempt to build an elected republican government there.",
      article: dec15EventsArticles.dec15_2_republic_of_ezo
    },
    {
      id: "dec15_3",
      year: "1978",
      title: "US Announces Diplomatic Recognition of China",
      text: "President Jimmy Carter announces that the United States will formally recognize the People's Republic of China and sever official diplomatic relations with Taiwan.",
      article: dec15EventsArticles.dec15_3_carter_china
    },
    {
      id: "dec15_4",
      year: "1993",
      title: "Downing Street Declaration Signed in London",
      text: "Prime Minister John Major and Irish Taoiseach Albert Reynolds issue the Downing Street Declaration from London to outline shared principles for Northern Ireland peace.",
      article: dec15EventsArticles.dec15_4_downing_street
    },
    {
      id: "dec15_5",
      year: "2005",
      title: "Iraq Holds Constitutional Parliamentary Elections",
      text: "Millions of Iraqi voters cast ballots in nationwide parliamentary elections to select the first full-term legislature under their newly ratified national constitution.",
      article: dec15EventsArticles.dec15_5_iraq_elections
    },
    {
      id: "dec15_6",
      year: "2013",
      title: "Michelle Bachelet Wins Chilean Presidency",
      text: "Socialist leader Michelle Bachelet wins Chile's presidential runoff election in Santiago by a wide margin and secures a second nonconsecutive term in national office.",
      article: dec15EventsArticles.dec15_6_michelle_bachelet
    }
  ],
  firstTimeEver: [
    {
      id: "dec15_fte_1",
      year: "1871",
      title: "First Telegraph Dispatch From Arizona Territory",
      text: "Sixteen-year-old telegrapher Ella Stewart transmits the first telegraphed message from Arizona Territory while staffing the frontier wire office at remote Pipe Spring.",
      article: dec15FirstTimeEverArticles.dec15_fte_1_ella_stewart
    },
    {
      id: "dec15_fte_2",
      year: "1965",
      title: "First Crewed Orbital Space Rendezvous",
      text: "NASA astronauts Wally Schirra and Thomas Stafford guide Gemini 6A within one foot of Gemini 7 in Earth orbit to achieve humanity's first crewed spacecraft rendezvous.",
      article: dec15FirstTimeEverArticles.dec15_fte_2_gemini_rendezvous
    },
    {
      id: "dec15_fte_3",
      year: "1973",
      title: "APA Removes Homosexuality From Diagnostic Manual",
      text: "Trustees of the American Psychiatric Association vote thirteen to zero to remove homosexuality from their official diagnostic manual of mental health disorders for good.",
      article: dec15FirstTimeEverArticles.dec15_fte_3_apa_dsm
    },
    {
      id: "dec15_fte_4",
      year: "1989",
      title: "First Universal Anti-Death Penalty Treaty",
      text: "United Nations General Assembly members adopt the Second Optional Protocol as the first universal treaty aimed at abolishing capital punishment around the globe.",
      article: dec15FirstTimeEverArticles.dec15_fte_4_un_death_penalty
    },
    {
      id: "dec15_fte_5",
      year: "2008",
      title: "ASEAN Charter Enters Into Force",
      text: "Ratified by all ten member states, the ASEAN Charter enters into force and grants Southeast Asia's regional diplomatic bloc formal legal personality for the first time.",
      article: dec15FirstTimeEverArticles.dec15_fte_5_asean_charter
    },
    {
      id: "dec15_fte_6",
      year: "2020",
      title: "Japan's First Commercial Small Radar Satellite",
      text: "Tokyo startup Synspective sends StriX-alpha aloft aboard an Electron rocket to operate Japan's first commercial small synthetic-aperture radar imaging satellite.",
      article: dec15FirstTimeEverArticles.dec15_fte_6_strix_alpha
    }
  ],
  war: [
    {
      id: "dec15_war_1",
      year: "1161",
      title: "Assassination of Jin Emperor Wanyan Liang",
      text: "Dissident Jin dynasty commanders assassinate Emperor Wanyan Liang in camp after a crushing naval defeat against Song forces along the icy Yangtze River front.",
      article: dec15WarArticles.dec15_war_1_wanyan_liang
    },
    {
      id: "dec15_war_2",
      year: "1256",
      title: "Fall of Alamut Fortress to Mongol Forces",
      text: "Forces commanded by Hulagu Khan breach and dismantle the mountain stronghold of Alamut Castle in northern Persia to break Nizari Ismaili resistance inside Iran.",
      article: dec15WarArticles.dec15_war_2_alamut
    },
    {
      id: "dec15_war_3",
      year: "1864",
      title: "Battle of Nashville Opens in Tennessee",
      text: "Union troops under General George H. Thomas smash Confederate earthworks outside Tennessee's capital as the decisive Battle of Nashville opens across rain-soaked hills.",
      article: dec15WarArticles.dec15_war_3_nashville
    },
    {
      id: "dec15_war_4",
      year: "1914",
      title: "Serbian Army Recaptures Belgrade",
      text: "Soldiers of Serbia's army drive invading Austro-Hungarian divisions out of Belgrade in a fierce counteroffensive during the opening winter campaign of World War I.",
      article: dec15WarArticles.dec15_war_4_belgrade_1914
    },
    {
      id: "dec15_war_5",
      year: "2011",
      title: "US Formally Ends Combat Operations in Iraq",
      text: "Defense Secretary Leon Panetta lowers the American command flag at Baghdad's airport to formally conclude nearly nine years of United States combat operations in Iraq.",
      article: dec15WarArticles.dec15_war_5_iraq_flag
    },
    {
      id: "dec15_war_6",
      year: "2015",
      title: "Islamic Military Counter Terrorism Coalition Announced",
      text: "Officials in Riyadh announce the Islamic Military Counter Terrorism Coalition to unite thirty-four Muslim-majority states inside one joint security alliance.",
      article: dec15WarArticles.dec15_war_6_imctc
    }
  ],
  film: [
    {
      id: "dec15_film_1",
      year: "1939",
      title: "World Premiere of Gone with the Wind",
      text: "Historical epic Gone with the Wind holds its glittering world premiere at Loew's Grand Theatre in Atlanta before thousands of cheering moviegoers gathered downtown.",
      article: dec15FilmArticles.dec15_film_1_gone_with_the_wind
    },
    {
      id: "dec15_film_2",
      year: "1974",
      title: "Young Frankenstein Opens in US Theaters",
      text: "Filmmaker Mel Brooks unleashes horror parody Young Frankenstein in theaters across the United States with Gene Wilder portraying the earnest heir to Castle Frankenstein.",
      article: dec15FilmArticles.dec15_film_2_young_frankenstein
    },
    {
      id: "dec15_film_3",
      year: "1995",
      title: "Fantasy Adventure Jumanji Opens in North America",
      text: "Fantasy adventure film Jumanji opens in North American theaters with Robin Williams starring as a man trapped inside an enchanted board game for twenty-six years.",
      article: dec15FilmArticles.dec15_film_3_jumanji
    },
    {
      id: "dec15_film_4",
      year: "2000",
      title: "The Emperor's New Groove Opens in Theaters",
      text: "Animated comedy The Emperor's New Groove opens across American theaters and follows selfish ruler Kuzco after he is magically transformed into a talking llama.",
      article: dec15FilmArticles.dec15_film_4_emperors_new_groove
    },
    {
      id: "dec15_film_5",
      year: "2017",
      title: "Star Wars: The Last Jedi Opens Across Cinemas",
      text: "Space saga sequel Star Wars: The Last Jedi opens across North American cinemas and reunites Luke Skywalker with scavenger Rey on the isolated island of Ahch-To.",
      article: dec15FilmArticles.dec15_film_5_last_jedi
    }
  ],
  crimes: [
    {
      id: "dec15_crime_1",
      year: "1948",
      title: "Alger Hiss Indicted for Perjury",
      text: "Former State Department official Alger Hiss faces a New York federal grand jury indictment on two perjury counts over sworn denials of passing secret government files.",
      article: dec15CrimesArticles.dec15_crime_1_alger_hiss
    },
    {
      id: "dec15_crime_2",
      year: "1961",
      title: "Adolf Eichmann Sentenced to Death",
      text: "Judges at Jerusalem's district court sentence Nazi war criminal Adolf Eichmann to death after convicting him on fifteen felony counts including crimes against humanity.",
      article: dec15CrimesArticles.dec15_crime_2_adolf_eichmann
    },
    {
      id: "dec15_crime_3",
      year: "1981",
      title: "Bombing of Iraqi Embassy in Beirut",
      text: "Suicide car bombers demolish Iraq's embassy in Beirut with heavy explosives and kill sixty-one victims including Iraqi Ambassador Abdul Razzak Lafta inside the compound.",
      article: dec15CrimesArticles.dec15_crime_3_iraqi_embassy_beirut
    },
    {
      id: "dec15_crime_4",
      year: "2014",
      title: "Sydney Lindt Cafe Hostage Standoff",
      text: "Gunman Man Haron Monis seizes eighteen hostages inside Sydney's Lindt Chocolate Cafe at Martin Place and triggers a tense sixteen-hour standoff across Australia.",
      article: dec15CrimesArticles.dec15_crime_4_sydney_siege
    },
    {
      id: "dec15_crime_5",
      year: "2016",
      title: "Dylann Roof Convicted on Federal Hate Crimes",
      text: "Federal jurors in Charleston convict gunman Dylann Roof on all thirty-three federal hate crime and weapons counts for murdering nine Black churchgoers in South Carolina.",
      article: dec15CrimesArticles.dec15_crime_5_dylann_roof
    }
  ],
  music: [
    {
      id: "dec15_music_1",
      year: "1951",
      title: "Eddy Howard Tops Pop Chart With It's No Sin",
      text: "Bandleader Eddy Howard and His Orchestra hit number one on Billboard's pop chart with ballad It's No Sin and hold the top national slot for eight straight weeks.",
      article: dec15MusicArticles.dec15_music_1_eddy_howard
    },
    {
      id: "dec15_music_2",
      year: "1967",
      title: "The Who Release Concept Album The Who Sell Out",
      text: "Rock quartet The Who release concept album The Who Sell Out with satirical jingles stitched between tracks like an offshore pirate radio broadcast across Britain.",
      article: dec15MusicArticles.dec15_music_2_the_who_sell_out
    },
    {
      id: "dec15_music_3",
      year: "1992",
      title: "Dr. Dre Releases Debut Solo Album The Chronic",
      text: "Producer and rapper Dr. Dre releases debut solo studio album The Chronic in Los Angeles to propel West Coast G-funk beats into mainstream international pop culture.",
      article: dec15MusicArticles.dec15_music_3_dr_dre_chronic
    },
    {
      id: "dec15_music_4",
      year: "2007",
      title: "Celine Dion Closes A New Day Residency",
      text: "Singer Celine Dion closes her five-year residency A New Day at Caesars Palace in Las Vegas after performing seven hundred seventeen shows for three million fans.",
      article: dec15MusicArticles.dec15_music_4_celine_dion_residency
    },
    {
      id: "dec15_music_5",
      year: "2018",
      title: "Ariana Grande Reclaims Hot 100 Number One",
      text: "Pop vocalist Ariana Grande returns to number one on Billboard's Hot 100 singles chart with hit single Thank U, Next and reclaims the top slot across American radio.",
      article: dec15MusicArticles.dec15_music_5_ariana_grande
    }
  ],
  sport: [
    {
      id: "dec15_sport_1",
      year: "1925",
      title: "First NHL Game at Third Madison Square Garden",
      text: "Montreal Canadiens defeat the expansion New York Americans three to one in the first NHL game staged inside Manhattan's newly opened third Madison Square Garden.",
      article: dec15SportArticles.dec15_sport_1_msg_hockey
    },
    {
      id: "dec15_sport_2",
      year: "1935",
      title: "Detroit Lions Capture First NFL Championship",
      text: "Detroit Lions crush the visiting New York Giants twenty-six to seven at University of Detroit Stadium to capture the franchise's first National Football League title.",
      article: dec15SportArticles.dec15_sport_2_detroit_lions
    },
    {
      id: "dec15_sport_3",
      year: "1980",
      title: "Dave Winfield Signs Record Yankees Contract",
      text: "Outfielder Dave Winfield signs a record ten-year contract worth up to twenty-three million dollars with the New York Yankees to become baseball's highest-paid player.",
      article: dec15SportArticles.dec15_sport_3_dave_winfield
    },
    {
      id: "dec15_sport_4",
      year: "2012",
      title: "Arizona Completes Football and Basketball Comebacks",
      text: "Arizona pulls off a rare double comeback as Wildcat teams beat Nevada forty-nine to forty-eight in football before stunning fifth-ranked Florida sixty-five to sixty-four.",
      article: dec15SportArticles.dec15_sport_4_arizona_comeback
    },
    {
      id: "dec15_sport_5",
      year: "2019",
      title: "Tiger Woods Leads US to Presidents Cup Win",
      text: "Playing-captain Tiger Woods leads the United States past the International Team sixteen to fourteen in Melbourne to win an eighth straight Presidents Cup golf title.",
      article: dec15SportArticles.dec15_sport_5_presidents_cup
    }
  ],
  birthdays: [
    {
      year: "37 — 68",
      name: "Nero",
      description: "Fifth Roman emperor who ruled from 54 AD until the collapse of the Julio-Claudian line.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Nero_Glyptothek_Munich_321.jpg/330px-Nero_Glyptothek_Munich_321.jpg",
      article: dec15BirthdaysArticles.dec15_bday_nero
    },
    {
      year: "1832 — 1923",
      name: "Gustave Eiffel",
      description: "French civil engineer renowned for the Eiffel Tower, major bridges, and the Statue of Liberty frame.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Gustave_Eiffel_1888_Nadar2.jpg/330px-Gustave_Eiffel_1888_Nadar2.jpg",
      article: dec15BirthdaysArticles.dec15_bday_gustave_eiffel
    },
    {
      year: "1852 — 1908",
      name: "Henri Becquerel",
      description: "French physicist and Nobel laureate who discovered spontaneous radioactivity in uranium salts.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Paul_Nadar_-_Henri_Becquerel.jpg/330px-Paul_Nadar_-_Henri_Becquerel.jpg",
      article: dec15BirthdaysArticles.dec15_bday_henri_becquerel
    },
    {
      year: "1859 — 1917",
      name: "L. L. Zamenhof",
      description: "Polish ophthalmologist who created the international auxiliary language Esperanto in 1887.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Zamenhof_portreto.jpg/330px-Zamenhof_portreto.jpg",
      article: dec15BirthdaysArticles.dec15_bday_l_l_zamenhof
    },
    {
      year: "1892 — 1976",
      name: "J. Paul Getty",
      description: "American oil industrialist and art collector whose fortune endowed the J. Paul Getty Museum.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/JP_Getty_1944_%28cropped%29_%282%29.jpg/330px-JP_Getty_1944_%28cropped%29_%282%29.jpg",
      article: dec15BirthdaysArticles.dec15_bday_j_paul_getty
    },
    {
      year: "1907 — 2012",
      name: "Oscar Niemeyer",
      description: "Brazilian modernist architect celebrated for designing the civic monuments of capital Brasília.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Oscar_Niemeyer_1968b.jpg/330px-Oscar_Niemeyer_1968b.jpg",
      article: dec15BirthdaysArticles.dec15_bday_oscar_niemeyer
    }
  ],
  celebrities: [
    {
      year: "1949",
      name: "Don Johnson",
      description: "American actor acclaimed for starring as Sonny Crockett in Miami Vice and Nash Bridges.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Don_Johnson_TIFF_2019.jpg/330px-Don_Johnson_TIFF_2019.jpg",
      article: dec15CelebritiesArticles.dec15_celeb_don_johnson
    },
    {
      year: "1955",
      name: "Paul Simonon",
      description: "English bassist, songwriter, and visual artist renowned as a founding member of The Clash.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Paul_Simonon_mg_6692_crop.jpg/330px-Paul_Simonon_mg_6692_crop.jpg",
      article: dec15CelebritiesArticles.dec15_celeb_paul_simonon
    },
    {
      year: "1979",
      name: "Adam Brody",
      description: "American actor known for playing Seth Cohen on The O.C. and starring in Nobody Wants This.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Adam_Brody_-_Everyone_Is_Lying_to_You_for_Money.jpg/330px-Adam_Brody_-_Everyone_Is_Lying_to_You_for_Money.jpg",
      article: dec15CelebritiesArticles.dec15_celeb_adam_brody
    },
    {
      year: "1981",
      name: "Michelle Dockery",
      description: "English stage and screen actress acclaimed as Lady Mary Crawley in Downton Abbey.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Michelle_Dockery_2019.jpg/330px-Michelle_Dockery_2019.jpg",
      article: dec15CelebritiesArticles.dec15_celeb_michelle_dockery
    },
    {
      year: "1982",
      name: "Charlie Cox",
      description: "British actor celebrated for portraying Matt Murdock and Daredevil alongside stage roles.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Charlie_Cox_at_MCM_Brum_26_04.jpg/330px-Charlie_Cox_at_MCM_Brum_26_04.jpg",
      article: dec15CelebritiesArticles.dec15_celeb_charlie_cox
    },
    {
      year: "1986",
      name: "Keylor Navas",
      description: "Costa Rican goalkeeper who won three consecutive Champions League titles at Real Madrid.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Keylor_Navas_2018_%28cropped%29.jpg/330px-Keylor_Navas_2018_%28cropped%29.jpg",
      article: dec15CelebritiesArticles.dec15_celeb_keylor_navas
    }
  ],
  deaths: [
    {
      year: "1831 — 1890",
      name: "Sitting Bull",
      description: "Hunkpapa Lakota spiritual chief and leader during the Great Sioux War.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Sitting_Bull_by_D_F_Barry_ca_1883_Dakota_Territory.jpg/330px-Sitting_Bull_by_D_F_Barry_ca_1883_Dakota_Territory.jpg",
      article: dec15DeathsArticles.dec15_death_sitting_bull
    },
    {
      year: "1900 — 1958",
      name: "Wolfgang Pauli",
      description: "Austrian-born theoretical physicist awarded the 1945 Nobel Prize for his exclusion principle.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/43/Pauli.jpg",
      article: dec15DeathsArticles.dec15_death_wolfgang_pauli
    },
    {
      year: "1899 — 1962",
      name: "Charles Laughton",
      description: "English-American actor and director acclaimed for Henry VIII and The Night of the Hunter.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Charles_Laughton-publicity2.JPG/330px-Charles_Laughton-publicity2.JPG",
      article: dec15DeathsArticles.dec15_death_charles_laughton
    },
    {
      year: "1901 — 1966",
      name: "Walt Disney",
      description: "American animation pioneer, film producer, and co-founder of Walt Disney Productions.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Walt_Disney_1946_%28cropped2%29.JPG/330px-Walt_Disney_1946_%28cropped2%29.JPG",
      article: dec15DeathsArticles.dec15_death_walt_disney
    },
    {
      year: "1922 — 2010",
      name: "Blake Edwards",
      description: "American film director and screenwriter behind Breakfast at Tiffany's and The Pink Panther.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Blake_Edwards_1966.jpg/330px-Blake_Edwards_1966.jpg",
      article: dec15DeathsArticles.dec15_death_blake_edwards
    },
    {
      year: "1949 — 2011",
      name: "Christopher Hitchens",
      description: "British-American essayist, journalist, and polemicist known for political and secular criticism.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/16/Christopher_Hitchens_crop_2.jpg",
      article: dec15DeathsArticles.dec15_death_christopher_hitchens
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1831 — 1890",
      name: "Sitting Bull",
      description: "Hunkpapa Lakota spiritual chief and leader during the Great Sioux War.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Sitting_Bull_by_D_F_Barry_ca_1883_Dakota_Territory.jpg/330px-Sitting_Bull_by_D_F_Barry_ca_1883_Dakota_Territory.jpg",
      article: dec15DeathsArticles.dec15_death_sitting_bull
    },
    {
      year: "1900 — 1958",
      name: "Wolfgang Pauli",
      description: "Austrian-born theoretical physicist awarded the 1945 Nobel Prize for his exclusion principle.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/43/Pauli.jpg",
      article: dec15DeathsArticles.dec15_death_wolfgang_pauli
    },
    {
      year: "1899 — 1962",
      name: "Charles Laughton",
      description: "English-American actor and director acclaimed for Henry VIII and The Night of the Hunter.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Charles_Laughton-publicity2.JPG/330px-Charles_Laughton-publicity2.JPG",
      article: dec15DeathsArticles.dec15_death_charles_laughton
    },
    {
      year: "1901 — 1966",
      name: "Walt Disney",
      description: "American animation pioneer, film producer, and co-founder of Walt Disney Productions.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Walt_Disney_1946_%28cropped2%29.JPG/330px-Walt_Disney_1946_%28cropped2%29.JPG",
      article: dec15DeathsArticles.dec15_death_walt_disney
    },
    {
      year: "1922 — 2010",
      name: "Blake Edwards",
      description: "American film director and screenwriter behind Breakfast at Tiffany's and The Pink Panther.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Blake_Edwards_1966.jpg/330px-Blake_Edwards_1966.jpg",
      article: dec15DeathsArticles.dec15_death_blake_edwards
    },
    {
      year: "1949 — 2011",
      name: "Christopher Hitchens",
      description: "British-American essayist, journalist, and polemicist known for political and secular criticism.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/16/Christopher_Hitchens_crop_2.jpg",
      article: dec15DeathsArticles.dec15_death_christopher_hitchens
    }
  ],
  recordsBroken: [
    {
      year: "1970",
      title: "Venera 7 Transmits First Data From Venus Surface",
      text: "Soviet lander Venera 7 touches down safely on Venus to transmit the first telemetry data ever received from another planet's surface."
    },
    {
      year: "2010",
      title: "Chinese Relay Quartet Sets Swimming World Record",
      text: "China's women's swimming quartet clocks seven minutes thirty-five point nine-four seconds in Dubai to smash the short-course four-by-two-hundred-meter freestyle relay world record."
    },
    {
      year: "2021",
      title: "First Recorded December Derecho Strikes Midwest",
      text: "An extraordinary midwestern storm unleashes America's first recorded December derecho alongside more than one hundred twenty tornadoes across central plains states."
    },
    {
      year: "2024",
      title: "Photographer Sets Long Distance Line of Sight Record",
      text: "Photographer Richard Jezik captures Georgia's Mount Shkhara from Karagol in Turkey across four hundred ninety-three kilometers for a world line-of-sight observation record."
    },
    {
      year: "2025",
      title: "Architect Unveils Record Leaf Print Painting in Accra",
      text: "Architect Sharon Dede Padi earns a Guinness World Record in Accra for unveiling a massive fifty-four-point-three-square-meter leaf-print painting at Ghana's National Theatre."
    }
  ],
  weddings: [
    {
      year: "1785",
      text: "Prince George of Wales secretly marries twice-widowed Roman Catholic socialite Maria Fitzherbert inside her London townhouse on Park Street."
    },
    {
      year: "1955",
      text: "Television comedian Carol Burnett weds fellow UCLA theater student and actor Don Saroyan during a modest winter wedding ceremony."
    },
    {
      year: "1960",
      text: "King Baudouin of Belgium enters into marriage with Spanish noblewoman Fabiola de Mora y Aragón during grand royal state ceremonies in Brussels."
    },
    {
      year: "1961",
      text: "Crooner Andy Williams exchanges wedding vows with French-born singer and actress Claudine Longet to launch a twelve-year marriage."
    },
    {
      year: "1990",
      text: "Rock vocalist Rod Stewart unites in marriage with New Zealand fashion model Rachel Hunter inside a Beverly Hills ceremony."
    }
  ],
  divorces: [
    {
      year: "1809",
      text: "Emperor Napoleon Bonaparte formally dissolves marriage with Empress Joséphine de Beauharnais before the French Senate over lacking an imperial heir."
    },
    {
      year: "2010",
      text: "Television actor Dylan Walsh files for divorce from actress Joanna Going in Los Angeles after six years of married life."
    },
    {
      year: "2017",
      text: "Former Spice Girls singer Melanie Brown finalizes divorce from film producer Stephen Belafonte before a Los Angeles superior court judge."
    },
    {
      year: "2021",
      text: "Basketball Hall of Famer Scottie Pippen formally divorces television personality Larsa Pippen after a judge approves their finalized settlement agreement."
    },
    {
      year: "2023",
      text: "Grammy-winning songwriter Jason Isbell ends marriage to violinist Amanda Shires by filing divorce papers in Williamson County, Tennessee."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Christopher Hitchens",
        year: "1949 — 2011",
        description: "British-American essayist, journalist, and polemicist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/16/Christopher_Hitchens_crop_2.jpg",
        article: dec15DeathsArticles.dec15_death_christopher_hitchens
      }
    ],
    scientists: [
      {
        name: "Henri Becquerel",
        year: "1852 — 1908",
        description: "French physicist and discoverer of spontaneous radioactivity.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Paul_Nadar_-_Henri_Becquerel.jpg/330px-Paul_Nadar_-_Henri_Becquerel.jpg",
        article: dec15BirthdaysArticles.dec15_bday_henri_becquerel
      },
      {
        name: "Wolfgang Pauli",
        year: "1900 — 1958",
        description: "Austrian-born theoretical physicist and Nobel laureate.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/43/Pauli.jpg",
        article: dec15DeathsArticles.dec15_death_wolfgang_pauli
      }
    ],
    revolutionaries: [
      {
        name: "Sitting Bull",
        year: "1831 — 1890",
        description: "Hunkpapa Lakota chief and spiritual leader.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Sitting_Bull_by_D_F_Barry_ca_1883_Dakota_Territory.jpg/330px-Sitting_Bull_by_D_F_Barry_ca_1883_Dakota_Territory.jpg",
        article: dec15DeathsArticles.dec15_death_sitting_bull
      }
    ],
    kings: [
      {
        name: "Nero",
        year: "37 — 68",
        description: "Fifth Roman Emperor.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Nero_Glyptothek_Munich_321.jpg/330px-Nero_Glyptothek_Munich_321.jpg",
        article: dec15BirthdaysArticles.dec15_bday_nero
      }
    ],
    inventors: [
      {
        name: "Gustave Eiffel",
        year: "1832 — 1923",
        description: "French civil engineer and structural pioneer.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Gustave_Eiffel_1888_Nadar2.jpg/330px-Gustave_Eiffel_1888_Nadar2.jpg",
        article: dec15BirthdaysArticles.dec15_bday_gustave_eiffel
      },
      {
        name: "L. L. Zamenhof",
        year: "1859 — 1917",
        description: "Creator of the Esperanto language.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Zamenhof_portreto.jpg/330px-Zamenhof_portreto.jpg",
        article: dec15BirthdaysArticles.dec15_bday_l_l_zamenhof
      }
    ],
    notable: [
      {
        name: "Oscar Niemeyer",
        year: "1907 — 2012",
        description: "Brazilian modernist architect.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Oscar_Niemeyer_1968b.jpg/330px-Oscar_Niemeyer_1968b.jpg",
        article: dec15BirthdaysArticles.dec15_bday_oscar_niemeyer
      },
      {
        name: "Walt Disney",
        year: "1901 — 1966",
        description: "American animation pioneer and producer.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Walt_Disney_1946_%28cropped2%29.JPG/330px-Walt_Disney_1946_%28cropped2%29.JPG",
        article: dec15DeathsArticles.dec15_death_walt_disney
      }
    ]
  },
  quote: {
    text: "Waste no more time arguing about what a good man should be. Be one.",
    author: "Marcus Aurelius"
  },
  quotes: [
    {
      text: "Waste no more time arguing about what a good man should be. Be one.",
      author: "Marcus Aurelius"
    },
    {
      text: "Do the best you can until you know better. Then when you know better, do better.",
      author: "Maya Angelou"
    },
    {
      text: "It always seems impossible until it's done.",
      author: "Nelson Mandela"
    },
    {
      text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
      author: "Marie Curie"
    }
  ],
  trending: [
    "US Bill of Rights",
    "Gemini 6A Rendezvous",
    "Battle of Nashville",
    "Walt Disney",
    "Gone with the Wind"
  ],
  didYouKnow: {
    year: "1945",
    text: "Following Japan's wartime surrender, Allied commander Douglas MacArthur issued the Shinto Directive that abolished state-sponsored Shinto nationwide. The sweeping order ended public treasury funding for shrines, banned nationalist religious instruction inside state schools, and separated faith from imperial governance so citizens could worship freely."
  },
  funFact: {
    year: "1979",
    text: "Canadian journalists Chris Haney and Scott Abbott sat down to play Scrabble in Montreal, only to discover several letter tiles missing from their box. Rather than quit, the inventive pair brainstormed a brand-new trivia board game that afternoon and sketched Trivial Pursuit on paper."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "37 — 68",
        name: "Nero",
        description: "Roman emperor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Nero_Glyptothek_Munich_321.jpg/330px-Nero_Glyptothek_Munich_321.jpg",
        article: dec15BirthdaysArticles.dec15_bday_nero
      },
      {
        year: "1832 — 1923",
        name: "Gustave Eiffel",
        description: "French civil engineer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Gustave_Eiffel_1888_Nadar2.jpg/330px-Gustave_Eiffel_1888_Nadar2.jpg",
        article: dec15BirthdaysArticles.dec15_bday_gustave_eiffel
      },
      {
        year: "1852 — 1908",
        name: "Henri Becquerel",
        description: "Nobel physicist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Paul_Nadar_-_Henri_Becquerel.jpg/330px-Paul_Nadar_-_Henri_Becquerel.jpg",
        article: dec15BirthdaysArticles.dec15_bday_henri_becquerel
      },
      {
        year: "1859 — 1917",
        name: "L. L. Zamenhof",
        description: "Esperanto creator",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Zamenhof_portreto.jpg/330px-Zamenhof_portreto.jpg",
        article: dec15BirthdaysArticles.dec15_bday_l_l_zamenhof
      },
      {
        year: "1892 — 1976",
        name: "J. Paul Getty",
        description: "Oil industrialist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/JP_Getty_1944_%28cropped%29_%282%29.jpg/330px-JP_Getty_1944_%28cropped%29_%282%29.jpg",
        article: dec15BirthdaysArticles.dec15_bday_j_paul_getty
      },
      {
        year: "1907 — 2012",
        name: "Oscar Niemeyer",
        description: "Brazilian architect",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Oscar_Niemeyer_1968b.jpg/330px-Oscar_Niemeyer_1968b.jpg",
        article: dec15BirthdaysArticles.dec15_bday_oscar_niemeyer
      }
    ],
    historicalFact: {
      text: "A pre-dawn fire swept through Washington's Blodget's Hotel, which housed the United States Patent Office, and destroyed nearly ten thousand federal patent records alongside seven thousand wooden invention models stored inside.",
      year: "1836"
    },
    todaysStars: [
      {
        year: "1949",
        name: "Don Johnson",
        description: "American actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Don_Johnson_TIFF_2019.jpg/330px-Don_Johnson_TIFF_2019.jpg",
        article: dec15CelebritiesArticles.dec15_celeb_don_johnson
      },
      {
        year: "1955",
        name: "Paul Simonon",
        description: "The Clash bassist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Paul_Simonon_mg_6692_crop.jpg/330px-Paul_Simonon_mg_6692_crop.jpg",
        article: dec15CelebritiesArticles.dec15_celeb_paul_simonon
      },
      {
        year: "1979",
        name: "Adam Brody",
        description: "American actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Adam_Brody_-_Everyone_Is_Lying_to_You_for_Money.jpg/330px-Adam_Brody_-_Everyone_Is_Lying_to_You_for_Money.jpg",
        article: dec15CelebritiesArticles.dec15_celeb_adam_brody
      },
      {
        year: "1981",
        name: "Michelle Dockery",
        description: "English actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Michelle_Dockery_2019.jpg/330px-Michelle_Dockery_2019.jpg",
        article: dec15CelebritiesArticles.dec15_celeb_michelle_dockery
      },
      {
        year: "1982",
        name: "Charlie Cox",
        description: "British actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Charlie_Cox_at_MCM_Brum_26_04.jpg/330px-Charlie_Cox_at_MCM_Brum_26_04.jpg",
        article: dec15CelebritiesArticles.dec15_celeb_charlie_cox
      },
      {
        year: "1986",
        name: "Keylor Navas",
        description: "Costa Rican goalkeeper",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Keylor_Navas_2018_%28cropped%29.jpg/330px-Keylor_Navas_2018_%28cropped%29.jpg",
        article: dec15CelebritiesArticles.dec15_celeb_keylor_navas
      }
    ],
    inventionArchive: [
      {
        year: "1896",
        text: "Engineer Herman Hollerith introduces electric punch-card tabulating machines under a St. Petersburg contract to automate data processing for Imperial Russia's national census."
      },
      {
        year: "1903",
        text: "Street food vendor Italo Marchiony invents a specialized hinged baking apparatus in New York that molds crisp edible wafer cups for ice cream."
      },
      {
        year: "1906",
        text: "London's underground railway authority opens the deep-level Piccadilly line across twenty-two stations linking busy neighborhoods from Finsbury Park to Hammersmith."
      },
      {
        year: "1964",
        text: "Digital Equipment founder Kenneth Olsen designs a magnetic-core memory array system in Massachusetts that anchors reliable random-access digital computing for decades."
      },
      {
        year: "2009",
        text: "Aerospace giant Boeing demonstrates its composite-bodied 787 Dreamliner during an inaugural three-hour maiden test flight from Paine Field in Everett, Washington."
      },
      {
        year: "2023",
        text: "China's space program launches the high-orbit optical remote-sensing satellite Yaogan-41 aboard a Long March-5 carrier rocket from Hainan's coastal Wenchang launch site."
      }
    ],
    historicalRecords: [
      {
        year: "1970",
        text: "Soviet lander Venera 7 touches down safely on Venus to transmit the first telemetry data ever received from another planet's surface."
      },
      {
        year: "2010",
        text: "China's women's swimming quartet clocks seven minutes thirty-five point nine-four seconds in Dubai to smash the short-course four-by-two-hundred-meter freestyle relay world record."
      },
      {
        year: "2021",
        text: "An extraordinary midwestern storm unleashes America's first recorded December derecho alongside more than one hundred twenty tornadoes across central plains states."
      },
      {
        year: "2024",
        text: "Photographer Richard Jezik captures Georgia's Mount Shkhara from Karagol in Turkey across four hundred ninety-three kilometers for a world line-of-sight observation record."
      },
      {
        year: "2025",
        text: "Architect Sharon Dede Padi earns a Guinness World Record in Accra for unveiling a massive fifty-four-point-three-square-meter leaf-print painting at Ghana's National Theatre."
      }
    ]
  }
};
