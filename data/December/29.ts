import { DayData } from "../../types";
import { dec29EventsArticles } from "./dec29/eventsArticles";
import { dec29FirstTimeArticles } from "./dec29/firstTimeArticles";
import { dec29WarArticles } from "./dec29/warArticles";
import { dec29FilmArticles } from "./dec29/filmArticles";
import { dec29CrimesArticles } from "./dec29/crimesArticles";
import { dec29MusicArticles } from "./dec29/musicArticles";
import { dec29SportArticles } from "./dec29/sportArticles";
import { dec29BirthdaysArticles } from "./dec29/birthdaysArticles";
import { dec29CelebritiesArticles } from "./dec29/celebritiesArticles";
import { dec29DeathsArticles } from "./dec29/deathsArticles";

export const December29Data: DayData = {
  date: "December 29",
  headline: "Second Great Fire of London, Texas Annexation, and Thomas Becket Murdered",
  events: [
    {
      id: "dec29_1",
      year: "1940",
      title: "Luftwaffe Incendiary Raid Sparks the Second Great Fire Across Historic Central London",
      imageLabel: "Second Great Fire of London",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Heinkel_He_111_over_Wapping%2C_East_London.jpg",
      featuredImage: {
        title: "Second Great Fire of London",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Heinkel_He_111_over_Wapping%2C_East_London.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Second_Great_Fire_of_London",
        credit: "Wikimedia Commons"
      },
      text: "Firebombs from Luftwaffe planes ignite the Second Great Fire of London during the Blitz and burn vast swaths of the historic city center while St. Paul's survives.\n[FEATURED_IMAGE]\nTitle: Second Great Fire of London\nURL: https://upload.wikimedia.org/wikipedia/commons/d/d8/Heinkel_He_111_over_Wapping%2C_East_London.jpg\nCaption: A dramatic 1940 archival image of a German Heinkel He 111 bomber over London docks captures the Blitz campaign peaking in the December 29, 1940 firebombing raid.\n[/FEATURED_IMAGE]",
      article: dec29EventsArticles.dec29_1_second_great_fire_london_1940
    },
    {
      id: "dec29_2",
      year: "1845",
      title: "United States Completes Formal Annexation of Republic of Texas as Twenty Eighth State",
      text: "Congress and President James K. Polk complete the annexation of the Republic of Texas as the twenty-eighth state in the Union and reshape North American borders.",
      article: dec29EventsArticles.dec29_2_texas_annexation_1845
    },
    {
      id: "dec29_3",
      year: "1930",
      title: "Muhammad Iqbal Outlines Northwest Muslim State Vision During Allahabad League Address",
      text: "Poet Muhammad Iqbal delivers his presidential address in Allahabad before the All-India Muslim League and outlines the vision for a separate state in northwest India.",
      article: dec29EventsArticles.dec29_3_muhammad_iqbal_allahabad_1930
    },
    {
      id: "dec29_4",
      year: "1996",
      title: "Guatemala Government and Rebel Leaders Sign Peace Accord Ending Long Civil War",
      text: "Guatemala's government and rebel leaders sign the Agreement on a Firm and Lasting Peace in the capital to end a brutal thirty-six-year civil war across the nation.",
      article: dec29EventsArticles.dec29_4_guatemala_peace_accords_1996
    },
    {
      id: "dec29_5",
      year: "2020",
      title: "Shallow Magnitude Six Point Four Earthquake Devastates Central Croatian Town of Petrinja",
      text: "A shallow magnitude 6.4 earthquake strikes near Petrinja in central Croatia, collapses older brick homes across town, and kills seven people during midday tremors.",
      article: dec29EventsArticles.dec29_5_petrinja_earthquake_croatia_2020
    },
    {
      id: "dec29_6",
      year: "2024",
      title: "Jeju Air Flight Crashes Beyond Muan Runway Killing Nearly Every Occupant Aboard",
      text: "Jeju Air Flight 2216 skids off the runway at Muan International Airport in South Korea after a belly landing and hits a barrier with 179 of 181 occupants killed.",
      article: dec29EventsArticles.dec29_6_jeju_air_flight_2216_2024
    }
  ],
  firstTimeEver: [
    {
      id: "dec29_fte_1",
      year: "1851",
      title: "Retired Sea Captain Opens First American YMCA Branch Inside Boston Church Hall",
      text: "Sea captain Thomas Valentine Sullivan opens the first American branch of the YMCA at Old South Church in Boston to give young city newcomers a safe meeting hall.",
      article: dec29FirstTimeArticles.dec29_fte_1_boston_ymca_1851
    },
    {
      id: "dec29_fte_2",
      year: "1911",
      title: "Provincial Delegates in Nanjing Elect Sun Yat Sen First Republic President",
      text: "Provincial delegates gathered in Nanjing unanimously elect Sun Yat-sen as the first provisional president of the newly declared Republic of China after imperial rule.",
      article: dec29FirstTimeArticles.dec29_fte_2_sun_yat_sen_president_1911
    },
    {
      id: "dec29_fte_3",
      year: "2011",
      title: "Samoa and Tokelau Skip December Thirtieth Crossing the International Date Line",
      text: "Samoa and Tokelau shift west across the International Date Line at midnight to skip December 30 and align their trade calendars with Australia and New Zealand.",
      article: dec29FirstTimeArticles.dec29_fte_6_samoa_dateline_shift_2011
    },
    {
      id: "dec29_fte_4",
      year: "1914",
      title: "Venustiano Carranza Issues Mexico First Civil Divorce Decree From Veracruz Port",
      text: "President Venustiano Carranza issues Mexico's first civil divorce decree from Veracruz so unhappy spouses may legally dissolve marriages and marry again by law.",
      article: dec29FirstTimeArticles.dec29_fte_3_mexico_divorce_decree_1914
    },
    {
      id: "dec29_fte_5",
      year: "1937",
      title: "New Constitution Takes Effect Establishing Ireland as Independent Sovereign State",
      text: "Citizens wake to a brand-new constitution across the Irish Free State that formally establishes the sovereign state of Ireland under its own elected president.",
      article: dec29FirstTimeArticles.dec29_fte_4_irish_constitution_1937
    },
    {
      id: "dec29_fte_6",
      year: "2006",
      title: "Britain Sends Final Payment Clearing Postwar American Loan Debt After Six Decades",
      text: "Britain sends a final $83 million installment to the United States Treasury to clear its post-World War II Anglo-American loan debt in full after sixty years.",
      article: dec29FirstTimeArticles.dec29_fte_5_uk_wwii_loan_paid_2006
    }
  ],
  war: [
    {
      id: "dec29_war_1",
      year: "1503",
      title: "Spanish Army Under Gonzalo de Cordoba Routs French Forces Along Garigliano River",
      text: "Commander Gonzalo Fernández de Córdoba leads his Spanish army across the Garigliano River in southern Italy and routs French troops to claim Naples for Spain.",
      article: dec29WarArticles.dec29_war_1_battle_of_garigliano_1503
    },
    {
      id: "dec29_war_2",
      year: "1778",
      title: "British Column Outflanks Defenders Through Swamp Path to Capture Coastal Savannah",
      text: "General Archibald Campbell leads British troops around defenders outside Savannah in Georgia and captures the strategic coastal port during the Revolutionary War.",
      article: dec29WarArticles.dec29_war_2_capture_of_savannah_1778
    },
    {
      id: "dec29_war_3",
      year: "1812",
      title: "USS Constitution Disables British Frigate HMS Java Off Coast of Brazil",
      text: "Captain William Bainbridge steers USS Constitution against HMS Java off Brazil in a fierce three-hour duel and captures the British frigate to win global acclaim.",
      article: dec29WarArticles.dec29_war_3_uss_constitution_hms_java_1812
    },
    {
      id: "dec29_war_4",
      year: "1857",
      title: "Anglo French Forces Scale Canton City Walls During Second Opium War Assault",
      text: "Allied troops from Britain and France storm the walled city of Canton in southern China during the Second Opium War and force imperial defenders out of the port.",
      article: dec29WarArticles.dec29_war_4_capture_of_canton_1857
    },
    {
      id: "dec29_war_5",
      year: "2019",
      title: "United States Strikes Five Militia Facilities Across Iraq and Syria After Kirkuk Attack",
      text: "Precision airstrikes ordered by Washington hit five militia depots across Iraq and Syria in direct retaliation for a lethal rocket attack against an air base near Kirkuk.",
      article: dec29WarArticles.dec29_war_5_us_airstrikes_iraq_syria_2019
    },
    {
      id: "dec29_war_6",
      year: "2023",
      title: "Russia Launches Massive Combined Missile and Drone Barrage Across Ukrainian Cities",
      text: "Moscow launches more than 150 missiles and attack drones against Kyiv, Lviv, Odesa, and Kharkiv in its largest combined aerial barrage of the entire Ukraine war.",
      article: dec29WarArticles.dec29_war_6_russia_massive_barrage_ukraine_2023
    }
  ],
  film: [
    {
      id: "dec29_film_1",
      year: "1967",
      title: "Sergio Leone Spaghetti Western Opens Across American Cinemas With Clint Eastwood",
      text: "Clint Eastwood stars as the Man with No Name when Sergio Leone's spaghetti western The Good, the Bad and the Ugly opens across United States movie theaters.",
      article: dec29FilmArticles.dec29_film_1_good_bad_ugly_1967
    },
    {
      id: "dec29_film_2",
      year: "1986",
      title: "NBC Launches Daytime Vocabulary Game Show Wordplay Hosted by Tom Kennedy",
      text: "NBC launches the daytime television game show Wordplay with host Tom Kennedy in the slot long held by the retiring soap opera Search for Tomorrow on weekday air.",
      article: dec29FilmArticles.dec29_film_2_wordplay_nbc_debut_1986
    },
    {
      id: "dec29_film_3",
      year: "1995",
      title: "Terry Gilliam Time Travel Thriller Twelve Monkeys Opens Across American Theaters",
      text: "Director Terry Gilliam releases the time-travel thriller 12 Monkeys across American cinemas with Bruce Willis and Brad Pitt inside a plague-scarred future world.",
      article: dec29FilmArticles.dec29_film_3_12_monkeys_release_1995
    },
    {
      id: "dec29_film_4",
      year: "2017",
      title: "Netflix Releases Black Mirror Fourth Season Headlined by Emmy Winner USS Callister",
      text: "Netflix releases the fourth season of anthology series Black Mirror worldwide and opens with the Emmy-winning science-fiction parody episode USS Callister.",
      article: dec29FilmArticles.dec29_film_4_black_mirror_season_4_2017
    },
    {
      id: "dec29_film_5",
      year: "2021",
      title: "Disney Plus Premieres Live Action Star Wars Series Book of Boba Fett Globally",
      text: "Disney+ premieres the live-action Star Wars spin-off The Book of Boba Fett globally and puts the famed bounty hunter back in charge across the sands of Tatooine.",
      article: dec29FilmArticles.dec29_film_5_book_of_boba_fett_2021
    }
  ],
  crimes: [
    {
      id: "dec29_crime_1",
      year: "1170",
      title: "Four Royal Knights Murder Archbishop Thomas Becket Inside Canterbury Cathedral Sanctuary",
      text: "Four knights loyal to King Henry II barge inside Canterbury Cathedral in England and murder Archbishop Thomas Becket beside the altar during evening vespers service.",
      article: dec29CrimesArticles.dec29_crime_1_thomas_becket_murder_1170
    },
    {
      id: "dec29_crime_2",
      year: "1934",
      title: "Soviet Military Collegium Sentences Fourteen Alleged Kirov Assassination Conspirators to Death",
      text: "Judges on the Soviet Supreme Court's Military Collegium convict fourteen alleged conspirators in Leningrad over the assassination of official Sergei Kirov.",
      article: dec29CrimesArticles.dec29_crime_2_kirov_conspirators_trial_1934
    },
    {
      id: "dec29_crime_3",
      year: "1975",
      title: "Hidden Baggage Claim Bomb Tears Through LaGuardia Airport Terminal Killing Eleven",
      text: "A hidden bomb rips through the TWA baggage claim hall at LaGuardia Airport in New York City, kills eleven travelers, and wounds more than seventy bystanders.",
      article: dec29CrimesArticles.dec29_crime_3_laguardia_airport_bombing_1975
    },
    {
      id: "dec29_crime_4",
      year: "2000",
      title: "Cockpit Intruder Sends British Airways Jumbo Jet Diving Over East African Sky",
      text: "Passenger Paul Mukonyi forces his way into the cockpit of British Airways Flight 2069 over Sudan and sends the jumbo jet diving before crew wrestle him away.",
      article: dec29CrimesArticles.dec29_crime_4_british_airways_2069_2000
    },
    {
      id: "dec29_crime_5",
      year: "2013",
      title: "Suicide Bomber Strikes Volgograd Railway Station Entrance Ahead of Winter Olympic Games",
      text: "A suicide bomber strikes the main entrance of Volgograd-1 railway station in southern Russia, kills eighteen people, and wounds dozens ahead of the Winter Games.",
      article: dec29CrimesArticles.dec29_crime_5_volgograd_station_bombing_2013
    }
  ],
  music: [
    {
      id: "dec29_music_1",
      year: "1966",
      title: "Jimi Hendrix Experience Debuts Hey Joe on BBC Top of the Pops Broadcast",
      text: "Guitarist Jimi Hendrix and his trio debut on BBC television's Top of the Pops across Britain with a blistering live rendition of their breakout single Hey Joe.",
      article: dec29MusicArticles.dec29_music_1_jimi_hendrix_bbc_1966
    },
    {
      id: "dec29_music_2",
      year: "1973",
      title: "Jim Croce Ballad Time in a Bottle Reaches Posthumous Billboard Hot 100 Summit",
      text: "Songwriter Jim Croce hits number one on the Billboard Hot 100 chart issue with his acoustic ballad Time in a Bottle to cap one of the year's biggest radio runs.",
      article: dec29MusicArticles.dec29_music_2_jim_croce_time_in_a_bottle_1973
    },
    {
      id: "dec29_music_3",
      year: "1982",
      title: "Neil Young Releases Electronic Vocoder Album Trans Through Geffen Records",
      text: "Musician Neil Young releases his vocoder-driven electronic album Trans through Geffen Records in a sharp departure from his familiar acoustic folk-rock sound.",
      article: dec29MusicArticles.dec29_music_3_neil_young_trans_1982
    },
    {
      id: "dec29_music_4",
      year: "2001",
      title: "Nickelback Single How You Remind Me Holds Number One on Billboard Hot 100",
      text: "Rock band Nickelback stands at number one on the Billboard Hot 100 chart issue with How You Remind Me during its breakout winter takeover of American radio.",
      article: dec29MusicArticles.dec29_music_4_nickelback_hot_100_2001
    },
    {
      id: "dec29_music_5",
      year: "2018",
      title: "Ariana Grande Single Thank U Next Marks Sixth Week Atop Billboard Hot 100",
      text: "Pop star Ariana Grande claims number one on the Billboard Hot 100 chart issue with Thank U, Next for a sixth consecutive week atop the national singles tally.",
      article: dec29MusicArticles.dec29_music_5_ariana_grande_thank_u_next_2018
    }
  ],
  sport: [
    {
      id: "dec29_sport_1",
      year: "1945",
      title: "Maurice Richard Scores Twice to Reach One Hundred Career NHL Goals Fastest",
      text: "Forward Maurice Richard scores twice against Chicago in a 5-4 loss to reach one hundred career NHL goals in 145 games, then the fastest pace in league history.",
      article: dec29SportArticles.dec29_sport_1_maurice_richard_100_goals_1945
    },
    {
      id: "dec29_sport_2",
      year: "1957",
      title: "Detroit Lions Overwhelm Cleveland Browns to Capture NFL Championship Crown at Briggs",
      text: "Quarterback Tobin Rote throws four touchdown passes and runs for another as the Detroit Lions crush the Cleveland Browns 59-14 to win the NFL Championship.",
      article: dec29SportArticles.dec29_sport_2_lions_crush_browns_1957
    },
    {
      id: "dec29_sport_3",
      year: "1968",
      title: "Joe Namath Leads New York Jets Past Oakland Raiders Into Super Bowl",
      text: "Passer Joe Namath guides the New York Jets past the Oakland Raiders 27-23 in the AFL Championship game to earn a berth inside historic Super Bowl III in Miami.",
      article: dec29SportArticles.dec29_sport_3_jets_raiders_afl_1968
    },
    {
      id: "dec29_sport_4",
      year: "2002",
      title: "New York Jets Beat Green Bay Packers Clinching AFC East Division Crown",
      text: "The New York Jets overwhelm the Green Bay Packers 42-17 at Giants Stadium on the final weekend of the season to lock up the AFC East division crown outright.",
      article: dec29SportArticles.dec29_sport_4_jets_win_afc_east_2002
    },
    {
      id: "dec29_sport_5",
      year: "2007",
      title: "New England Patriots Beat New York Giants Finishing Unbeaten Sixteen Game Season",
      text: "Quarterback Tom Brady and the New England Patriots outlast the New York Giants 38-35 as the first NFL team to finish a 16-game regular season unbeaten at 16-0.",
      article: dec29SportArticles.dec29_sport_5_patriots_16_0_giants_2007
    }
  ],
  birthdays: [
    {
      year: "1800 - 1860",
      name: "Charles Goodyear",
      description: "Self-taught American chemist and inventor who discovered vulcanized rubber.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Southworth_and_Hawes_-_Charles_Goodyear_%28Zeno_Fotografie%29_crop.png/500px-Southworth_and_Hawes_-_Charles_Goodyear_%28Zeno_Fotografie%29_crop.png",
      article: dec29BirthdaysArticles.dec29_bday_charles_goodyear
    },
    {
      year: "1808 - 1875",
      name: "Andrew Johnson",
      description: "17th President of the United States who clashed with Congress over Reconstruction and faced impeachment.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Andrew_Johnson_photo_portrait_head_and_shoulders%2C_c1870-1880-Edit1.jpg/500px-Andrew_Johnson_photo_portrait_head_and_shoulders%2C_c1870-1880-Edit1.jpg",
      article: dec29BirthdaysArticles.dec29_bday_andrew_johnson
    },
    {
      year: "1809 - 1898",
      name: "William Ewart Gladstone",
      description: "Four-time British Liberal Prime Minister famed for fiscal reform, free trade, and Irish Home Rule.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/William_Ewart_Gladstone%2C_1892_%28cropped%29.jpg/500px-William_Ewart_Gladstone%2C_1892_%28cropped%29.jpg",
      article: dec29BirthdaysArticles.dec29_bday_william_gladstone
    },
    {
      year: "1896 - 1974",
      name: "David Alfaro Siqueiros",
      description: "Mexican muralist and political activist known for monumental public murals painted with industrial lacquers.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/46/David_Alfaro_Siqueiros_%28El_Coronelazo%29.jpg",
      article: dec29BirthdaysArticles.dec29_bday_david_alfaro_siqueiros
    },
    {
      year: "1910 - 2013",
      name: "Ronald Coase",
      description: "British-American Nobel laureate economist who founded modern law and economics through transaction cost theory.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Coase_scan_11_edited_%28cropped%29.jpg/500px-Coase_scan_11_edited_%28cropped%29.jpg",
      article: dec29BirthdaysArticles.dec29_bday_ronald_coase
    },
    {
      year: "1936 - 2017",
      name: "Mary Tyler Moore",
      description: "Seven-time Emmy-winning actress and MTM Enterprises co-founder celebrated from The Dick Van Dyke Show to Ordinary People.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/d/dc/Mary_Tyler_Moore_-_1978.jpg/500px-Mary_Tyler_Moore_-_1978.jpg",
      article: dec29BirthdaysArticles.dec29_bday_mary_tyler_moore
    }
  ],
  celebrities: [
    {
      year: "1938",
      name: "Jon Voight",
      description: "Oscar-winning American actor celebrated for Midnight Cowboy, Coming Home, Deliverance, and Ray Donovan.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Jon_Voight_2024_%282%29.jpg/500px-Jon_Voight_2024_%282%29.jpg",
      article: dec29CelebritiesArticles.dec29_celeb_jon_voight
    },
    {
      year: "1947",
      name: "Ted Danson",
      description: "Two-time Emmy winner starring across Cheers, Becker, Damages, CSI, and The Good Place.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/%27The_Good_Place%27_cast_and_crew_visit_San_Diego_Comic_Con_for_a_panel_%2843100198314%29_%28cropped_2%29.jpg/500px-%27The_Good_Place%27_cast_and_crew_visit_San_Diego_Comic_Con_for_a_panel_%2843100198314%29_%28cropped_2%29.jpg",
      article: dec29CelebritiesArticles.dec29_celeb_ted_danson
    },
    {
      year: "1972",
      name: "Jude Law",
      description: "Two-time Oscar-nominated British actor praised in The Talented Mr. Ripley, Cold Mountain, and Sherlock Holmes.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Jude_Law-7806_%28cropped%29.jpg/500px-Jude_Law-7806_%28cropped%29.jpg",
      article: dec29CelebritiesArticles.dec29_celeb_jude_law
    },
    {
      year: "1979",
      name: "Diego Luna",
      description: "Mexican actor and director famed for Y Tu Mamá También, Rogue One, and Star Wars series Andor.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Diego_Luna-4406.jpg/500px-Diego_Luna-4406.jpg",
      article: dec29CelebritiesArticles.dec29_celeb_diego_luna
    },
    {
      year: "1982",
      name: "Alison Brie",
      description: "American actress and screenwriter known for Mad Men, Community, GLOW, and BoJack Horseman.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Alison_Brie_at_the_2025_Sundance_Film_Festival_02_%28cropped%29.jpg/500px-Alison_Brie_at_the_2025_Sundance_Film_Festival_02_%28cropped%29.jpg",
      article: dec29CelebritiesArticles.dec29_celeb_alison_brie
    },
    {
      year: "1989",
      name: "Kei Nishikori",
      description: "Japanese tennis star who became the first Asian man to reach a Grand Slam singles final at the 2014 US Open.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Nishikori_RG18_%2856%29_%2842077294635%29.jpg/500px-Nishikori_RG18_%2856%29_%2842077294635%29.jpg",
      article: dec29CelebritiesArticles.dec29_celeb_kei_nishikori
    }
  ],
  deaths: [
    {
      year: "1748 - 1825",
      name: "Jacques-Louis David",
      description: "French Neoclassical painter behind The Oath of the Horatii, The Death of Marat, and Napoleon portraits.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Autoportrait_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3705_%3B_MN_102.jpg/500px-Autoportrait_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3705_%3B_MN_102.jpg",
      article: dec29DeathsArticles.dec29_death_jacques_louis_david
    },
    {
      year: "1830 - 1894",
      name: "Christina Rossetti",
      description: "Victorian English poet celebrated for Goblin Market, Remember, and In the Bleak Midwinter.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/63/Christina_Rossetti_4.jpg",
      article: dec29DeathsArticles.dec29_death_christina_rossetti
    },
    {
      year: "1875 - 1926",
      name: "Rainer Maria Rilke",
      description: "Bohemian-Austrian poet behind Duino Elegies, Sonnets to Orpheus, and Letters to a Young Poet.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Rainer_Maria_Rilke_1900.jpg",
      article: dec29DeathsArticles.dec29_death_rainer_maria_rilke
    },
    {
      year: "1932 - 1986",
      name: "Andrei Tarkovsky",
      description: "Soviet film director renowned for poetic masterpieces Andrei Rublev, Solaris, Mirror, and Stalker.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Andrei_Tarkovsky_by_Boris_Baldin_%28cropped%29.jpg/500px-Andrei_Tarkovsky_by_Boris_Baldin_%28cropped%29.jpg",
      article: dec29DeathsArticles.dec29_death_andrei_tarkovsky
    },
    {
      year: "1922 - 2020",
      name: "Pierre Cardin",
      description: "Avant-garde fashion designer celebrated for Space Age couture and global luxury brand licensing.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Pierre_Cardin_1978_%28cropped%29.JPG",
      article: dec29DeathsArticles.dec29_death_pierre_cardin
    },
    {
      year: "1924 - 2024",
      name: "Jimmy Carter",
      description: "39th U.S. President, Nobel Peace laureate, and longest-lived American president who reached age 100.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Jimmy_Carter_%28cropped%29.jpg/500px-Jimmy_Carter_%28cropped%29.jpg",
      article: dec29DeathsArticles.dec29_death_jimmy_carter
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1748 - 1825",
      name: "Jacques-Louis David",
      description: "French Neoclassical painter behind The Oath of the Horatii, The Death of Marat, and Napoleon portraits.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Autoportrait_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3705_%3B_MN_102.jpg/500px-Autoportrait_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3705_%3B_MN_102.jpg",
      article: dec29DeathsArticles.dec29_death_jacques_louis_david
    },
    {
      year: "1830 - 1894",
      name: "Christina Rossetti",
      description: "Victorian English poet celebrated for Goblin Market, Remember, and In the Bleak Midwinter.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/63/Christina_Rossetti_4.jpg",
      article: dec29DeathsArticles.dec29_death_christina_rossetti
    },
    {
      year: "1875 - 1926",
      name: "Rainer Maria Rilke",
      description: "Bohemian-Austrian poet behind Duino Elegies, Sonnets to Orpheus, and Letters to a Young Poet.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Rainer_Maria_Rilke_1900.jpg",
      article: dec29DeathsArticles.dec29_death_rainer_maria_rilke
    },
    {
      year: "1932 - 1986",
      name: "Andrei Tarkovsky",
      description: "Soviet film director renowned for poetic masterpieces Andrei Rublev, Solaris, Mirror, and Stalker.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Andrei_Tarkovsky_by_Boris_Baldin_%28cropped%29.jpg/500px-Andrei_Tarkovsky_by_Boris_Baldin_%28cropped%29.jpg",
      article: dec29DeathsArticles.dec29_death_andrei_tarkovsky
    },
    {
      year: "1922 - 2020",
      name: "Pierre Cardin",
      description: "Avant-garde fashion designer celebrated for Space Age couture and global luxury brand licensing.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Pierre_Cardin_1978_%28cropped%29.JPG",
      article: dec29DeathsArticles.dec29_death_pierre_cardin
    },
    {
      year: "1924 - 2024",
      name: "Jimmy Carter",
      description: "39th U.S. President, Nobel Peace laureate, and longest-lived American president who reached age 100.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Jimmy_Carter_%28cropped%29.jpg/500px-Jimmy_Carter_%28cropped%29.jpg",
      article: dec29DeathsArticles.dec29_death_jimmy_carter
    }
  ],
  recordsBroken: [
    {
      year: "1956",
      title: "Elvis Presley Places Ten Simultaneous Singles on Billboard Top 100",
      text: "Elvis Presley places ten simultaneous singles on the Billboard Top 100 chart to establish an unprecedented solo hit mark for pop music."
    },
    {
      year: "1979",
      title: "Vernon Perry Intercepts Four Passes in One NFL Playoff Game",
      text: "Safety Vernon Perry intercepts four passes in Houston's 17-14 win over San Diego to set an NFL single-game postseason defensive record."
    },
    {
      year: "1989",
      title: "Tokyo Nikkei 225 Closes at All Time 38,915 Point Peak",
      text: "Tokyo's Nikkei 225 index reaches its peak close of 38,915.87 points and holds that Japanese stock market record for thirty-four years."
    },
    {
      year: "2010",
      title: "Over 2,800 Kuchipudi Dancers Set Guinness World Record in India",
      text: "More than 2,800 Kuchipudi classical dancers gather together in Hyderabad, India to earn a Guinness World Record for the largest Kuchipudi dance performance."
    },
    {
      year: "2022",
      title: "Wesley Williams Rides Record 9.71 Meter Unicycle in Stuttgart",
      text: "Acrobat Wesley Williams rides a 9.71-meter unicycle in Stuttgart to claim the Guinness World Record for the tallest unicycle ever ridden."
    }
  ],
  weddings: [
    {
      year: "1953",
      text: "Archduke Robert of Austria enters into marriage with Princess Margherita of Savoy-Aosta during a religious royal ceremony uniting two European houses."
    },
    {
      year: "1983",
      text: "Princess Caroline of Monaco marries Stefano Casiraghi in a civil ceremony inside the Princely Palace surrounded by family and guests."
    },
    {
      year: "2012",
      text: "Actor Zach Gilford weds actress Kiele Sanchez during an intimate winter celebration held at a scenic outdoor setting in California."
    },
    {
      year: "2013",
      text: "Dancer Flavia Cacace exchanges wedding vows with actor Jimi Mistry at the St. Pancras Renaissance Hotel in central London."
    },
    {
      year: "2022",
      text: "Actress Daniella Monet unites in marriage with Andrew Gardner during a private winter wedding ceremony after years together as a couple."
    }
  ],
  divorces: [
    {
      year: "2006",
      text: "Dancer Dita Von Teese files for divorce from singer Marilyn Manson in Los Angeles after a turbulent year of married life."
    },
    {
      year: "2009",
      text: "Poker champion Phil Ivey dissolves marriage with Luciaetta Ivey by official court decree granted after seven years as a couple."
    },
    {
      year: "2016",
      text: "Actress Halle Berry finalizes divorce from actor Olivier Martinez before a Los Angeles court after three years spent as spouses."
    },
    {
      year: "2022",
      text: "Broadcaster T.J. Holmes ends marriage to attorney Marilee Fiebig through formal divorce papers submitted inside New York City court."
    },
    {
      year: "2023",
      text: "Actor Steve Burton divorces Sheree Burton by official court judgment granted more than a year after the initial summer filing."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Christina Rossetti",
        year: "1830 - 1894",
        description: "Victorian poet famed for Goblin Market and In the Bleak Midwinter.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/63/Christina_Rossetti_4.jpg",
        article: dec29DeathsArticles.dec29_death_christina_rossetti
      },
      {
        name: "Rainer Maria Rilke",
        year: "1875 - 1926",
        description: "Poet behind Duino Elegies and Letters to a Young Poet.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Rainer_Maria_Rilke_1900.jpg",
        article: dec29DeathsArticles.dec29_death_rainer_maria_rilke
      }
    ],
    scientists: [
      {
        name: "Ronald Coase",
        year: "1910 - 2013",
        description: "Nobel economist behind transaction cost theory and law and economics.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Coase_scan_11_edited_%28cropped%29.jpg/500px-Coase_scan_11_edited_%28cropped%29.jpg",
        article: dec29BirthdaysArticles.dec29_bday_ronald_coase
      }
    ],
    revolutionaries: [],
    kings: [],
    inventors: [
      {
        name: "Charles Goodyear",
        year: "1800 - 1860",
        description: "Inventor who discovered vulcanized rubber.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Southworth_and_Hawes_-_Charles_Goodyear_%28Zeno_Fotografie%29_crop.png/500px-Southworth_and_Hawes_-_Charles_Goodyear_%28Zeno_Fotografie%29_crop.png",
        article: dec29BirthdaysArticles.dec29_bday_charles_goodyear
      }
    ],
    notable: [
      {
        name: "Andrew Johnson",
        year: "1808 - 1875",
        description: "17th President of the United States during Reconstruction.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Andrew_Johnson_photo_portrait_head_and_shoulders%2C_c1870-1880-Edit1.jpg/500px-Andrew_Johnson_photo_portrait_head_and_shoulders%2C_c1870-1880-Edit1.jpg",
        article: dec29BirthdaysArticles.dec29_bday_andrew_johnson
      },
      {
        name: "William Ewart Gladstone",
        year: "1809 - 1898",
        description: "Four-time British Liberal Prime Minister.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/William_Ewart_Gladstone%2C_1892_%28cropped%29.jpg/500px-William_Ewart_Gladstone%2C_1892_%28cropped%29.jpg",
        article: dec29BirthdaysArticles.dec29_bday_william_gladstone
      },
      {
        name: "David Alfaro Siqueiros",
        year: "1896 - 1974",
        description: "Mexican muralist behind dynamic industrial public art.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/46/David_Alfaro_Siqueiros_%28El_Coronelazo%29.jpg",
        article: dec29BirthdaysArticles.dec29_bday_david_alfaro_siqueiros
      },
      {
        name: "Mary Tyler Moore",
        year: "1936 - 2017",
        description: "Sitcom trailblazer and co-founder of MTM Enterprises.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/d/dc/Mary_Tyler_Moore_-_1978.jpg/500px-Mary_Tyler_Moore_-_1978.jpg",
        article: dec29BirthdaysArticles.dec29_bday_mary_tyler_moore
      },
      {
        name: "Jacques-Louis David",
        year: "1748 - 1825",
        description: "French Neoclassical painter of the Revolution and Napoleon.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Autoportrait_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3705_%3B_MN_102.jpg/500px-Autoportrait_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3705_%3B_MN_102.jpg",
        article: dec29DeathsArticles.dec29_death_jacques_louis_david
      },
      {
        name: "Andrei Tarkovsky",
        year: "1932 - 1986",
        description: "Visionary Soviet film director behind Solaris and Stalker.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Andrei_Tarkovsky_by_Boris_Baldin_%28cropped%29.jpg/500px-Andrei_Tarkovsky_by_Boris_Baldin_%28cropped%29.jpg",
        article: dec29DeathsArticles.dec29_death_andrei_tarkovsky
      },
      {
        name: "Pierre Cardin",
        year: "1922 - 2020",
        description: "Space Age fashion designer and licensing pioneer.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Pierre_Cardin_1978_%28cropped%29.JPG",
        article: dec29DeathsArticles.dec29_death_pierre_cardin
      },
      {
        name: "Jimmy Carter",
        year: "1924 - 2024",
        description: "39th U.S. President and Nobel Peace Prize humanitarian.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Jimmy_Carter_%28cropped%29.jpg/500px-Jimmy_Carter_%28cropped%29.jpg",
        article: dec29DeathsArticles.dec29_death_jimmy_carter
      }
    ]
  },
  quote: {
    text: "Try to be a rainbow in someone's cloud.",
    author: "Maya Angelou"
  },
  quotes: [
    {
      text: "Try to be a rainbow in someone's cloud.",
      author: "Maya Angelou"
    },
    {
      text: "It always seems impossible until it is done.",
      author: "Nelson Mandela"
    },
    {
      text: "Alone we can do so little. Together we can do so much.",
      author: "Helen Keller"
    },
    {
      text: "Government of the people, by the people, for the people, shall not perish from the earth.",
      author: "Abraham Lincoln"
    }
  ],
  trending: [
    "Second Great Fire 1940",
    "Texas Annexation 1845",
    "Thomas Becket 1170",
    "Patriots 16-0 Season",
    "Jimmy Carter 1924-2024"
  ],
  didYouKnow: {
    year: "1915",
    text: "French lawmakers passed a wartime bill granting foreign allies permanent land for their fallen soldiers' graves. They declared the quiet cemeteries a free gift from the people of France so families would always know their loved ones rested on protected ground forever."
  },
  funFact: {
    year: "1566",
    text: "Danish astronomer Tycho Brahe fought a late-night sword duel against his cousin after a heated argument over who was better at math. Brahe lost the bridge of his nose and wore a metal fake for life that modern tests proved was brass, not gold."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1800 - 1860",
        name: "Charles Goodyear",
        description: "Inventor of vulcanized rubber",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Southworth_and_Hawes_-_Charles_Goodyear_%28Zeno_Fotografie%29_crop.png/500px-Southworth_and_Hawes_-_Charles_Goodyear_%28Zeno_Fotografie%29_crop.png",
        article: dec29BirthdaysArticles.dec29_bday_charles_goodyear
      },
      {
        year: "1808 - 1875",
        name: "Andrew Johnson",
        description: "17th U.S. President",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Andrew_Johnson_photo_portrait_head_and_shoulders%2C_c1870-1880-Edit1.jpg/500px-Andrew_Johnson_photo_portrait_head_and_shoulders%2C_c1870-1880-Edit1.jpg",
        article: dec29BirthdaysArticles.dec29_bday_andrew_johnson
      },
      {
        year: "1809 - 1898",
        name: "William Ewart Gladstone",
        description: "Four-time UK Prime Minister",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/William_Ewart_Gladstone%2C_1892_%28cropped%29.jpg/500px-William_Ewart_Gladstone%2C_1892_%28cropped%29.jpg",
        article: dec29BirthdaysArticles.dec29_bday_william_gladstone
      },
      {
        year: "1896 - 1974",
        name: "David Alfaro Siqueiros",
        description: "Mexican muralist and activist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/46/David_Alfaro_Siqueiros_%28El_Coronelazo%29.jpg",
        article: dec29BirthdaysArticles.dec29_bday_david_alfaro_siqueiros
      },
      {
        year: "1910 - 2013",
        name: "Ronald Coase",
        description: "Nobel laureate economist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Coase_scan_11_edited_%28cropped%29.jpg/500px-Coase_scan_11_edited_%28cropped%29.jpg",
        article: dec29BirthdaysArticles.dec29_bday_ronald_coase
      },
      {
        year: "1936 - 2017",
        name: "Mary Tyler Moore",
        description: "Emmy-winning TV trailblazer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/d/dc/Mary_Tyler_Moore_-_1978.jpg/500px-Mary_Tyler_Moore_-_1978.jpg",
        article: dec29BirthdaysArticles.dec29_bday_mary_tyler_moore
      }
    ],
    historicalFact: {
      text: "President James K. Polk saw gas lamps glow inside the White House for the first time ever. Workers piped lines from a newly chartered company to replace messy candles and oil lamps.",
      year: "1848"
    },
    todaysStars: [
      {
        year: "1938",
        name: "Jon Voight",
        description: "Oscar-winning film actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Jon_Voight_2024_%282%29.jpg/500px-Jon_Voight_2024_%282%29.jpg",
        article: dec29CelebritiesArticles.dec29_celeb_jon_voight
      },
      {
        year: "1947",
        name: "Ted Danson",
        description: "Cheers and The Good Place star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/%27The_Good_Place%27_cast_and_crew_visit_San_Diego_Comic_Con_for_a_panel_%2843100198314%29_%28cropped_2%29.jpg/500px-%27The_Good_Place%27_cast_and_crew_visit_San_Diego_Comic_Con_for_a_panel_%2843100198314%29_%28cropped_2%29.jpg",
        article: dec29CelebritiesArticles.dec29_celeb_ted_danson
      },
      {
        year: "1972",
        name: "Jude Law",
        description: "British stage and screen actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Jude_Law-7806_%28cropped%29.jpg/500px-Jude_Law-7806_%28cropped%29.jpg",
        article: dec29CelebritiesArticles.dec29_celeb_jude_law
      },
      {
        year: "1979",
        name: "Diego Luna",
        description: "Andor and Rogue One actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Diego_Luna-4406.jpg/500px-Diego_Luna-4406.jpg",
        article: dec29CelebritiesArticles.dec29_celeb_diego_luna
      },
      {
        year: "1982",
        name: "Alison Brie",
        description: "Mad Men, Community, and GLOW star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Alison_Brie_at_the_2025_Sundance_Film_Festival_02_%28cropped%29.jpg/500px-Alison_Brie_at_the_2025_Sundance_Film_Festival_02_%28cropped%29.jpg",
        article: dec29CelebritiesArticles.dec29_celeb_alison_brie
      },
      {
        year: "1989",
        name: "Kei Nishikori",
        description: "Japanese Grand Slam finalist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Nishikori_RG18_%2856%29_%2842077294635%29.jpg/500px-Nishikori_RG18_%2856%29_%2842077294635%29.jpg",
        article: dec29CelebritiesArticles.dec29_celeb_kei_nishikori
      }
    ],
    inventionArchive: [
      {
        year: "1860",
        text: "Britain's Royal Navy launches HMS Warrior at the Thames Ironworks as the world's first ocean-going iron-hulled armored warship built with screw propulsion."
      },
      {
        year: "1891",
        text: "Inventor Thomas Edison patents an electrostatic induction wireless signaling system built to pass messages between offshore vessels and coastal telegraph stations."
      },
      {
        year: "1923",
        text: "Engineer Vladimir Zworykin designs the Iconoscope electronic camera tube and files his formal technical application to pioneer modern television broadcasting systems."
      },
      {
        year: "1959",
        text: "Physicist Richard Feynman demonstrates the idea of atomic-scale engineering during his famous Caltech lecture called There's Plenty of Room at the Bottom."
      },
      {
        year: "2004",
        text: "NIST introduces a rice-grain-sized chip-scale atomic magnetometer capable of detecting tiny magnetic field shifts while running on battery power."
      },
      {
        year: "2016",
        text: "China opens the towering Beipanjiang Duge Bridge above the Nizhu River gorge to carry expressway traffic 565 meters above the canyon floor."
      }
    ],
    historicalRecords: [
      {
        year: "1956",
        text: "Elvis Presley places ten simultaneous singles on the Billboard Top 100 chart to establish an unprecedented solo hit mark for pop music."
      },
      {
        year: "1979",
        text: "Safety Vernon Perry intercepts four passes in Houston's 17-14 win over San Diego to set an NFL single-game postseason defensive record."
      },
      {
        year: "1989",
        text: "Tokyo's Nikkei 225 index reaches its peak close of 38,915.87 points and holds that Japanese stock market record for thirty-four years."
      },
      {
        year: "2010",
        text: "More than 2,800 Kuchipudi classical dancers gather together in Hyderabad, India to earn a Guinness World Record for the largest Kuchipudi dance performance."
      },
      {
        year: "2022",
        text: "Acrobat Wesley Williams rides a 9.71-meter unicycle in Stuttgart to claim the Guinness World Record for the tallest unicycle ever ridden."
      }
    ]
  }
};
