import { DayData } from "../../types";
import { dec28EventsArticles } from "./dec28/eventsArticles";
import { dec28FirstTimeArticles } from "./dec28/firstTimeArticles";
import { dec28WarArticles } from "./dec28/warArticles";
import { dec28FilmArticles } from "./dec28/filmArticles";
import { dec28CrimesArticles } from "./dec28/crimesArticles";
import { dec28MusicArticles } from "./dec28/musicArticles";
import { dec28SportArticles } from "./dec28/sportArticles";
import { dec28BirthdaysArticles } from "./dec28/birthdaysArticles";
import { dec28CelebritiesArticles } from "./dec28/celebritiesArticles";
import { dec28DeathsArticles } from "./dec28/deathsArticles";

export const December28Data: DayData = {
  date: "December 28",
  headline: "Westminster Abbey Consecrated, Lumière Cinema Debuts, and Endangered Species Act Signed",
  events: [
    {
      id: "dec28_1",
      year: "1065",
      title: "King Edward the Confessor Consecrates Romanesque Westminster Abbey in London",
      imageLabel: "Consecration of Westminster Abbey",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/79/Westminster_Abbey_by_Canaletto%2C_1749.jpg",
      featuredImage: {
        title: "Consecration of Westminster Abbey",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/79/Westminster_Abbey_by_Canaletto%2C_1749.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Westminster_Abbey",
        credit: "Wikimedia Commons"
      },
      text: "Westminster Abbey is consecrated in London under King Edward the Confessor as a grand Romanesque abbey destined to host English royal coronations for centuries.\n[FEATURED_IMAGE]\nTitle: Consecration of Westminster Abbey\nURL: https://upload.wikimedia.org/wikipedia/commons/7/79/Westminster_Abbey_by_Canaletto%2C_1749.jpg\nCaption: A 1749 painting by Canaletto shows Westminster Abbey rising above London, centuries after its December 28, 1065 consecration under King Edward the Confessor.\n[/FEATURED_IMAGE]",
      article: dec28EventsArticles.dec28_1_westminster_abbey_1065
    },
    {
      id: "dec28_2",
      year: "1879",
      title: "Storm Winds Collapse Tay Rail Bridge Killing Seventy Five Passengers in Scotland",
      text: "Violent storm winds collapse the central girders of the Tay Bridge near Dundee in Scotland and plunge a night passenger train into the firth below with seventy-five dead.",
      article: dec28EventsArticles.dec28_2_tay_bridge_disaster_1879
    },
    {
      id: "dec28_3",
      year: "1885",
      title: "Delegates Gather in Bombay to Found the Indian National Congress",
      text: "Seventy-two delegates gather in Bombay under organizer Allan Octavian Hume to open the first Indian National Congress session and launch a long campaign for self-rule.",
      article: dec28EventsArticles.dec28_3_indian_national_congress_1885
    },
    {
      id: "dec28_4",
      year: "1973",
      title: "President Richard Nixon Signs Federal Endangered Species Act Into Law",
      text: "President Richard Nixon signs the Endangered Species Act into federal law and gives agencies broad authority to shield threatened wildlife and critical habitats nationwide.",
      article: dec28EventsArticles.dec28_4_endangered_species_act_1973
    },
    {
      id: "dec28_5",
      year: "2014",
      title: "Indonesia AirAsia Flight 8501 Crashes Into Java Sea During Severe Storm",
      text: "Indonesia AirAsia Flight 8501 plunges into the Java Sea during stormy weather en route from Surabaya to Singapore, claiming all 162 passengers and crew aboard.",
      article: dec28EventsArticles.dec28_5_airasia_flight_8501_2014
    },
    {
      id: "dec28_6",
      year: "2017",
      title: "Economic Protests Spark Nationwide Dey Demonstrations Across Iranian Cities",
      text: "Street protests triggered by soaring food prices erupt in Mashhad and spread rapidly across Iranian cities, launching the widespread 2017-2018 Dey unrest.",
      article: dec28EventsArticles.dec28_6_iran_dey_protests_2017
    }
  ],
  firstTimeEver: [
    {
      id: "dec28_fte_1",
      year: "1832",
      title: "John C Calhoun Resigns Becoming First Vice President to Quit Office",
      text: "John C. Calhoun resigns amid the Nullification Crisis over federal tariffs, becoming the first vice president in United States history to leave office voluntarily.",
      article: dec28FirstTimeArticles.dec28_fte_1_calhoun_resigns_1832
    },
    {
      id: "dec28_fte_2",
      year: "1836",
      title: "Spain Signs Treaty in Madrid Formally Recognizing Mexico as Sovereign Republic",
      text: "Diplomats sign the Santa María-Calatrava Treaty in Madrid, marking the first formal recognition by Spain of independent Mexico fifteen years after war ended.",
      article: dec28FirstTimeArticles.dec28_fte_2_spain_recognizes_mexico_1836
    },
    {
      id: "dec28_fte_3",
      year: "1918",
      title: "Dublin Voters Elect Constance Markievicz First Woman in British Parliament",
      text: "Sinn Féin candidate Constance Markievicz wins Dublin St Patrick's to become the first woman elected to the British House of Commons, though she abstains to sit in Dáil Éireann.",
      article: dec28FirstTimeArticles.dec28_fte_3_constance_markievicz_1918
    },
    {
      id: "dec28_fte_4",
      year: "1967",
      title: "Muriel Siebert Buys Seat Becoming First Woman on New York Stock Exchange",
      text: "Financier Muriel Siebert purchases a seat for $445,000, breaking nearly two centuries of male exclusivity as the first female member of the New York Stock Exchange.",
      article: dec28FirstTimeArticles.dec28_fte_4_muriel_siebert_nyse_1967
    },
    {
      id: "dec28_fte_5",
      year: "2007",
      title: "Lebanese Mountaineer Maxime Chaya Becomes First Middle Eastern South Pole Skier",
      text: "Explorer Maxime Chaya reaches the geographic South Pole after a forty-seven-day Antarctic ski trek, completing the first solo expedition by a Lebanese and Middle Eastern climber.",
      article: dec28FirstTimeArticles.dec28_fte_5_maxime_chaya_south_pole_2007
    },
    {
      id: "dec28_fte_6",
      year: "2020",
      title: "College Student Arya Rajendran Sworn In as India Youngest City Mayor",
      text: "Twenty-one-year-old mathematics student Arya Rajendran takes the oath as Mayor of Thiruvananthapuram in Kerala, becoming the youngest city mayor in Indian history.",
      article: dec28FirstTimeArticles.dec28_fte_6_arya_rajendran_mayor_2020
    }
  ],
  war: [
    {
      id: "dec28_war_1",
      year: "1478",
      title: "Outnumbered Swiss Forces Defeat Duchy of Milan Army at Giornico",
      text: "A small Swiss Confederate garrison ambushes advancing Milanese troops along icy Alpine slopes at Giornico, winning a stunning winter victory that protects Swiss trade passes.",
      article: dec28WarArticles.dec28_war_1_battle_of_giornico_1478
    },
    {
      id: "dec28_war_2",
      year: "1659",
      title: "Maratha Commander Chhatrapati Shivaji Defeats Adilshahi Army Near Kolhapur",
      text: "Maratha leader Shivaji outmaneuvers a much larger Adilshahi force under Rustam Zaman near Kolhapur, expanding Maratha momentum weeks after the fall of Afzal Khan.",
      article: dec28WarArticles.dec28_war_2_shivaji_kolhapur_1659
    },
    {
      id: "dec28_war_3",
      year: "1835",
      title: "Seminole Warriors Ambush Major Francis Dade Column Opening Second Seminole War",
      text: "Seminole warriors ambush Major Francis Dade's column along a central Florida trail, wiping out nearly all 108 soldiers and igniting the costly Second Seminole War.",
      article: dec28WarArticles.dec28_war_3_dade_battle_florida_1835
    },
    {
      id: "dec28_war_4",
      year: "1943",
      title: "Canadian Infantry Clears Ruined Adriatic Port of Ortona Ending Bitter Battle",
      text: "After eight brutal days of house-to-house combat known as Little Stalingrad, Canadian troops secure the shattered coastal town of Ortona from German paratroopers.",
      article: dec28WarArticles.dec28_war_4_battle_of_ortona_1943
    },
    {
      id: "dec28_war_5",
      year: "2006",
      title: "Ethiopian and Somali Government Forces Enter Mogadishu Ending Islamist Rule",
      text: "Backed by Ethiopian tanks and air support, Somalia's transitional government enters Mogadishu as fighters of the Islamic Courts Union withdraw southward.",
      article: dec28WarArticles.dec28_war_5_ethiopia_enters_mogadishu_2006
    },
    {
      id: "dec28_war_6",
      year: "2011",
      title: "Turkish Airstrike Kills Thirty Four Kurdish Villagers Near Roboski Border",
      text: "Turkish F-16 jets strike a column of Kurdish civilians crossing the Iraqi border near Roboski in Şırnak province, killing thirty-four villagers in a tragic misidentification.",
      article: dec28WarArticles.dec28_war_6_roboski_airstrike_2011
    }
  ],
  film: [
    {
      id: "dec28_film_1",
      year: "1895",
      title: "Auguste and Louis Lumière Hold First Paid Cinema Screening in Paris",
      text: "Auguste and Louis Lumière stage the world's first commercial public movie screening at the Grand Café in Paris, projecting ten short Cinématographe reels to stunned spectators.",
      article: dec28FilmArticles.dec28_film_1_lumiere_grand_cafe_1895
    },
    {
      id: "dec28_film_2",
      year: "1981",
      title: "BBC One Airs Doctor Who Spinoff Holiday Special K Nine and Company",
      text: "Elisabeth Sladen returns as Sarah Jane Smith opposite the robotic dog K-9 in the festive BBC One pilot A Girl's Best Friend, earning solid holiday ratings.",
      article: dec28FilmArticles.dec28_film_2_k9_and_company_1981
    },
    {
      id: "dec28_film_3",
      year: "1994",
      title: "Nicholas Hytner Releases The Madness of King George Across American Cinemas",
      text: "Nigel Hawthorne and Helen Mirren open in Nicholas Hytner's acclaimed historical drama The Madness of King George, winning four Academy Award nominations and BAFTA praise.",
      article: dec28FilmArticles.dec28_film_3_madness_of_king_george_1994
    },
    {
      id: "dec28_film_4",
      year: "2018",
      title: "Netflix Releases Interactive Science Fiction Feature Black Mirror Bandersnatch Worldwide",
      text: "Charlie Brooker and David Slade debut the choose-your-own-adventure film Black Mirror: Bandersnatch on Netflix, allowing viewers to steer young programmer Stefan's fate.",
      article: dec28FilmArticles.dec28_film_4_black_mirror_bandersnatch_2018
    },
    {
      id: "dec28_film_5",
      year: "2023",
      title: "Netflix Launches Stop Motion Cozy Series Pokémon Concierge Across Global Markets",
      text: "Dwarf Studio and The Pokémon Company premiere the handcrafted stop-motion series Pokémon Concierge on Netflix, following Haru and Psyduck at a tranquil island resort.",
      article: dec28FilmArticles.dec28_film_5_pokemon_concierge_2023
    }
  ],
  crimes: [
    {
      id: "dec28_crime_1",
      year: "1984",
      title: "Louisiana Executes Convicted Murderer Robert Lee Willie at Angola Prison",
      text: "Louisiana executes Robert Lee Willie in the electric chair at Angola Prison for the 1980 murder of Faith Hathaway, a case later dramatized in the film Dead Man Walking.",
      article: dec28CrimesArticles.dec28_crime_1_robert_lee_willie_1984
    },
    {
      id: "dec28_crime_2",
      year: "1987",
      title: "Gunman Ronald Gene Simmons Surrenders Ending Arkansas Weeklong Killing Spree",
      text: "After shooting strangers in Russellville offices, Ronald Gene Simmons surrenders calmly to police, who uncover fourteen murdered relatives at his rural Arkansas home.",
      article: dec28CrimesArticles.dec28_crime_2_ronald_gene_simmons_1987
    },
    {
      id: "dec28_crime_3",
      year: "1992",
      title: "Contract Gunmen Assassinate Steel Plant Director Alexander Svichinsky in Kazakhstan",
      text: "Hired assassins shoot Karaganda Metallurgical Combine director Alexander Svichinsky with a sawed-off shotgun in Temirtau, independent Kazakhstan's first major contract killing.",
      article: dec28CrimesArticles.dec28_crime_3_alexander_svichinsky_1992
    },
    {
      id: "dec28_crime_4",
      year: "2002",
      title: "Gunman Assassinates Yemeni Opposition Leader Jarallah Omar Inside Sanaa Hall",
      text: "An armed assailant walks onto the stage during an Islamist party conference in Sanaa and shoots Yemeni Socialist Party leader Jarallah Omar dead at close range.",
      article: dec28CrimesArticles.dec28_crime_4_jarallah_omar_sanaa_2002
    },
    {
      id: "dec28_crime_5",
      year: "2009",
      title: "Suicide Bomber Strikes Karachi Ashura Procession Killing Over Forty Marchers",
      text: "A suicide bomber detonates explosives inside the main Ashura procession on M. A. Jinnah Road in Karachi, killing more than forty mourners and sparking citywide unrest.",
      article: dec28CrimesArticles.dec28_crime_5_karachi_ashura_bombing_2009
    }
  ],
  music: [
    {
      id: "dec28_music_1",
      year: "1968",
      title: "The Beatles Double LP White Album Reaches Number One on Billboard Chart",
      text: "The Beatles' sprawling thirty-track self-titled double album known as the White Album climbs to number one on the Billboard 200, beginning a nine-week stay at the summit.",
      article: dec28MusicArticles.dec28_music_1_beatles_white_album_1968
    },
    {
      id: "dec28_music_2",
      year: "1977",
      title: "Electronic Punk Duo Suicide Releases Self Titled Debut on Red Star Records",
      text: "Alan Vega and Martin Rev release Suicide's stark self-titled debut LP on Red Star Records, fusing pulsing primitive synthesizers and raw rockabilly vocal dread.",
      article: dec28MusicArticles.dec28_music_2_suicide_debut_album_1977
    },
    {
      id: "dec28_music_3",
      year: "1999",
      title: "Jay Z Releases Fourth Studio Album Life and Times of S Carter",
      text: "Brooklyn rapper Jay-Z drops Vol. 3... Life and Times of S. Carter via Roc-A-Fella and Def Jam, riding Big Pimpin' to a number-one Billboard 200 debut.",
      article: dec28MusicArticles.dec28_music_3_jayz_vol_3_1999
    },
    {
      id: "dec28_music_4",
      year: "2013",
      title: "Eminem and Rihanna Top Hot 100 as Beyonce Rules Billboard Album Chart",
      text: "Eminem and Rihanna hold Hot 100 number one with The Monster during the same chart week Beyoncé's unannounced visual album debuts atop the Billboard 200.",
      article: dec28MusicArticles.dec28_music_4_eminem_rihanna_beyonce_2013
    },
    {
      id: "dec28_music_5",
      year: "2019",
      title: "Mariah Carey Holiday Classic Extends Record Run Atop Billboard Hot 100",
      text: "Twenty-five years after its initial 1994 release, Mariah Carey's All I Want for Christmas Is You secures a second straight week atop the Billboard Hot 100.",
      article: dec28MusicArticles.dec28_music_5_mariah_carey_christmas_2019
    }
  ],
  sport: [
    {
      id: "dec28_sport_1",
      year: "1944",
      title: "Maurice Richard Scores Eight Points in Single NHL Game After Moving Day",
      text: "After hauling family furniture all morning, Montreal's Maurice Richard nets five goals and three assists in a 9-1 win over Detroit for an NHL single-game record eight points.",
      article: dec28SportArticles.dec28_sport_1_maurice_richard_eight_points_1944
    },
    {
      id: "dec28_sport_2",
      year: "1958",
      title: "Baltimore Colts Beat New York Giants in First NFL Sudden Death Final",
      text: "Alan Ameche plunges in from the one-yard line in overtime to lift Baltimore past New York 23-17 at Yankee Stadium in 'The Greatest Game Ever Played.'",
      article: dec28SportArticles.dec28_sport_2_nfl_championship_colts_giants_1958
    },
    {
      id: "dec28_sport_3",
      year: "1975",
      title: "Roger Staubach Launches Original Hail Mary Touchdown Pass to Drew Pearson",
      text: "Dallas quarterback Roger Staubach heaves a 50-yard prayer to Drew Pearson with 24 seconds left to stun Minnesota 17-14 and coin sports' famous Hail Mary phrase.",
      article: dec28SportArticles.dec28_sport_3_staubach_pearson_hail_mary_1975
    },
    {
      id: "dec28_sport_4",
      year: "2003",
      title: "Jamal Lewis Finishes Season With Historic Rushing Total for Baltimore Ravens",
      text: "Baltimore running back Jamal Lewis grinds out 114 yards in an overtime win over Pittsburgh to finish the NFL season with 2,066 rushing yards, second all time.",
      article: dec28SportArticles.dec28_sport_4_jamal_lewis_2066_yards_2003
    },
    {
      id: "dec28_sport_5",
      year: "2008",
      title: "Green Bay Packers Beat Detroit Lions Completing First NFL Zero Win Season",
      text: "Green Bay defeats Detroit 31-21 at Lambeau Field, sealing the Lions' unwanted place in history as the first NFL franchise to finish a 16-game schedule at 0-16.",
      article: dec28SportArticles.dec28_sport_5_detroit_lions_0_16_season_2008
    }
  ],
  birthdays: [
    {
      year: "1856 - 1924",
      name: "Woodrow Wilson",
      description: "28th President of the United States who enacted the Federal Reserve Act, led during World War I, and championed the League of Nations.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/President_Woodrow_Wilson_Harris_%26_Ewing_%283x4_cropped_b%29.jpg/500px-President_Woodrow_Wilson_Harris_%26_Ewing_%283x4_cropped_b%29.jpg",
      article: dec28BirthdaysArticles.dec28_bday_woodrow_wilson
    },
    {
      year: "1888 - 1931",
      name: "F. W. Murnau",
      description: "German silent-era film director behind Nosferatu, The Last Laugh, and Academy Award winner Sunrise.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a9/F._W._Murnau_circa_1920-1930.jpg",
      article: dec28BirthdaysArticles.dec28_bday_fw_murnau
    },
    {
      year: "1903 - 1957",
      name: "John von Neumann",
      description: "Hungarian-American mathematician who helped pioneer quantum mechanics, game theory, and stored-program computer architecture.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5e/JohnvonNeumann-LosAlamos.gif",
      article: dec28BirthdaysArticles.dec28_bday_john_von_neumann
    },
    {
      year: "1922 - 2018",
      name: "Stan Lee",
      description: "Marvel Comics editor and writer who co-created Spider-Man, the X-Men, Iron Man, and Black Panther.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Hualian_10312015_084_%28cropped%29.jpg",
      article: dec28BirthdaysArticles.dec28_bday_stan_lee
    },
    {
      year: "1932 - 2022",
      name: "Nichelle Nichols",
      description: "Actress who broke television barriers as Star Trek's Lieutenant Uhura and later recruited diverse astronauts for NASA.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Nichelle_Nichols_%284505899674%29_%28cropped%29.jpg/500px-Nichelle_Nichols_%284505899674%29_%28cropped%29.jpg",
      article: dec28BirthdaysArticles.dec28_bday_nichelle_nichols
    },
    {
      year: "1934 - 2024",
      name: "Maggie Smith",
      description: "Two-time Oscar-winning British actress beloved from The Prime of Miss Jean Brodie to Harry Potter and Downton Abbey.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Maggie_Smith_-_Vintage_%28trim%29.jpg/500px-Maggie_Smith_-_Vintage_%28trim%29.jpg",
      article: dec28BirthdaysArticles.dec28_bday_maggie_smith
    }
  ],
  celebrities: [
    {
      year: "1954",
      name: "Denzel Washington",
      description: "Two-time Oscar-winning American actor and director celebrated for Glory, Malcolm X, Training Day, and Fences.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Denzel_Washington_at_the_2025_Cannes_Film_Festival.jpg/500px-Denzel_Washington_at_the_2025_Cannes_Film_Festival.jpg",
      article: dec28CelebritiesArticles.dec28_celeb_denzel_washington
    },
    {
      year: "1969",
      name: "Linus Torvalds",
      description: "Finnish-American software engineer who created the open-source Linux operating system kernel and Git version control.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg/500px-LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg",
      article: dec28CelebritiesArticles.dec28_celeb_linus_torvalds
    },
    {
      year: "1973",
      name: "Seth Meyers",
      description: "Comedian and former Saturday Night Live head writer hosting NBC's Late Night with Seth Meyers.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Seth_Meyers_by_Gage_Skidmore.jpg/500px-Seth_Meyers_by_Gage_Skidmore.jpg",
      article: dec28CelebritiesArticles.dec28_celeb_seth_meyers
    },
    {
      year: "1976",
      name: "Joe Manganiello",
      description: "American actor recognized from True Blood and Magic Mike, plus producer and tabletop gaming ambassador.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Joe_Manganiello_by_Gage_Skidmore_2.jpg/500px-Joe_Manganiello_by_Gage_Skidmore_2.jpg",
      article: dec28CelebritiesArticles.dec28_celeb_joe_manganiello
    },
    {
      year: "1978",
      name: "John Legend",
      description: "EGOT-winning singer, songwriter, pianist, and producer behind All of Me and Oscar winner Glory.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/JohnLegend-byPhilipRomano.jpg/500px-JohnLegend-byPhilipRomano.jpg",
      article: dec28CelebritiesArticles.dec28_celeb_john_legend
    },
    {
      year: "1981",
      name: "Sienna Miller",
      description: "British-American actress praised across Layer Cake, Foxcatcher, American Sniper, American Woman, and West End theater.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Sienna_Miller_Berlinale_2017.jpg/500px-Sienna_Miller_Berlinale_2017.jpg",
      article: dec28CelebritiesArticles.dec28_celeb_sienna_miller
    }
  ],
  deaths: [
    {
      year: "1662 - 1694",
      name: "Mary II",
      description: "Queen of England, Scotland, and Ireland who co-reigned with William III and signed the 1689 Bill of Rights.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Mary_II_-_Kneller_1690.jpg/500px-Mary_II_-_Kneller_1690.jpg",
      article: dec28DeathsArticles.dec28_death_mary_ii
    },
    {
      year: "1875 - 1937",
      name: "Maurice Ravel",
      description: "French composer and orchestrator celebrated for Boléro, Daphnis et Chloé, and sparkling harmonic clarity.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Maurice_Ravel_1925.jpg/500px-Maurice_Ravel_1925.jpg",
      article: dec28DeathsArticles.dec28_death_maurice_ravel
    },
    {
      year: "1895 - 1963",
      name: "Paul Hindemith",
      description: "German composer, violist, and theorist remembered for Mathis der Maler and harmonic education treatises.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/be/Paul_Hindemith_1923.jpg",
      article: dec28DeathsArticles.dec28_death_paul_hindemith
    },
    {
      year: "1933 - 2004",
      name: "Susan Sontag",
      description: "American essayist, novelist, and cultural critic behind On Photography and Illness as Metaphor.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Susan_Sontag_1979_%C2%A9Lynn_Gilbert_%28headshot%29.jpg",
      article: dec28DeathsArticles.dec28_death_susan_sontag
    },
    {
      year: "1945 - 2015",
      name: "Lemmy",
      description: "Founding bassist, singer, and driving force of heavy rock legends Motörhead.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/84/Lemmy-02.jpg",
      article: dec28DeathsArticles.dec28_death_lemmy
    },
    {
      year: "1932 - 2016",
      name: "Debbie Reynolds",
      description: "Golden Age movie star beloved for Singin' in the Rain and tireless preservation of Hollywood history.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Debbie_Reynolds_by_Beerman_Parry%2C_1954.jpg/500px-Debbie_Reynolds_by_Beerman_Parry%2C_1954.jpg",
      article: dec28DeathsArticles.dec28_death_debbie_reynolds
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1662 - 1694",
      name: "Mary II",
      description: "Queen of England, Scotland, and Ireland who co-reigned with William III and signed the 1689 Bill of Rights.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Mary_II_-_Kneller_1690.jpg/500px-Mary_II_-_Kneller_1690.jpg",
      article: dec28DeathsArticles.dec28_death_mary_ii
    },
    {
      year: "1875 - 1937",
      name: "Maurice Ravel",
      description: "French composer and orchestrator celebrated for Boléro, Daphnis et Chloé, and sparkling harmonic clarity.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Maurice_Ravel_1925.jpg/500px-Maurice_Ravel_1925.jpg",
      article: dec28DeathsArticles.dec28_death_maurice_ravel
    },
    {
      year: "1895 - 1963",
      name: "Paul Hindemith",
      description: "German composer, violist, and theorist remembered for Mathis der Maler and harmonic education treatises.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/be/Paul_Hindemith_1923.jpg",
      article: dec28DeathsArticles.dec28_death_paul_hindemith
    },
    {
      year: "1933 - 2004",
      name: "Susan Sontag",
      description: "American essayist, novelist, and cultural critic behind On Photography and Illness as Metaphor.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Susan_Sontag_1979_%C2%A9Lynn_Gilbert_%28headshot%29.jpg",
      article: dec28DeathsArticles.dec28_death_susan_sontag
    },
    {
      year: "1945 - 2015",
      name: "Lemmy",
      description: "Founding bassist, singer, and driving force of heavy rock legends Motörhead.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/84/Lemmy-02.jpg",
      article: dec28DeathsArticles.dec28_death_lemmy
    },
    {
      year: "1932 - 2016",
      name: "Debbie Reynolds",
      description: "Golden Age movie star beloved for Singin' in the Rain and tireless preservation of Hollywood history.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Debbie_Reynolds_by_Beerman_Parry%2C_1954.jpg/500px-Debbie_Reynolds_by_Beerman_Parry%2C_1954.jpg",
      article: dec28DeathsArticles.dec28_death_debbie_reynolds
    }
  ],
  recordsBroken: [
    {
      year: "1908",
      title: "Deadliest Earthquake in European History Strikes Messina",
      text: "A magnitude 7.1 earthquake and tsunami devastate Messina and Reggio Calabria in southern Italy, claiming roughly 75,000 to 82,000 lives as Europe's deadliest quake."
    },
    {
      year: "1926",
      title: "Victoria Piles Up World Record First Class Cricket Score",
      text: "Victoria finishes batting against New South Wales in Melbourne with a staggering 1,107 runs, setting an all-time world record in first-class cricket history."
    },
    {
      year: "2010",
      title: "Texas High School Enrolls Record Multiples Class",
      text: "Pearce High School in Richardson, Texas garners international record recognition after enrolling twenty pairs of twins plus one set of triplets in the same cohort."
    },
    {
      year: "2012",
      title: "Jiroemon Kimura Becomes Oldest Verified Man Ever",
      text: "Japanese supercentenarian Jiroemon Kimura reaches 115 years and 253 days, surpassing Christian Mortensen as the oldest verified man in recorded human history."
    },
    {
      year: "2025",
      title: "Paper Airplane Flies Record 98.43 Meters in Shanghai",
      text: "Engineer Liu Liwen launches a single-sheet A4 paper aircraft 98.43 meters inside Shanghai's Jiading Auto Exhibition Center, smashing the prior 88.318-meter Guinness record."
    }
  ],
  weddings: [
    {
      year: "1833",
      text: "Queen Regent María Christina of Spain secretly marries royal bodyguard Agustín Fernando Muñoz in Madrid just months after King Ferdinand VII's death."
    },
    {
      year: "1960",
      text: "Musician and composer Frank Zappa marries Kathryn J. Sherman in California years before founding the groundbreaking band The Mothers of Invention."
    },
    {
      year: "1993",
      text: "Canadian country singer Shania Twain marries record producer Robert John 'Mutt' Lange, kicking off a collaboration behind global blockbuster albums."
    },
    {
      year: "2005",
      text: "Bollywood actor and filmmaker Aamir Khan marries assistant director Kiran Rao in a quiet ceremony at Panchgani following their meeting on Lagaan."
    },
    {
      year: "2019",
      text: "United States World Cup soccer champions Ashlyn Harris and Ali Krieger celebrate their marriage at the historic Vizcaya Museum and Gardens in Miami."
    }
  ],
  divorces: [
    {
      year: "1694",
      text: "Prince George Louis of Hanover, the future King George I of Great Britain, secures a formal divorce from Sophia Dorothea of Celle after a royal scandal."
    },
    {
      year: "1953",
      text: "Actress Helene Stanton ends her brief marriage to veteran silent-era actor Kenneth Harlan in Los Angeles court proceedings."
    },
    {
      year: "2007",
      text: "Actress Robin Wright files court papers seeking divorce from fellow actor Sean Penn in Marin County, California, after eleven years of marriage."
    },
    {
      year: "2011",
      text: "Japanese screen stars Aoi Miyazaki and Sōsuke Takaoka finalize their divorce in Tokyo after four and a half years together."
    },
    {
      year: "2021",
      text: "Former California governor Arnold Schwarzenegger and journalist Maria Shriver finalize their divorce in Los Angeles a decade after filing."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Stan Lee",
        year: "1922 - 2018",
        description: "Marvel Comics writer who co-created Spider-Man, X-Men, and Iron Man.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Hualian_10312015_084_%28cropped%29.jpg",
        article: dec28BirthdaysArticles.dec28_bday_stan_lee
      },
      {
        name: "Susan Sontag",
        year: "1933 - 2004",
        description: "Essayist and cultural critic behind On Photography and Against Interpretation.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Susan_Sontag_1979_%C2%A9Lynn_Gilbert_%28headshot%29.jpg",
        article: dec28DeathsArticles.dec28_death_susan_sontag
      }
    ],
    scientists: [
      {
        name: "John von Neumann",
        year: "1903 - 1957",
        description: "Mathematician behind game theory, quantum foundations, and computer architecture.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5e/JohnvonNeumann-LosAlamos.gif",
        article: dec28BirthdaysArticles.dec28_bday_john_von_neumann
      }
    ],
    revolutionaries: [],
    kings: [
      {
        name: "Mary II",
        year: "1662 - 1694",
        description: "Queen of England, Scotland, and Ireland who affirmed the 1689 Bill of Rights.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Mary_II_-_Kneller_1690.jpg/500px-Mary_II_-_Kneller_1690.jpg",
        article: dec28DeathsArticles.dec28_death_mary_ii
      }
    ],
    inventors: [],
    notable: [
      {
        name: "Woodrow Wilson",
        year: "1856 - 1924",
        description: "28th U.S. president and architect of the League of Nations.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/President_Woodrow_Wilson_Harris_%26_Ewing_%283x4_cropped_b%29.jpg/500px-President_Woodrow_Wilson_Harris_%26_Ewing_%283x4_cropped_b%29.jpg",
        article: dec28BirthdaysArticles.dec28_bday_woodrow_wilson
      },
      {
        name: "F. W. Murnau",
        year: "1888 - 1931",
        description: "Silent cinema master behind Nosferatu and Sunrise.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a9/F._W._Murnau_circa_1920-1930.jpg",
        article: dec28BirthdaysArticles.dec28_bday_fw_murnau
      },
      {
        name: "Nichelle Nichols",
        year: "1932 - 2022",
        description: "Star Trek pioneer and trailblazing NASA astronaut recruiter.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Nichelle_Nichols_%284505899674%29_%28cropped%29.jpg/500px-Nichelle_Nichols_%284505899674%29_%28cropped%29.jpg",
        article: dec28BirthdaysArticles.dec28_bday_nichelle_nichols
      },
      {
        name: "Maggie Smith",
        year: "1934 - 2024",
        description: "Oscar winner famed across stage, Harry Potter, and Downton Abbey.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Maggie_Smith_-_Vintage_%28trim%29.jpg/500px-Maggie_Smith_-_Vintage_%28trim%29.jpg",
        article: dec28BirthdaysArticles.dec28_bday_maggie_smith
      },
      {
        name: "Maurice Ravel",
        year: "1875 - 1937",
        description: "French orchestral composer celebrated for Boléro.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Maurice_Ravel_1925.jpg/500px-Maurice_Ravel_1925.jpg",
        article: dec28DeathsArticles.dec28_death_maurice_ravel
      },
      {
        name: "Paul Hindemith",
        year: "1895 - 1963",
        description: "German composer and violist known for Mathis der Maler.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/be/Paul_Hindemith_1923.jpg",
        article: dec28DeathsArticles.dec28_death_paul_hindemith
      },
      {
        name: "Lemmy",
        year: "1945 - 2015",
        description: "Motörhead bassist and heavy rock frontman.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/84/Lemmy-02.jpg",
        article: dec28DeathsArticles.dec28_death_lemmy
      },
      {
        name: "Debbie Reynolds",
        year: "1932 - 2016",
        description: "Singin' in the Rain star and film preservation champion.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Debbie_Reynolds_by_Beerman_Parry%2C_1954.jpg/500px-Debbie_Reynolds_by_Beerman_Parry%2C_1954.jpg",
        article: dec28DeathsArticles.dec28_death_debbie_reynolds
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
      text: "Injustice anywhere is a threat to justice everywhere.",
      author: "Martin Luther King Jr."
    },
    {
      text: "Nothing in life is to be feared, it is only to be understood.",
      author: "Marie Curie"
    },
    {
      text: "The only thing we have to fear is fear itself.",
      author: "Franklin D. Roosevelt"
    }
  ],
  trending: [
    "Westminster Abbey 1065",
    "Lumière Cinema 1895",
    "Endangered Species Act",
    "Hail Mary Pass 1975",
    "Stan Lee Born 1922"
  ],
  didYouKnow: {
    year: "1612",
    text: "While tracking Jupiter's moons through his telescope in Padua, Galileo Galilei sketched a faint blue object nearby and logged it as a fixed star. Astronomers later realized he had observed the planet Neptune more than two centuries before its official 1846 discovery."
  },
  funFact: {
    year: "1869",
    text: "Ohio dentist William Finley Semple received the earliest United States patent for chewing gum, proposing a rubber blend mixed with chalk, charcoal, and licorice root meant to exercise jaws and clean teeth. Fortunately for candy lovers, later confectioners swapped out the gritty fillers for sweet flavors."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1856 - 1924",
        name: "Woodrow Wilson",
        description: "28th U.S. President",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/President_Woodrow_Wilson_Harris_%26_Ewing_%283x4_cropped_b%29.jpg/500px-President_Woodrow_Wilson_Harris_%26_Ewing_%283x4_cropped_b%29.jpg",
        article: dec28BirthdaysArticles.dec28_bday_woodrow_wilson
      },
      {
        year: "1888 - 1931",
        name: "F. W. Murnau",
        description: "Nosferatu and Sunrise director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a9/F._W._Murnau_circa_1920-1930.jpg",
        article: dec28BirthdaysArticles.dec28_bday_fw_murnau
      },
      {
        year: "1903 - 1957",
        name: "John von Neumann",
        description: "Computing and game theory pioneer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5e/JohnvonNeumann-LosAlamos.gif",
        article: dec28BirthdaysArticles.dec28_bday_john_von_neumann
      },
      {
        year: "1922 - 2018",
        name: "Stan Lee",
        description: "Marvel Comics co-creator",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Hualian_10312015_084_%28cropped%29.jpg",
        article: dec28BirthdaysArticles.dec28_bday_stan_lee
      },
      {
        year: "1932 - 2022",
        name: "Nichelle Nichols",
        description: "Star Trek star and NASA recruiter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Nichelle_Nichols_%284505899674%29_%28cropped%29.jpg/500px-Nichelle_Nichols_%284505899674%29_%28cropped%29.jpg",
        article: dec28BirthdaysArticles.dec28_bday_nichelle_nichols
      },
      {
        year: "1934 - 2024",
        name: "Maggie Smith",
        description: "Oscar-winning British actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Maggie_Smith_-_Vintage_%28trim%29.jpg/500px-Maggie_Smith_-_Vintage_%28trim%29.jpg",
        article: dec28BirthdaysArticles.dec28_bday_maggie_smith
      }
    ],
    historicalFact: {
      text: "Following the death of former President Harry S. Truman, federal offices closed on December 28, 1972 for a national day of mourning. Unexpectedly, young men summoned for Vietnam-era military draft inductions received a sudden holiday reprieve.",
      year: "1972"
    },
    todaysStars: [
      {
        year: "1954",
        name: "Denzel Washington",
        description: "Oscar-winning actor and director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Denzel_Washington_at_the_2025_Cannes_Film_Festival.jpg/500px-Denzel_Washington_at_the_2025_Cannes_Film_Festival.jpg",
        article: dec28CelebritiesArticles.dec28_celeb_denzel_washington
      },
      {
        year: "1969",
        name: "Linus Torvalds",
        description: "Creator of Linux and Git",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg/500px-LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg",
        article: dec28CelebritiesArticles.dec28_celeb_linus_torvalds
      },
      {
        year: "1973",
        name: "Seth Meyers",
        description: "Late Night host and writer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Seth_Meyers_by_Gage_Skidmore.jpg/500px-Seth_Meyers_by_Gage_Skidmore.jpg",
        article: dec28CelebritiesArticles.dec28_celeb_seth_meyers
      },
      {
        year: "1976",
        name: "Joe Manganiello",
        description: "True Blood and Magic Mike actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Joe_Manganiello_by_Gage_Skidmore_2.jpg/500px-Joe_Manganiello_by_Gage_Skidmore_2.jpg",
        article: dec28CelebritiesArticles.dec28_celeb_joe_manganiello
      },
      {
        year: "1978",
        name: "John Legend",
        description: "EGOT singer and songwriter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/JohnLegend-byPhilipRomano.jpg/500px-JohnLegend-byPhilipRomano.jpg",
        article: dec28CelebritiesArticles.dec28_celeb_john_legend
      },
      {
        year: "1981",
        name: "Sienna Miller",
        description: "Film, television, and stage actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Sienna_Miller_Berlinale_2017.jpg/500px-Sienna_Miller_Berlinale_2017.jpg",
        article: dec28CelebritiesArticles.dec28_celeb_sienna_miller
      }
    ],
    inventionArchive: [
      {
        year: "1886",
        text: "Illinois inventor Josephine Garis Cochran patents the first commercially successful mechanical dishwasher, using water pressure inside a copper boiler to clean fragile china safely."
      },
      {
        year: "1911",
        text: "Engineers open the Armour-Swift-Burlington Bridge across the Missouri River in Kansas City, featuring a rare telescoping vertical-lift deck carrying both trains and vehicles."
      },
      {
        year: "1978",
        text: "NASA physicist Valerie Thomas receives a patent for the Illusion Transmitter, an optical concave-mirror system that projects realistic three-dimensional images across space."
      },
      {
        year: "1995",
        text: "India's space agency ISRO places remote-sensing satellite IRS-1C into polar orbit from Baikonur, advancing global crop monitoring, forestry surveys, and urban mapping."
      },
      {
        year: "2021",
        text: "Ukrainian aircraft maker Antonov rolls out its first domestic-component An-178-100P military transport jet inside Kyiv following extensive avionics redesign."
      },
      {
        year: "2024",
        text: "Rosatomflot raises the Russian flag aboard the nuclear-powered icebreaker Yakutia in St. Petersburg, commissioning the fourth Project 22220 Arctic vessel built to cut three-meter ice."
      }
    ],
    historicalRecords: [
      {
        year: "1908",
        text: "A magnitude 7.1 earthquake and tsunami devastate Messina and Reggio Calabria in southern Italy, claiming roughly 75,000 to 82,000 lives as Europe's deadliest quake."
      },
      {
        year: "1926",
        text: "Victoria finishes batting against New South Wales in Melbourne with a staggering 1,107 runs, setting an all-time world record in first-class cricket history."
      },
      {
        year: "2010",
        text: "Pearce High School in Richardson, Texas garners international record recognition after enrolling twenty pairs of twins plus one set of triplets in the same cohort."
      },
      {
        year: "2012",
        text: "Japanese supercentenarian Jiroemon Kimura reaches 115 years and 253 days, surpassing Christian Mortensen as the oldest verified man in recorded human history."
      },
      {
        year: "2025",
        text: "Engineer Liu Liwen launches a single-sheet A4 paper aircraft 98.43 meters inside Shanghai's Jiading Auto Exhibition Center, smashing the prior 88.318-meter Guinness record."
      }
    ]
  }
};
