import { DayData } from "../../types";
import { dec24EventsArticles } from "./dec24/eventsArticles";
import { dec24FirstTimeArticles } from "./dec24/firstTimeArticles";
import { dec24WarArticles } from "./dec24/warArticles";
import { dec24FilmArticles } from "./dec24/filmArticles";
import { dec24CrimesArticles } from "./dec24/crimesArticles";
import { dec24MusicArticles } from "./dec24/musicArticles";
import { dec24SportArticles } from "./dec24/sportArticles";
import { dec24BirthdaysArticles } from "./dec24/birthdaysArticles";
import { dec24CelebritiesArticles } from "./dec24/celebritiesArticles";
import { dec24DeathsArticles } from "./dec24/deathsArticles";

export const December24Data: DayData = {
  date: "December 24",
  headline: "Verdi's Aida in Cairo, Christmas Truce, and Apollo 8 Lunar Orbit",
  events: [
    {
      id: "dec24_1",
      year: "1871",
      title: "Khedivial Opera House Stages World Premiere of Verdi Opera Aida in Cairo",
      imageLabel: "Verdi Opera Aida Cairo Premiere",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/43/Set_design_by_Philippe_Chaperon_for_Act4_sc2_of_Aida_by_Verdi_1880_Paris.jpg",
      featuredImage: {
        title: "Verdi Opera Aida Cairo Premiere",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/43/Set_design_by_Philippe_Chaperon_for_Act4_sc2_of_Aida_by_Verdi_1880_Paris.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Aida",
        credit: "Wikimedia Commons"
      },
      text: "Khedivial Opera House in Cairo stages the world premiere of Giuseppe Verdi's opera Aida, commissioned to celebrate modern Egypt's grand cultural ambitions along the Nile.\n[FEATURED_IMAGE]\nTitle: Verdi Opera Aida Cairo Premiere\nImage URL: https://upload.wikimedia.org/wikipedia/commons/4/43/Set_design_by_Philippe_Chaperon_for_Act4_sc2_of_Aida_by_Verdi_1880_Paris.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Aida\nCaption: Stage set design by Philippe Chaperon for Act IV Scene 2 of Giuseppe Verdi's Aida, the grand opera that premiered in Cairo on December 24, 1871.\n[/FEATURED_IMAGE]",
      article: dec24EventsArticles.dec24_1_verdi_aida_cairo_premiere_1871
    },
    {
      id: "dec24_2",
      year: "1814",
      title: "British and American Delegates Sign Treaty of Ghent Ending War of Eighteen Twelve",
      text: "Delegates in Belgium sign the Treaty of Ghent between Britain and the United States to end the War of 1812 and restore both nations' prewar territorial boundaries fully.",
      article: dec24EventsArticles.dec24_2_treaty_of_ghent_signed_1814
    },
    {
      id: "dec24_3",
      year: "1914",
      title: "Warring Soldiers Silence Rifles Along Western Front Beginning Christmas Truce",
      text: "Soldiers across the Western Front silence rifles during World War I to launch the Christmas Truce, as enemy troops meet between trenches and share greetings and carols.",
      article: dec24EventsArticles.dec24_3_world_war_i_christmas_truce_1914
    },
    {
      id: "dec24_4",
      year: "1951",
      title: "Libya Gains Formal Independence as King Idris Proclaims New North African Kingdom",
      text: "Libya gains formal independence from United Nations trusteeship as King Idris I proclaims the new North African kingdom in Benghazi before joyous crowds and envoys.",
      article: dec24EventsArticles.dec24_4_libya_gains_independence_1951
    },
    {
      id: "dec24_5",
      year: "2005",
      title: "Chad Declares State of Belligerence Against Sudan After Deadly Adre Attack",
      text: "Chad declares a state of belligerence against Sudan after deadly cross-border clashes hit the eastern town of Adre and deepen regional tensions across Central Africa.",
      article: dec24EventsArticles.dec24_5_chad_belligerence_sudan_2005
    },
    {
      id: "dec24_6",
      year: "2020",
      title: "United Kingdom and European Union Finalize Post Brexit Trade and Cooperation Deal",
      text: "Negotiators in Brussels and London finalize the post-Brexit Trade and Cooperation Agreement and set tariff-free commerce and fishing terms for Britain's European exit.",
      article: dec24EventsArticles.dec24_6_brexit_trade_agreement_2020
    }
  ],
  firstTimeEver: [
    {
      id: "dec24_fte_1",
      year: "1777",
      title: "Captain James Cook Sights Kiritimati Coral Atoll in Central Pacific Ocean",
      text: "Captain James Cook sails into a vast Pacific lagoon and sights Kiritimati for Europe; he charts the largest coral atoll by land area anywhere on Earth on that voyage.",
      article: dec24FirstTimeArticles.dec24_fte_1_james_cook_kiritimati_1777
    },
    {
      id: "dec24_fte_2",
      year: "1923",
      title: "President Calvin Coolidge Lights First National Christmas Tree Outside White House",
      text: "President Calvin Coolidge switches on the first National Christmas Tree outside the White House Ellipse before cheering Washington crowds, illuminating 2,500 colorful bulbs.",
      article: dec24FirstTimeArticles.dec24_fte_2_first_national_christmas_tree_1923
    },
    {
      id: "dec24_fte_3",
      year: "1968",
      title: "Apollo Eight Crew Enters Lunar Orbit Becoming First Humans to Circle Moon",
      text: "Apollo 8 astronauts Frank Borman, James Lovell, and William Anders fire their service engine behind the Moon, becoming the first humans ever to enter lunar orbit.",
      article: dec24FirstTimeArticles.dec24_fte_3_apollo_8_lunar_orbit_1968
    },
    {
      id: "dec24_fte_4",
      year: "1973",
      title: "President Richard Nixon Signs District of Columbia Home Rule Act Into Law",
      text: "President Richard Nixon signs the District of Columbia Home Rule Act into law, giving Washington residents their first elected mayor and council in roughly a century.",
      article: dec24FirstTimeArticles.dec24_fte_4_dc_home_rule_act_1973
    },
    {
      id: "dec24_fte_5",
      year: "2004",
      title: "NASA Controllers Transmit Command Releasing Huygens Probe Toward Saturn Moon Titan",
      text: "Cassini controllers transmit commands releasing Europe's Huygens probe toward Saturn's hazy moon Titan, preparing humanity's first outer-solar-system landing attempt.",
      article: dec24FirstTimeArticles.dec24_fte_5_huygens_probe_released_2004
    },
    {
      id: "dec24_fte_6",
      year: "2011",
      title: "Vietjet Air Completes Inaugural Commercial Flight Linking Ho Chi Minh City and Hanoi",
      text: "Private low-cost carrier VietJet Air completes its maiden commercial flight from Ho Chi Minh City to Hanoi, launching competitive budget aviation across Vietnam.",
      article: dec24FirstTimeArticles.dec24_fte_6_vietjet_inaugural_flight_2011
    }
  ],
  war: [
    {
      id: "dec24_war_1",
      year: "1144",
      title: "Atabeg Imad al-Din Zengi Storms Crusader County Capital of Edessa",
      text: "Forces under Imad al-Din Zengi breach the walls of Edessa after a four-week siege, capturing the first Crusader state capital and helping trigger the Second Crusade.",
      article: dec24WarArticles.dec24_war_1_zengi_captures_edessa_1144
    },
    {
      id: "dec24_war_2",
      year: "1737",
      title: "Maratha Cavalry Under Peshwa Baji Rao Defeats Mughal Army at Bhopal",
      text: "Maratha cavalry led by Peshwa Baji Rao I encircle and defeat a larger Mughal coalition near Bhopal, securing decisive Maratha supremacy across central India.",
      article: dec24WarArticles.dec24_war_2_battle_of_bhopal_1737
    },
    {
      id: "dec24_war_3",
      year: "1941",
      title: "British Eighth Army Recaptures Libyan Port of Benghazi During Operation Crusader",
      text: "Britain's Eighth Army re-enters the strategic Libyan port of Benghazi during Operation Crusader after Axis forces withdraw westward across Cyrenaica.",
      article: dec24WarArticles.dec24_war_3_eight_army_recaptures_benghazi_1941
    },
    {
      id: "dec24_war_4",
      year: "1943",
      title: "Allied Leaders Appoint General Dwight Eisenhower Supreme Commander for Operation Overlord",
      text: "President Franklin D. Roosevelt announces General Dwight D. Eisenhower as Supreme Allied Commander for Operation Overlord, the planned cross-Channel invasion of France.",
      article: dec24WarArticles.dec24_war_4_eisenhower_overlord_commander_1943
    },
    {
      id: "dec24_war_5",
      year: "2008",
      title: "Lord Resistance Army Launches Coordinated Christmas Eve Attacks in Northeastern Congo",
      text: "Fighters of the Lord's Resistance Army launch coordinated Christmas Eve massacres across villages in northeastern Congo, striking Faradje, Dungu, and Doruma.",
      article: dec24WarArticles.dec24_war_5_lra_christmas_massacres_2008
    },
    {
      id: "dec24_war_6",
      year: "2021",
      title: "Myanmar Military Troops Kill Dozens of Fleeing Civilians in Mo So Massacre",
      text: "Myanmar military troops kill and burn dozens of fleeing civilians and two humanitarian workers near Mo So village in Kayah State during post-coup fighting.",
      article: dec24WarArticles.dec24_war_6_mo_so_massacre_myanmar_2021
    }
  ],
  film: [
    {
      id: "dec24_film_1",
      year: "1937",
      title: "Walt Disney Releases Animated Short Lonesome Ghosts Featuring Classic Comic Trio",
      text: "Walt Disney releases the classic Technicolor cartoon Lonesome Ghosts, pairing Mickey Mouse, Donald Duck, and Goofy as hapless ghost exterminators inside a haunted mansion.",
      article: dec24FilmArticles.dec24_film_1_lonesome_ghosts_1937
    },
    {
      id: "dec24_film_2",
      year: "1970",
      title: "Disney Premieres Musical Comedy Feature The Aristocats Across North American Cinemas",
      text: "Walt Disney Productions opens the animated jazz comedy The Aristocats, the final film project approved personally by Walt Disney before his death in 1966.",
      article: dec24FilmArticles.dec24_film_2_the_aristocats_1970
    },
    {
      id: "dec24_film_3",
      year: "2007",
      title: "DreamWorks Holiday Special Shrek the Halls Premieres on British Television BBC One",
      text: "DreamWorks Animation's festive television special Shrek the Halls makes its British broadcast debut on BBC One to strong Christmas Eve family viewership.",
      article: dec24FilmArticles.dec24_film_3_shrek_the_halls_bbc_one_2007
    },
    {
      id: "dec24_film_4",
      year: "2012",
      title: "Channel Four Broadcasts Animated Sequel The Snowman and the Snowdog Across Britain",
      text: "Channel 4 airs the hand-drawn animated sequel The Snowman and the Snowdog, celebrating thirty years since Raymond Briggs's beloved 1982 holiday classic.",
      article: dec24FilmArticles.dec24_film_4_snowman_and_snowdog_2012
    },
    {
      id: "dec24_film_5",
      year: "2014",
      title: "Sony Pictures Releases Satire Film The Interview Online After Cyberattack Threats",
      text: "Following a devastating cyberattack and theater threats, Sony Pictures pivots to release the political satire The Interview digitally on Christmas Eve across major platforms.",
      article: dec24FilmArticles.dec24_film_5_sony_releases_the_interview_2014
    }
  ],
  crimes: [
    {
      id: "dec24_crime_1",
      year: "1800",
      title: "Royalist Plotters Detonate Wagon Bomb Near Napoleon Carriage in Paris",
      text: "Royalist conspirators detonate a shrapnel-packed wagon bomb on Rue Saint-Nicaise in Paris, narrowly missing First Consul Napoleon Bonaparte while killing innocent bystanders.",
      article: dec24CrimesArticles.dec24_crime_1_rue_saint_nicaise_bomb_1800
    },
    {
      id: "dec24_crime_2",
      year: "1942",
      title: "Monarchist Assassin Shoots Vichy Admiral Francois Darlan Dead Inside Algiers",
      text: "Young French monarchist Fernand Bonnier de La Chapelle shoots Vichy Admiral François Darlan dead inside Algiers headquarters, reshaping Free French wartime leadership.",
      article: dec24CrimesArticles.dec24_crime_2_darlan_assassination_algiers_1942
    },
    {
      id: "dec24_crime_3",
      year: "1999",
      title: "Armed Hijackers Seize Indian Airlines Flight Eight Fourteen Bound for New Delhi",
      text: "Five armed militants hijack Indian Airlines Flight 814 after takeoff from Kathmandu, forcing a tense week-long standoff in Taliban-controlled Kandahar, Afghanistan.",
      article: dec24CrimesArticles.dec24_crime_3_indian_airlines_814_hijack_1999
    },
    {
      id: "dec24_crime_4",
      year: "2003",
      title: "Spanish Police Foil ETA Holiday Bomb Plot Seizing Explosives at Chamartin Station",
      text: "Spanish police arrest two ETA operatives and intercept timed explosives hidden in suitcases bound for Madrid's crowded Chamartín railway station during holiday travel.",
      article: dec24CrimesArticles.dec24_crime_4_madrid_chamartin_eta_plot_2003
    },
    {
      id: "dec24_crime_5",
      year: "2013",
      title: "Truck Bomber Strikes Dakahlia Security Directorate in Egyptian City of Mansoura",
      text: "An overnight truck bomb explodes outside the Dakahlia Security Directorate in Mansoura, Egypt, killing sixteen people in an attack claimed by Ansar Bait al-Maqdis.",
      article: dec24CrimesArticles.dec24_crime_5_mansoura_security_bombing_2013
    }
  ],
  music: [
    {
      id: "dec24_music_1",
      year: "1818",
      title: "Franz Xaver Gruber and Joseph Mohr Premiere Silent Night Inside Austrian Church",
      text: "Priest Joseph Mohr and organist Franz Xaver Gruber perform 'Silent Night' for the very first time in Oberndorf, Austria, accompanied by a single acoustic guitar.",
      article: dec24MusicArticles.dec24_music_1_silent_night_premiere_1818
    },
    {
      id: "dec24_music_2",
      year: "1977",
      title: "Bee Gees Reach Number One With Ballad How Deep Is Your Love",
      text: "The Bee Gees top the Billboard Hot 100 with 'How Deep Is Your Love,' launching the global chart reign of the Saturday Night Fever soundtrack.",
      article: dec24MusicArticles.dec24_music_2_bee_gees_how_deep_is_your_love_1977
    },
    {
      id: "dec24_music_3",
      year: "1988",
      title: "Seattle Trio Nirvana Enters Reciprocal Recording Tracking Debut Album Bleach",
      text: "Kurt Cobain, Krist Novoselic, and Chad Channing step into Seattle's Reciprocal Recording studio with Jack Endino for the opening five-hour session of Bleach.",
      article: dec24MusicArticles.dec24_music_3_nirvana_first_bleach_session_1988
    },
    {
      id: "dec24_music_4",
      year: "2016",
      title: "Star Studded Album The Hamilton Mixtape Claims Number One on Billboard Chart",
      text: "The Hamilton Mixtape debuts at number one on the Billboard 200, reimagining Lin-Manuel Miranda's hit Broadway score through hip-hop, R&B, and pop stars.",
      article: dec24MusicArticles.dec24_music_4_hamilton_mixtape_billboard_2016
    },
    {
      id: "dec24_music_5",
      year: "2022",
      title: "American Singer SZA Earns First Number One Album as SOS Tops Billboard",
      text: "SZA claims her first Billboard 200 number-one album as SOS debuts atop the chart with massive streaming volume, beginning a historic multi-week run.",
      article: dec24MusicArticles.dec24_music_5_sza_sos_billboard_number_one_2022
    }
  ],
  sport: [
    {
      id: "dec24_sport_1",
      year: "1950",
      title: "Cleveland Browns Edge Los Angeles Rams Winning First NFL Championship Game",
      text: "Lou Groza kicks a game-winning 16-yard field goal with twenty-eight seconds left as the Cleveland Browns defeat the Los Angeles Rams 30-28 for the NFL title.",
      article: dec24SportArticles.dec24_sport_1_browns_beat_rams_nfl_title_1950
    },
    {
      id: "dec24_sport_2",
      year: "1967",
      title: "Joe Namath Passes for Four Thousand Yards Setting Pro Football Season Mark",
      text: "New York Jets quarterback Joe Namath throws for 343 yards against San Diego, becoming pro football's first 4,000-yard single-season passer with 4,007 yards.",
      article: dec24SportArticles.dec24_sport_2_joe_namath_4000_yards_1967
    },
    {
      id: "dec24_sport_3",
      year: "1989",
      title: "France Football Awards Real Madrid Legend Alfredo Di Stefano Super Ballon d Or",
      text: "France Football presents the unique Super Ballon d'Or to Real Madrid icon Alfredo Di Stéfano, honoring Europe's greatest player of the previous three decades.",
      article: dec24SportArticles.dec24_sport_3_di_stefano_super_ballon_dor_1989
    },
    {
      id: "dec24_sport_4",
      year: "2017",
      title: "New England Patriots Defeat Buffalo Bills Extending Record Twelve Win Streak",
      text: "Tom Brady leads the New England Patriots past the Buffalo Bills 37-16, extending an NFL record to eight consecutive seasons with at least twelve victories.",
      article: dec24SportArticles.dec24_sport_4_patriots_eight_straight_12_wins_2017
    },
    {
      id: "dec24_sport_5",
      year: "2023",
      title: "Detroit Lions Defeat Minnesota Vikings Claiming First Division Title Since Ninety Three",
      text: "The Detroit Lions hold off the Minnesota Vikings 30-24 in Minneapolis, capturing their first division championship in thirty years and first ever NFC North crown.",
      article: dec24SportArticles.dec24_sport_5_detroit_lions_nfc_north_2023
    }
  ],
  birthdays: [
    {
      year: "1746 - 1813",
      name: "Benjamin Rush",
      description: "American Founding Father, Declaration of Independence signer, physician, and pioneer of early psychiatric care in Philadelphia.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Benjamin_Rush_Painting_by_Peale_1783%2C_cropped.webp/500px-Benjamin_Rush_Painting_by_Peale_1783%2C_cropped.webp",
      article: dec24BirthdaysArticles.dec24_bday_benjamin_rush
    },
    {
      year: "1818 - 1889",
      name: "James Prescott Joule",
      description: "English physicist and brewer who established the mechanical equivalent of heat and helped lay the foundation of thermodynamics.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Joule_James_sitting.jpg/500px-Joule_James_sitting.jpg",
      article: dec24BirthdaysArticles.dec24_bday_james_prescott_joule
    },
    {
      year: "1868 - 1941",
      name: "Emanuel Lasker",
      description: "German mathematician, philosopher, and chess master who held the World Chess Championship for an unmatched twenty-seven years.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Bundesarchiv_Bild_102-00457%2C_Emanuel_Lasker.jpg/500px-Bundesarchiv_Bild_102-00457%2C_Emanuel_Lasker.jpg",
      article: dec24BirthdaysArticles.dec24_bday_emanuel_lasker
    },
    {
      year: "1905 - 1976",
      name: "Howard Hughes",
      description: "Billionaire American aviator, film producer, engineer, and reclusive business magnate behind TWA, RKO, and the Spruce Goose.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Howard_Hughes_1938.jpg/500px-Howard_Hughes_1938.jpg",
      article: dec24BirthdaysArticles.dec24_bday_howard_hughes
    },
    {
      year: "1922 - 1990",
      name: "Ava Gardner",
      description: "Classic Hollywood screen icon famed for The Killers, Mogambo, The Barefoot Contessa, and her independent late career in Madrid.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ava-Gardner-in-Stockholm-1954-391767746470.jpg/500px-Ava-Gardner-in-Stockholm-1954-391767746470.jpg",
      article: dec24BirthdaysArticles.dec24_bday_ava_gardner
    },
    {
      year: "1962 - 2018",
      name: "Kate Spade",
      description: "American fashion designer and entrepreneur who co-founded Kate Spade New York, turning colorful nylon handbags into global style icons.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/en/8/8a/Kate_Spade_by_Marilyn_K._Yee_1999.jpg",
      article: dec24BirthdaysArticles.dec24_bday_kate_spade
    }
  ],
  celebrities: [
    {
      year: "1940",
      name: "Anthony Fauci",
      description: "American immunologist and physician who directed the National Institute of Allergy and Infectious Diseases from 1984 to 2022.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Anthony_Fauci_in_2023_%283x4_cropped%29.jpg/500px-Anthony_Fauci_in_2023_%283x4_cropped%29.jpg",
      article: dec24CelebritiesArticles.dec24_celeb_anthony_fauci
    },
    {
      year: "1957",
      name: "Hamid Karzai",
      description: "Afghan statesman who served as President of Afghanistan from 2002 to 2014 following the Bonn Agreement.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Hamid_Karzai_listens_to_Barack_Obama_in_Kabul_2012_%28cropped%29_%282%29.jpg/500px-Hamid_Karzai_listens_to_Barack_Obama_in_Kabul_2012_%28cropped%29_%282%29.jpg",
      article: dec24CelebritiesArticles.dec24_celeb_hamid_karzai
    },
    {
      year: "1961",
      name: "Mary Barra",
      description: "American automotive executive who became General Motors' first female CEO in 2014, leading its electric-vehicle transition.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Mary_Barra%2C_official_portrait%2C_Homeland_Security_Council.jpg/500px-Mary_Barra%2C_official_portrait%2C_Homeland_Security_Council.jpg",
      article: dec24CelebritiesArticles.dec24_celeb_mary_barra
    },
    {
      year: "1971",
      name: "Ricky Martin",
      description: "Grammy-winning Puerto Rican pop superstar who sparked the 1999 Latin pop explosion with 'Livin' la Vida Loca.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ricky_Martin-4262.jpg/500px-Ricky_Martin-4262.jpg",
      article: dec24CelebritiesArticles.dec24_celeb_ricky_martin
    },
    {
      year: "1973",
      name: "Stephenie Meyer",
      description: "American novelist and film producer whose bestselling Twilight saga reshaped young-adult publishing and global cinema.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Stephenie_Meyer_by_Gage_Skidmore.jpg/500px-Stephenie_Meyer_by_Gage_Skidmore.jpg",
      article: dec24CelebritiesArticles.dec24_celeb_stephenie_meyer
    },
    {
      year: "1991",
      name: "Louis Tomlinson",
      description: "English singer-songwriter who rose to global fame in One Direction before building a successful indie-rock solo career.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Louis_Tomlinson_2019_MTV.png/500px-Louis_Tomlinson_2019_MTV.png",
      article: dec24CelebritiesArticles.dec24_celeb_louis_tomlinson
    }
  ],
  deaths: [
    {
      year: "1811 - 1863",
      name: "William Makepeace Thackeray",
      description: "Victorian English novelist, illustrator, and Punch satirist celebrated worldwide for Vanity Fair and Barry Lyndon.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/William_Makepeace_Thackeray_by_Jesse_Harrison_Whitehurst-crop.jpg/500px-William_Makepeace_Thackeray_by_Jesse_Harrison_Whitehurst-crop.jpg",
      article: dec24DeathsArticles.dec24_death_william_makepeace_thackeray
    },
    {
      year: "1840 - 1912",
      name: "Lottie Moon",
      description: "Southern Baptist missionary and educator who served nearly forty years in China and inspired the Lottie Moon Christmas Offering.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Lottie_Moon-1.jpg/500px-Lottie_Moon-1.jpg",
      article: dec24DeathsArticles.dec24_death_lottie_moon
    },
    {
      year: "1897 - 1982",
      name: "Louis Aragon",
      description: "French poet, novelist, and Resistance writer who co-founded Surrealism and authored Paris Peasant and Les Yeux d'Elsa.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Portrait_Aragon.jpg/500px-Portrait_Aragon.jpg",
      article: dec24DeathsArticles.dec24_death_louis_aragon
    },
    {
      year: "1920 - 1997",
      name: "Toshirō Mifune",
      description: "Legendary Japanese film star of Rashomon, Seven Samurai, Yojimbo, and Shōgun across roughly 170 screen roles.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Toshiro_Mifune_1954_Scan10003_160913.jpg/500px-Toshiro_Mifune_1954_Scan10003_160913.jpg",
      article: dec24DeathsArticles.dec24_death_toshiro_mifune
    },
    {
      year: "1930 - 2008",
      name: "Harold Pinter",
      description: "2005 Nobel laureate British playwright and activist famed for The Birthday Party, The Caretaker, and The Homecoming.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Harold_Pinter_1962.jpg/500px-Harold_Pinter_1962.jpg",
      article: dec24DeathsArticles.dec24_death_harold_pinter
    },
    {
      year: "1923 - 2012",
      name: "Charles Durning",
      description: "Two-time Oscar nominee, Tony winner, and decorated Silver Star D-Day veteran beloved in Tootsie and Dog Day Afternoon.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Charles_Durning_1975.JPG/500px-Charles_Durning_1975.JPG",
      article: dec24DeathsArticles.dec24_death_charles_durning
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1811 - 1863",
      name: "William Makepeace Thackeray",
      description: "Victorian English novelist, illustrator, and Punch satirist celebrated worldwide for Vanity Fair and Barry Lyndon.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/William_Makepeace_Thackeray_by_Jesse_Harrison_Whitehurst-crop.jpg/500px-William_Makepeace_Thackeray_by_Jesse_Harrison_Whitehurst-crop.jpg",
      article: dec24DeathsArticles.dec24_death_william_makepeace_thackeray
    },
    {
      year: "1840 - 1912",
      name: "Lottie Moon",
      description: "Southern Baptist missionary and educator who served nearly forty years in China and inspired the Lottie Moon Christmas Offering.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Lottie_Moon-1.jpg/500px-Lottie_Moon-1.jpg",
      article: dec24DeathsArticles.dec24_death_lottie_moon
    },
    {
      year: "1897 - 1982",
      name: "Louis Aragon",
      description: "French poet, novelist, and Resistance writer who co-founded Surrealism and authored Paris Peasant and Les Yeux d'Elsa.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Portrait_Aragon.jpg/500px-Portrait_Aragon.jpg",
      article: dec24DeathsArticles.dec24_death_louis_aragon
    },
    {
      year: "1920 - 1997",
      name: "Toshirō Mifune",
      description: "Legendary Japanese film star of Rashomon, Seven Samurai, Yojimbo, and Shōgun across roughly 170 screen roles.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Toshiro_Mifune_1954_Scan10003_160913.jpg/500px-Toshiro_Mifune_1954_Scan10003_160913.jpg",
      article: dec24DeathsArticles.dec24_death_toshiro_mifune
    },
    {
      year: "1930 - 2008",
      name: "Harold Pinter",
      description: "2005 Nobel laureate British playwright and activist famed for The Birthday Party, The Caretaker, and The Homecoming.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Harold_Pinter_1962.jpg/500px-Harold_Pinter_1962.jpg",
      article: dec24DeathsArticles.dec24_death_harold_pinter
    },
    {
      year: "1923 - 2012",
      name: "Charles Durning",
      description: "Two-time Oscar nominee, Tony winner, and decorated Silver Star D-Day veteran beloved in Tootsie and Dog Day Afternoon.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Charles_Durning_1975.JPG/500px-Charles_Durning_1975.JPG",
      article: dec24DeathsArticles.dec24_death_charles_durning
    }
  ],
  recordsBroken: [
    {
      year: "1994",
      title: "Pearl Jam's Vitalogy Jumps 172 Spots to Number One",
      text: "Pearl Jam's album Vitalogy leaps from number 173 to number one on the Billboard 200, setting the chart's largest-ever jump into the top spot."
    },
    {
      year: "2000",
      title: "Marshall Faulk Breaks NFL Single-Season Touchdown Record",
      text: "St. Louis Rams running back Marshall Faulk scores three touchdowns against New Orleans, pushing his season total to an NFL-record twenty-six touchdowns."
    },
    {
      year: "2006",
      title: "Gran Turismo HD Concept Launches Free on PlayStation Store",
      text: "Sony releases Gran Turismo HD Concept free on the PlayStation Store, marking the series' first high-definition download and first playable Ferrari."
    },
    {
      year: "2019",
      title: "TSUBAME Satellite Sets Lowest Observation Orbit Record",
      text: "Japan's TSUBAME satellite earns a Guinness World Record for maintaining the lowest sustained Earth-observation orbit ever achieved at 167.4 kilometers."
    },
    {
      year: "2024",
      title: "Parker Solar Probe Makes Closest Approach to the Sun",
      text: "NASA's Parker Solar Probe skims just 3.83 million miles above the Sun's surface at 430,000 miles per hour, smashing speed and proximity records."
    }
  ],
  weddings: [
    {
      year: "1917",
      text: "Future Israeli Prime Minister Golda Meir marries Morris Meyerson during a modest civil ceremony in Milwaukee, Wisconsin."
    },
    {
      year: "1943",
      text: "Comedy actor and writer Carl Reiner marries singer Estelle Lebost in New York City, beginning a celebrated sixty-four-year marriage."
    },
    {
      year: "1963",
      text: "Artist and designer Gloria Vanderbilt marries author Wyatt Emory Cooper in Arlington, Virginia."
    },
    {
      year: "1990",
      text: "Actors Tom Cruise and Nicole Kidman exchange wedding vows privately in Telluride, Colorado."
    },
    {
      year: "2020",
      text: "Actress Pamela Anderson marries builder Dan Hayhurst at her estate on Vancouver Island, British Columbia."
    }
  ],
  divorces: [
    {
      year: "1889",
      text: "Irish Member of Parliament William O'Shea files for divorce from Katharine O'Shea in London, triggering a major political scandal."
    },
    {
      year: "1930",
      text: "Silent film actress Victoria Forde divorces Western movie star Tom Mix in Los Angeles."
    },
    {
      year: "1947",
      text: "Author L. Ron Hubbard finalizes his divorce from Margaret Grubb in Washington after fourteen years of marriage."
    },
    {
      year: "2011",
      text: "Portuguese national team goalkeeper Rui Patrício ends his marriage to Joana Pereira in Portugal."
    },
    {
      year: "2022",
      text: "Actress Kathleen Quinlan legally dissolves her marriage to actor Bruce Abbott in California."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "William Makepeace Thackeray",
        year: "1811 - 1863",
        description: "Victorian novelist and satirist famed for Vanity Fair and Barry Lyndon.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/William_Makepeace_Thackeray_by_Jesse_Harrison_Whitehurst-crop.jpg/500px-William_Makepeace_Thackeray_by_Jesse_Harrison_Whitehurst-crop.jpg",
        article: dec24DeathsArticles.dec24_death_william_makepeace_thackeray
      },
      {
        name: "Louis Aragon",
        year: "1897 - 1982",
        description: "French Surrealist poet, novelist, and Resistance lyricist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Portrait_Aragon.jpg/500px-Portrait_Aragon.jpg",
        article: dec24DeathsArticles.dec24_death_louis_aragon
      },
      {
        name: "Harold Pinter",
        year: "1930 - 2008",
        description: "Nobel laureate playwright behind The Birthday Party and The Caretaker.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Harold_Pinter_1962.jpg/500px-Harold_Pinter_1962.jpg",
        article: dec24DeathsArticles.dec24_death_harold_pinter
      }
    ],
    scientists: [
      {
        name: "James Prescott Joule",
        year: "1818 - 1889",
        description: "English physicist who established the mechanical equivalent of heat.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Joule_James_sitting.jpg/500px-Joule_James_sitting.jpg",
        article: dec24BirthdaysArticles.dec24_bday_james_prescott_joule
      },
      {
        name: "Benjamin Rush",
        year: "1746 - 1813",
        description: "Founding Father physician and pioneer of modern psychiatry.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Benjamin_Rush_Painting_by_Peale_1783%2C_cropped.webp/500px-Benjamin_Rush_Painting_by_Peale_1783%2C_cropped.webp",
        article: dec24BirthdaysArticles.dec24_bday_benjamin_rush
      }
    ],
    revolutionaries: [],
    kings: [],
    inventors: [
      {
        name: "Howard Hughes",
        year: "1905 - 1976",
        description: "Aviation record-setter, engineer, and film producer behind TWA and the Spruce Goose.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Howard_Hughes_1938.jpg/500px-Howard_Hughes_1938.jpg",
        article: dec24BirthdaysArticles.dec24_bday_howard_hughes
      }
    ],
    notable: [
      {
        name: "Emanuel Lasker",
        year: "1868 - 1941",
        description: "Mathematician and twenty-seven-year World Chess Champion.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Bundesarchiv_Bild_102-00457%2C_Emanuel_Lasker.jpg/500px-Bundesarchiv_Bild_102-00457%2C_Emanuel_Lasker.jpg",
        article: dec24BirthdaysArticles.dec24_bday_emanuel_lasker
      },
      {
        name: "Ava Gardner",
        year: "1922 - 1990",
        description: "Golden Age Hollywood star of Mogambo and The Barefoot Contessa.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ava-Gardner-in-Stockholm-1954-391767746470.jpg/500px-Ava-Gardner-in-Stockholm-1954-391767746470.jpg",
        article: dec24BirthdaysArticles.dec24_bday_ava_gardner
      },
      {
        name: "Kate Spade",
        year: "1962 - 2018",
        description: "American designer who reshaped accessible luxury handbags.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/8/8a/Kate_Spade_by_Marilyn_K._Yee_1999.jpg",
        article: dec24BirthdaysArticles.dec24_bday_kate_spade
      },
      {
        name: "Lottie Moon",
        year: "1840 - 1912",
        description: "American educator and missionary who served nearly four decades in China.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Lottie_Moon-1.jpg/500px-Lottie_Moon-1.jpg",
        article: dec24DeathsArticles.dec24_death_lottie_moon
      },
      {
        name: "Toshirō Mifune",
        year: "1920 - 1997",
        description: "Iconic Japanese actor in Rashomon, Seven Samurai, and Shōgun.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Toshiro_Mifune_1954_Scan10003_160913.jpg/500px-Toshiro_Mifune_1954_Scan10003_160913.jpg",
        article: dec24DeathsArticles.dec24_death_toshiro_mifune
      },
      {
        name: "Charles Durning",
        year: "1923 - 2012",
        description: "Decorated D-Day veteran and beloved American character actor.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Charles_Durning_1975.JPG/500px-Charles_Durning_1975.JPG",
        article: dec24DeathsArticles.dec24_death_charles_durning
      }
    ]
  },
  quote: {
    text: "Everything should be made as simple as possible, but not simpler.",
    author: "Albert Einstein"
  },
  quotes: [
    {
      text: "Everything should be made as simple as possible, but not simpler.",
      author: "Albert Einstein"
    },
    {
      text: "Understanding is a two-way street.",
      author: "Eleanor Roosevelt"
    },
    {
      text: "Those who deny freedom to others deserve it not for themselves.",
      author: "Abraham Lincoln"
    },
    {
      text: "There is nothing so pitiful as a young cynic because he has gone from knowing nothing to believing nothing.",
      author: "Maya Angelou"
    }
  ],
  trending: [
    "Verdi's Aida in Cairo",
    "WWI Christmas Truce",
    "Apollo 8 Lunar Orbit",
    "Silent Night Premiere",
    "Parker Solar Probe"
  ],
  didYouKnow: {
    year: "1851",
    text: "During a freezing night inside the United States Capitol, a faulty chimney flue sparked a fierce fire inside the Library of Congress. Flames destroyed roughly thirty-five thousand volumes and wiped out nearly two-thirds of the national collection once sold by Thomas Jefferson."
  },
  funFact: {
    year: "1955",
    text: "A Colorado Springs department store placed a cheerful holiday newspaper ad inviting children to telephone Santa Claus directly. A tiny printing error substituted the unlisted hotline for military air defense command instead, so Colonel Harry Shoup instructed officers to track Santa's pretend radar flight."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1746 - 1813",
        name: "Benjamin Rush",
        description: "Founding Father and physician",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Benjamin_Rush_Painting_by_Peale_1783%2C_cropped.webp/500px-Benjamin_Rush_Painting_by_Peale_1783%2C_cropped.webp",
        article: dec24BirthdaysArticles.dec24_bday_benjamin_rush
      },
      {
        year: "1818 - 1889",
        name: "James Prescott Joule",
        description: "Thermodynamics pioneer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Joule_James_sitting.jpg/500px-Joule_James_sitting.jpg",
        article: dec24BirthdaysArticles.dec24_bday_james_prescott_joule
      },
      {
        year: "1868 - 1941",
        name: "Emanuel Lasker",
        description: "World Chess Champion",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Bundesarchiv_Bild_102-00457%2C_Emanuel_Lasker.jpg/500px-Bundesarchiv_Bild_102-00457%2C_Emanuel_Lasker.jpg",
        article: dec24BirthdaysArticles.dec24_bday_emanuel_lasker
      },
      {
        year: "1905 - 1976",
        name: "Howard Hughes",
        description: "Aviator and film magnate",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Howard_Hughes_1938.jpg/500px-Howard_Hughes_1938.jpg",
        article: dec24BirthdaysArticles.dec24_bday_howard_hughes
      },
      {
        year: "1922 - 1990",
        name: "Ava Gardner",
        description: "Classic Hollywood star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ava-Gardner-in-Stockholm-1954-391767746470.jpg/500px-Ava-Gardner-in-Stockholm-1954-391767746470.jpg",
        article: dec24BirthdaysArticles.dec24_bday_ava_gardner
      },
      {
        year: "1962 - 2018",
        name: "Kate Spade",
        description: "Handbag fashion designer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/8/8a/Kate_Spade_by_Marilyn_K._Yee_1999.jpg",
        article: dec24BirthdaysArticles.dec24_bday_kate_spade
      }
    ],
    historicalFact: {
      text: "Strapped inside her seat after lightning tore apart her flight over Peru, teenager Juliane Koepcke plunged two miles into the Amazon jungle, hiked downstream for eleven days, and survived completely alone.",
      year: "1971"
    },
    todaysStars: [
      {
        year: "1940",
        name: "Anthony Fauci",
        description: "Immunologist and NIAID director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Anthony_Fauci_in_2023_%283x4_cropped%29.jpg/500px-Anthony_Fauci_in_2023_%283x4_cropped%29.jpg",
        article: dec24CelebritiesArticles.dec24_celeb_anthony_fauci
      },
      {
        year: "1957",
        name: "Hamid Karzai",
        description: "Former Afghan president",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Hamid_Karzai_listens_to_Barack_Obama_in_Kabul_2012_%28cropped%29_%282%29.jpg/500px-Hamid_Karzai_listens_to_Barack_Obama_in_Kabul_2012_%28cropped%29_%282%29.jpg",
        article: dec24CelebritiesArticles.dec24_celeb_hamid_karzai
      },
      {
        year: "1961",
        name: "Mary Barra",
        description: "General Motors CEO",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Mary_Barra%2C_official_portrait%2C_Homeland_Security_Council.jpg/500px-Mary_Barra%2C_official_portrait%2C_Homeland_Security_Council.jpg",
        article: dec24CelebritiesArticles.dec24_celeb_mary_barra
      },
      {
        year: "1971",
        name: "Ricky Martin",
        description: "Puerto Rican pop star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ricky_Martin-4262.jpg/500px-Ricky_Martin-4262.jpg",
        article: dec24CelebritiesArticles.dec24_celeb_ricky_martin
      },
      {
        year: "1973",
        name: "Stephenie Meyer",
        description: "Twilight saga author",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Stephenie_Meyer_by_Gage_Skidmore.jpg/500px-Stephenie_Meyer_by_Gage_Skidmore.jpg",
        article: dec24CelebritiesArticles.dec24_celeb_stephenie_meyer
      },
      {
        year: "1991",
        name: "Louis Tomlinson",
        description: "One Direction and solo singer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Louis_Tomlinson_2019_MTV.png/500px-Louis_Tomlinson_2019_MTV.png",
        article: dec24CelebritiesArticles.dec24_celeb_louis_tomlinson
      }
    ],
    inventionArchive: [
      {
        year: "1877",
        text: "Thomas Edison files his United States patent application for the tin-foil cylinder phonograph invented at his Menlo Park workshop."
      },
      {
        year: "1906",
        text: "Reginald Fessenden transmits the first experimental voice and music radio broadcast from Brant Rock, Massachusetts, to amazed ship operators."
      },
      {
        year: "1948",
        text: "Maria Telkes activates a solar-heated residence in Dover, Massachusetts, storing daytime warmth inside Glauber's salt thermal tanks."
      },
      {
        year: "1979",
        text: "Europe's Ariane 1 rocket completes its maiden launch from Kourou, French Guiana, entering commercial heavy-lift space competition."
      },
      {
        year: "2002",
        text: "Prime Minister Atal Bihari Vajpayee opens the Delhi Metro's first passenger corridor linking Shahdara to Tis Hazari stations."
      },
      {
        year: "2015",
        text: "Russia's Proton-M rocket launches the Express-AMU1 communications satellite from Baikonur Cosmodrome toward geostationary orbit."
      }
    ],
    historicalRecords: [
      {
        year: "1994",
        text: "Pearl Jam's Vitalogy leaps 172 spots from number 173 to number one on the Billboard 200 chart."
      },
      {
        year: "2000",
        text: "Marshall Faulk scores three touchdowns against New Orleans for an NFL-record twenty-six season touchdowns."
      },
      {
        year: "2006",
        text: "Sony releases Gran Turismo HD Concept free on the PlayStation Store, debuting HD downloads and Ferrari."
      },
      {
        year: "2019",
        text: "Japan's TSUBAME satellite earns a Guinness record maintaining a 167.4 km sustained Earth-observation orbit."
      },
      {
        year: "2024",
        text: "NASA's Parker Solar Probe skims 3.83 million miles above the Sun at 430,000 mph."
      }
    ]
  }
};
