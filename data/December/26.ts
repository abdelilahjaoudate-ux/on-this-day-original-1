import { DayData } from "../../types";
import { dec26EventsArticles } from "./dec26/eventsArticles";
import { dec26FirstTimeArticles } from "./dec26/firstTimeArticles";
import { dec26WarArticles } from "./dec26/warArticles";
import { dec26FilmArticles } from "./dec26/filmArticles";
import { dec26CrimesArticles } from "./dec26/crimesArticles";
import { dec26MusicArticles } from "./dec26/musicArticles";
import { dec26SportArticles } from "./dec26/sportArticles";
import { dec26BirthdaysArticles } from "./dec26/birthdaysArticles";
import { dec26CelebritiesArticles } from "./dec26/celebritiesArticles";
import { dec26DeathsArticles } from "./dec26/deathsArticles";

export const December26Data: DayData = {
  date: "December 26",
  headline: "Washington Captures Trenton, Soviet Union Dissolves, and Indian Ocean Tsunami",
  events: [
    {
      id: "dec26_1",
      year: "1776",
      title: "George Washington Captures Trenton After Crossing the Ice Choked Delaware River",
      imageLabel: "Washington Inspecting Trenton Colors",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/14/Percy_Moran%2C_Washington_inspecting_the_captured_colors_after_the_battle_of_Trenton_cph.3g11107.jpg",
      featuredImage: {
        title: "Washington Inspecting Trenton Colors",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/14/Percy_Moran%2C_Washington_inspecting_the_captured_colors_after_the_battle_of_Trenton_cph.3g11107.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Battle_of_Trenton",
        credit: "Wikimedia Commons"
      },
      text: "George Washington leads the Continental Army into Trenton, New Jersey, defeating the Hessian garrison in a decisive morning battle that revives the American Revolution.\n[FEATURED_IMAGE]\nTitle: Washington Inspecting Trenton Colors\nImage URL: https://upload.wikimedia.org/wikipedia/commons/1/14/Percy_Moran%2C_Washington_inspecting_the_captured_colors_after_the_battle_of_Trenton_cph.3g11107.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Battle_of_Trenton\nCaption: Percy Moran's painting of General George Washington inspecting captured Hessian regimental colors following the Battle of Trenton on December 26, 1776.\n[/FEATURED_IMAGE]",
      article: dec26EventsArticles.dec26_1_battle_of_trenton_1776
    },
    {
      id: "dec26_2",
      year: "1790",
      title: "King Louis XVI Signs the Civil Constitution of the Clergy in France",
      text: "King Louis XVI grants public royal assent to France's Civil Constitution of the Clergy in Paris, turning Catholic priests and bishops into elected salaried state officials.",
      article: dec26EventsArticles.dec26_2_civil_constitution_clergy_1790
    },
    {
      id: "dec26_3",
      year: "1825",
      title: "Russian Army Officers Lead the Decembrist Revolt in Saint Petersburg",
      text: "Roughly 3,000 rebellious Russian Imperial Guards assemble on Senate Square in Saint Petersburg to challenge Tsar Nicholas I and demand constitutional reform.",
      article: dec26EventsArticles.dec26_3_decembrist_revolt_1825
    },
    {
      id: "dec26_4",
      year: "1991",
      title: "Supreme Soviet Formally Dissolves the Soviet Union in Moscow",
      text: "The upper chamber of the USSR Supreme Soviet adopts Declaration 142-N inside the Kremlin, formally ending the Soviet Union as a sovereign state.",
      article: dec26EventsArticles.dec26_4_soviet_union_dissolved_1991
    },
    {
      id: "dec26_5",
      year: "2004",
      title: "Massive Indian Ocean Earthquake Triggers Deadly Tsunamis Across Fourteen Countries",
      text: "A magnitude 9.1 undersea megathrust earthquake northwest of Sumatra unleashes devastating Indian Ocean tsunamis that kill over 227,000 people across fourteen nations.",
      article: dec26EventsArticles.dec26_5_indian_ocean_tsunami_2004
    },
    {
      id: "dec26_6",
      year: "2025",
      title: "Israel Officially Recognizes the Republic of Somaliland as an Independent State",
      text: "Israel signs a mutual diplomatic declaration recognizing the Republic of Somaliland as an independent sovereign state, becoming the first UN member nation to extend formal ties.",
      article: dec26EventsArticles.dec26_6_israel_recognizes_somaliland_2025
    }
  ],
  firstTimeEver: [
    {
      id: "dec26_fte_1",
      year: "1606",
      title: "King James I Witnesses First Documented Performance of Shakespeare King Lear",
      text: "The King's Men perform William Shakespeare's tragedy King Lear before King James I at Whitehall Palace in London in its earliest recorded staging.",
      article: dec26FirstTimeArticles.dec26_fte_1_king_lear_whitehall_1606
    },
    {
      id: "dec26_fte_2",
      year: "1800",
      title: "Governor King Forms Australia First Full Time Military Regiment in Sydney",
      text: "New South Wales Governor Philip Gidley King establishes the Governor's Body Guard of Light Horse in Sydney as the first full-time military unit raised inside Australia.",
      article: dec26FirstTimeArticles.dec26_fte_2_nsw_light_horse_1800
    },
    {
      id: "dec26_fte_3",
      year: "1966",
      title: "Maulana Karenga Launches the First Kwanzaa Celebration in Los Angeles",
      text: "Scholar and activist Maulana Karenga convenes the inaugural seven-day Kwanzaa celebration in Los Angeles, inaugurating an annual holiday honoring African heritage.",
      article: dec26FirstTimeArticles.dec26_fte_3_first_kwanzaa_los_angeles_1966
    },
    {
      id: "dec26_fte_4",
      year: "1978",
      title: "Thierry Sabine Launches the Inaugural Paris Dakar Rally Across the Sahara",
      text: "French organizer Thierry Sabine waves 182 motorcycles, cars, and trucks away from Place du Trocadéro in Paris for the very first Paris-Dakar Rally to Senegal.",
      article: dec26FirstTimeArticles.dec26_fte_4_paris_dakar_rally_1978
    },
    {
      id: "dec26_fte_5",
      year: "2017",
      title: "Angola Enters Space Age With Launch of AngoSat One From Baikonur",
      text: "A Zenit rocket lifts off from Baikonur Cosmodrome carrying AngoSat-1, sending Angola's first national communications satellite toward geostationary orbit.",
      article: dec26FirstTimeArticles.dec26_fte_5_angosat_1_launch_2017
    },
    {
      id: "dec26_fte_6",
      year: "2024",
      title: "NASA Receives First Confirmation Signal After Parker Solar Probe Passes the Sun",
      text: "NASA flight controllers receive a green telemetry beacon from Parker Solar Probe confirming the spacecraft survived humanity's closest flyby through the solar corona.",
      article: dec26FirstTimeArticles.dec26_fte_6_parker_solar_probe_signal_2024
    }
  ],
  war: [
    {
      id: "dec26_war_1",
      year: "1793",
      title: "General Lazare Hoche Drives Coalition Armies Out at Wissembourg",
      text: "French Republican troops led by General Lazare Hoche defeat Austrian and Prussian forces at the Second Battle of Wissembourg, clearing northern Alsace and relieving Landau.",
      article: dec26WarArticles.dec26_war_1_second_battle_wissembourg_1793
    },
    {
      id: "dec26_war_2",
      year: "1862",
      title: "William Tecumseh Sherman Opens Union Assault at Chickasaw Bayou",
      text: "Union Major General William Tecumseh Sherman lands 32,000 federal troops along flooded Yazoo River swamps north of Vicksburg, opening the Battle of Chickasaw Bayou.",
      article: dec26WarArticles.dec26_war_2_chickasaw_bayou_1862
    },
    {
      id: "dec26_war_3",
      year: "1943",
      title: "Royal Navy Warships Sink German Battleship Scharnhorst Off Norway",
      text: "British battleships, cruisers, and destroyers under Admiral Bruce Fraser sink the German battleship Scharnhorst in icy Arctic darkness during the Battle of the North Cape.",
      article: dec26WarArticles.dec26_war_3_battle_north_cape_scharnhorst_1943
    },
    {
      id: "dec26_war_4",
      year: "1944",
      title: "George Patton Third Army Breaks the German Siege of Bastogne",
      text: "Spearhead Sherman tanks of General George S. Patton's Third Army break German encirclement lines near Assenois to reach surrounded U.S. 101st Airborne defenders in Bastogne.",
      article: dec26WarArticles.dec26_war_4_patton_relieves_bastogne_1944
    },
    {
      id: "dec26_war_5",
      year: "2006",
      title: "Ethiopian and Somali Forces Seize Vacated Frontlines Near Baidoa",
      text: "Ethiopian mechanized units and Somali transitional government troops capture abandoned Islamic Courts Union defensive positions around Burhakaba as rival militias fall back toward Mogadishu.",
      article: dec26WarArticles.dec26_war_5_ethiopia_somalia_baidoa_2006
    },
    {
      id: "dec26_war_6",
      year: "2023",
      title: "Ukrainian Cruise Missiles Destroy Russian Landing Ship Novocherkassk at Feodosia",
      text: "Ukrainian Air Force cruise missiles strike Feodosia harbor in Russian-occupied Crimea before dawn, detonating cargo aboard and destroying the landing ship Novocherkassk.",
      article: dec26WarArticles.dec26_war_6_novocherkassk_feodosia_2023
    }
  ],
  film: [
    {
      id: "dec26_film_1",
      year: "1935",
      title: "Michael Curtiz Premieres Captain Blood Making Errol Flynn a Hollywood Star",
      text: "Warner Bros. opens Michael Curtiz's maritime adventure Captain Blood at New York's Strand Theatre, catapulting newcomer Errol Flynn and Olivia de Havilland to stardom.",
      article: dec26FilmArticles.dec26_film_1_captain_blood_release_1935
    },
    {
      id: "dec26_film_2",
      year: "1956",
      title: "Director Ishirō Honda Releases Toho Color Monster Film Rodan in Japan",
      text: "Toho Studios debuts Ishirō Honda's Rodan in Japanese theaters, bringing aerial pterosaur destruction and Mount Aso eruptions to Eastmancolor kaiju cinema.",
      article: dec26FilmArticles.dec26_film_2_rodan_kaiju_release_1956
    },
    {
      id: "dec26_film_3",
      year: "1973",
      title: "William Friedkin Opens The Exorcist Sparking Record Box Office Lines",
      text: "William Friedkin's The Exorcist premieres across twenty-four American cinemas, drawing long winter queues and becoming the first horror film nominated for a Best Picture Oscar.",
      article: dec26FilmArticles.dec26_film_3_the_exorcist_opens_1973
    },
    {
      id: "dec26_film_4",
      year: "2008",
      title: "Leonardo DiCaprio and Kate Winslet Reunite in Revolutionary Road Cinemas",
      text: "Sam Mendes directs Leonardo DiCaprio and Kate Winslet in Paramount Vantage's Revolutionary Road, bringing Richard Yates's grim 1961 suburban novel to U.S. theaters.",
      article: dec26FilmArticles.dec26_film_4_revolutionary_road_release_2008
    },
    {
      id: "dec26_film_5",
      year: "2019",
      title: "Netflix Drops Season Two of Psychological Thriller You Worldwide",
      text: "Netflix releases all ten episodes of You Season 2 worldwide, relocating Penn Badgley's character Joe Goldberg into Los Angeles opposite Victoria Pedretti's Love Quinn.",
      article: dec26FilmArticles.dec26_film_5_netflix_you_season_2_2019
    }
  ],
  crimes: [
    {
      id: "dec26_crime_1",
      year: "1476",
      title: "Milanese Nobles Assassinate Duke Galeazzo Maria Sforza Inside Church",
      text: "Three young Milanese conspirators stab Duke Galeazzo Maria Sforza to death with concealed daggers inside the Basilica of Santo Stefano Maggiore during St. Stephen's Day Mass.",
      article: dec26CrimesArticles.dec26_crime_1_sforza_assassination_1476
    },
    {
      id: "dec26_crime_2",
      year: "1948",
      title: "Hungarian Security Officers Arrest Cardinal József Mindszenty on Treason Charges",
      text: "Hungary's communist State Protection Authority arrests Catholic Primate Cardinal József Mindszenty at Esztergom, staging a controversial 1949 treason trial in Budapest.",
      article: dec26CrimesArticles.dec26_crime_2_cardinal_mindszenty_arrested_1948
    },
    {
      id: "dec26_crime_3",
      year: "1994",
      title: "French GIGN Commandos Storm Hijacked Air France Jet in Marseille",
      text: "Thirty French GIGN counterterrorism commandos storm hijacked Air France Flight 8969 on the tarmac at Marseille Provence Airport, rescuing surviving hostages and killing four hijackers.",
      article: dec26CrimesArticles.dec26_crime_3_air_france_8969_marseille_1994
    },
    {
      id: "dec26_crime_4",
      year: "2007",
      title: "Washington Deputies Arrest Two Suspects After Uncovering Carnation Family Killings",
      text: "King County Sheriff's detectives arrest Michele Anderson and Joseph McEnroe near Carnation, Washington, hours after finding six slain members of Anderson's family.",
      article: dec26CrimesArticles.dec26_crime_4_carnation_murders_arrest_2007
    },
    {
      id: "dec26_crime_5",
      year: "2014",
      title: "Police in Wisconsin Arrest Saved by the Bell Actor Dustin Diamond",
      text: "Port Washington police arrest Saved by the Bell actor Dustin Diamond following a late-night tavern altercation involving a concealed switchblade in Wisconsin.",
      article: dec26CrimesArticles.dec26_crime_5_dustin_diamond_arrested_2014
    }
  ],
  music: [
    {
      id: "dec26_music_1",
      year: "1709",
      title: "George Frideric Handel Premieres Italian Opera Agrippina in Venice",
      text: "Twenty-four-year-old George Frideric Handel unveils his Italian opera seria Agrippina in Venice, winning twenty-seven consecutive Carnival performances and European fame.",
      article: dec26MusicArticles.dec26_music_1_handel_agrippina_venice_1709
    },
    {
      id: "dec26_music_2",
      year: "1963",
      title: "Capitol Records Releases I Want to Hold Your Hand in America",
      text: "Capitol Records rushes The Beatles' 'I Want to Hold Your Hand' to United States record stores nearly three weeks early, igniting nationwide Beatlemania.",
      article: dec26MusicArticles.dec26_music_2_beatles_i_want_to_hold_your_hand_us_1963
    },
    {
      id: "dec26_music_3",
      year: "1968",
      title: "Led Zeppelin Performs First North American Concert in Denver",
      text: "English rock group Led Zeppelin steps onto stage at Denver Auditorium Arena for their very first North American concert, opening for Vanilla Fudge and Spirit.",
      article: dec26MusicArticles.dec26_music_3_led_zeppelin_denver_debut_1968
    },
    {
      id: "dec26_music_4",
      year: "2016",
      title: "Nigerian Rapper Olamide Releases Sixth Album The Glory in Lagos",
      text: "Nigerian hip-hop star Olamide releases his sixth solo album The Glory alongside his annual Boxing Day Olamide Live in Concert arena showcase in Lagos.",
      article: dec26MusicArticles.dec26_music_4_olamide_the_glory_lagos_2016
    },
    {
      id: "dec26_music_5",
      year: "2020",
      title: "Taylor Swift Claims Historic Simultaneous Billboard Chart Double With Evermore",
      text: "On Billboard charts dated December 26, Taylor Swift's single 'Willow' and parent album evermore debut simultaneously at Number 1, making her the first artist to do so twice.",
      article: dec26MusicArticles.dec26_music_5_taylor_swift_willow_evermore_2020
    }
  ],
  sport: [
    {
      id: "dec26_sport_1",
      year: "1860",
      title: "Sheffield FC Defeats Hallam FC Two Nil in First Inter Club Match",
      text: "Sheffield F.C. defeats neighborhood rival Hallam F.C. 2-0 at Sandygate in Sheffield, completing the world's oldest documented inter-club association football match.",
      article: dec26SportArticles.dec26_sport_1_sheffield_hallam_rules_derby_1860
    },
    {
      id: "dec26_sport_2",
      year: "1908",
      title: "Jack Johnson Knocks Out Tommy Burns to Claim Heavyweight Boxing Crown",
      text: "Jack Johnson stops Canadian champion Tommy Burns in round fourteen in Sydney, Australia, becoming the first Black boxer to win the world heavyweight title.",
      article: dec26SportArticles.dec26_sport_2_jack_johnson_beats_burns_1908
    },
    {
      id: "dec26_sport_3",
      year: "1960",
      title: "Chuck Bednarik Stops Green Bay Late as Philadelphia Wins NFL Championship",
      text: "Two-way star Chuck Bednarik tackles Jim Taylor at the nine-yard line as time expires, sealing Philadelphia's 17-13 NFL Championship triumph over Vince Lombardi's Packers.",
      article: dec26SportArticles.dec26_sport_3_eagles_packers_nfl_title_1960
    },
    {
      id: "dec26_sport_4",
      year: "2001",
      title: "Patrick Roy Blanks Dallas Becoming First NHL Goaltender With Five Hundred Wins",
      text: "Colorado Avalanche netminder Patrick Roy makes twenty-six saves in a 2-0 shutout of the Dallas Stars, becoming the first NHL goalie to reach 500 career wins.",
      article: dec26SportArticles.dec26_sport_4_patrick_roy_500th_win_2001
    },
    {
      id: "dec26_sport_5",
      year: "2022",
      title: "Arsenal Rallies Past West Ham United on Premier League Boxing Day Return",
      text: "Premier League leaders Arsenal score three second-half goals to defeat West Ham United 3-1 in London as top-flight English club football resumes after the Qatar World Cup.",
      article: dec26SportArticles.dec26_sport_5_arsenal_west_ham_boxing_day_2022
    }
  ],
  birthdays: [
    {
      year: "1791 - 1871",
      name: "Charles Babbage",
      description: "English mathematician and inventor who conceived the Difference Engine and the programmable Analytical Engine.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Charles_Babbage_-_1860.jpg/500px-Charles_Babbage_-_1860.jpg",
      article: dec26BirthdaysArticles.dec26_bday_charles_babbage
    },
    {
      year: "1837 - 1917",
      name: "George Dewey",
      description: "United States naval officer named Admiral of the Navy after leading victory at Manila Bay in 1898.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Adm._George_Dewey_%28flipped%29.jpg/500px-Adm._George_Dewey_%28flipped%29.jpg",
      article: dec26BirthdaysArticles.dec26_bday_george_dewey
    },
    {
      year: "1891 - 1980",
      name: "Henry Miller",
      description: "Candid American novelist whose Paris memoirs Tropic of Cancer and Tropic of Capricorn reshaped free-speech law.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Henry_Miller_1940.jpg/500px-Henry_Miller_1940.jpg",
      article: dec26BirthdaysArticles.dec26_bday_henry_miller
    },
    {
      year: "1893 - 1976",
      name: "Mao Zedong",
      description: "Chinese Communist revolutionary leader who founded the People's Republic of China in October 1949.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Mao_Zedong_1950_Portrait_%283x4_cropped%29%282%29.jpg/500px-Mao_Zedong_1950_Portrait_%283x4_cropped%29%282%29.jpg",
      article: dec26BirthdaysArticles.dec26_bday_mao_zedong
    },
    {
      year: "1914 - 2008",
      name: "Richard Widmark",
      description: "Oscar-nominated American film noir actor famed for Kiss of Death, Panic in the Streets, and Judgment at Nuremberg.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/6/68/Richard_Widmark_-_1973.jpg/500px-Richard_Widmark_-_1973.jpg",
      article: dec26BirthdaysArticles.dec26_bday_richard_widmark
    },
    {
      year: "1921 - 2000",
      name: "Steve Allen",
      description: "Comedian, pianist, author, and original creator and host of NBC's The Tonight Show.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Steve_Allen_-_press_photo.JPG/500px-Steve_Allen_-_press_photo.JPG",
      article: dec26BirthdaysArticles.dec26_bday_steve_allen
    }
  ],
  celebrities: [
    {
      year: "1960",
      name: "Temuera Morrison",
      description: "New Zealand actor celebrated for Once Were Warriors and portraying Jango Fett, Boba Fett, and Chief Tui.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Temuera_Morrison_at_Los_Angeles_Comic_Con_2026-5.jpg/500px-Temuera_Morrison_at_Los_Angeles_Comic_Con_2026-5.jpg",
      article: dec26CelebritiesArticles.dec26_celeb_temuera_morrison
    },
    {
      year: "1963",
      name: "Lars Ulrich",
      description: "Danish drummer, songwriter, and co-founder of Hall of Fame heavy metal band Metallica.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Lars_Ulrich_2025_Marvel_Stadium_%285%29.jpg/500px-Lars_Ulrich_2025_Marvel_Stadium_%285%29.jpg",
      article: dec26CelebritiesArticles.dec26_celeb_lars_ulrich
    },
    {
      year: "1971",
      name: "Jared Leto",
      description: "Academy Award-winning American actor and frontman of rock band Thirty Seconds to Mars.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Jared_Leto_by_Gage_Skidmore_2.jpg/500px-Jared_Leto_by_Gage_Skidmore_2.jpg",
      article: dec26CelebritiesArticles.dec26_celeb_jared_leto
    },
    {
      year: "1979",
      name: "Chris Daughtry",
      description: "Multi-platinum American rock vocalist and founder of Daughtry who rose to stardom on American Idol.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Daughtry_-_2022156133709_2022-06-05_Rock_am_Ring_-_Sven_-_1D_X_MK_II_-_0004_-_AK8I3642_%28cropped%29.jpg/500px-Daughtry_-_2022156133709_2022-06-05_Rock_am_Ring_-_Sven_-_1D_X_MK_II_-_0004_-_AK8I3642_%28cropped%29.jpg",
      article: dec26CelebritiesArticles.dec26_celeb_chris_daughtry
    },
    {
      year: "1986",
      name: "Kit Harington",
      description: "English stage and screen actor best known globally for portraying Jon Snow on HBO's Game of Thrones.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/3/32/Kit_harrington_by_sachyn_mital_%28cropped_2%29.jpg",
      article: dec26CelebritiesArticles.dec26_celeb_kit_harington
    },
    {
      year: "1992",
      name: "Jade Thirlwall",
      description: "British pop singer-songwriter who won The X Factor with Little Mix before launching her Brit Award-winning solo career.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Jade_2020.jpg/500px-Jade_2020.jpg",
      article: dec26CelebritiesArticles.dec26_celeb_jade_thirlwall
    }
  ],
  deaths: [
    {
      year: "1822 - 1890",
      name: "Heinrich Schliemann",
      description: "German businessman and Bronze Age archaeologist famous for excavating ancient Hisarlik (Troy) and Mycenae.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Heinrich_Schliemann_%28HeidICON_28763%29_%28cropped%29_%28cropped%29.jpg/500px-Heinrich_Schliemann_%28HeidICON_28763%29_%28cropped%29_%28cropped%29.jpg",
      article: dec26DeathsArticles.dec26_death_heinrich_schliemann
    },
    {
      year: "1884 - 1972",
      name: "Harry S. Truman",
      description: "Thirty-third President of the United States who ended World War II and launched the Marshall Plan and NATO.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/TRUMAN_58-766-06_%28cropped%29.jpg/500px-TRUMAN_58-766-06_%28cropped%29.jpg",
      article: dec26DeathsArticles.dec26_death_harry_s_truman
    },
    {
      year: "1896 - 1977",
      name: "Howard Hawks",
      description: "Golden Age Hollywood director celebrated for Scarface, Bringing Up Baby, His Girl Friday, The Big Sleep, and Rio Bravo.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Howard_Hawks_head_shot.jpg/500px-Howard_Hawks_head_shot.jpg",
      article: dec26DeathsArticles.dec26_death_howard_hawks
    },
    {
      year: "1913 - 2006",
      name: "Gerald Ford",
      description: "Thirty-eighth President of the United States who assumed office after Richard Nixon's resignation in 1974.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Gerald_Ford_presidential_portrait_%28cropped%29.jpg/500px-Gerald_Ford_presidential_portrait_%28cropped%29.jpg",
      article: dec26DeathsArticles.dec26_death_gerald_ford
    },
    {
      year: "1931 - 2021",
      name: "Desmond Tutu",
      description: "South African Anglican Archbishop and 1984 Nobel Peace Prize laureate who chaired the Truth and Reconciliation Commission.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Archbishop-Tutu-medium.jpg/500px-Archbishop-Tutu-medium.jpg",
      article: dec26DeathsArticles.dec26_death_desmond_tutu
    },
    {
      year: "1942 - 1999",
      name: "Curtis Mayfield",
      description: "Pioneering Chicago soul singer, songwriter, and producer famed for The Impressions and the 1972 Super Fly soundtrack.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Curtis_Mayfield.png",
      article: dec26DeathsArticles.dec26_death_curtis_mayfield
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1822 - 1890",
      name: "Heinrich Schliemann",
      description: "German businessman and Bronze Age archaeologist famous for excavating ancient Hisarlik (Troy) and Mycenae.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Heinrich_Schliemann_%28HeidICON_28763%29_%28cropped%29_%28cropped%29.jpg/500px-Heinrich_Schliemann_%28HeidICON_28763%29_%28cropped%29_%28cropped%29.jpg",
      article: dec26DeathsArticles.dec26_death_heinrich_schliemann
    },
    {
      year: "1884 - 1972",
      name: "Harry S. Truman",
      description: "Thirty-third President of the United States who ended World War II and launched the Marshall Plan and NATO.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/TRUMAN_58-766-06_%28cropped%29.jpg/500px-TRUMAN_58-766-06_%28cropped%29.jpg",
      article: dec26DeathsArticles.dec26_death_harry_s_truman
    },
    {
      year: "1896 - 1977",
      name: "Howard Hawks",
      description: "Golden Age Hollywood director celebrated for Scarface, Bringing Up Baby, His Girl Friday, The Big Sleep, and Rio Bravo.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Howard_Hawks_head_shot.jpg/500px-Howard_Hawks_head_shot.jpg",
      article: dec26DeathsArticles.dec26_death_howard_hawks
    },
    {
      year: "1913 - 2006",
      name: "Gerald Ford",
      description: "Thirty-eighth President of the United States who assumed office after Richard Nixon's resignation in 1974.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Gerald_Ford_presidential_portrait_%28cropped%29.jpg/500px-Gerald_Ford_presidential_portrait_%28cropped%29.jpg",
      article: dec26DeathsArticles.dec26_death_gerald_ford
    },
    {
      year: "1931 - 2021",
      name: "Desmond Tutu",
      description: "South African Anglican Archbishop and 1984 Nobel Peace Prize laureate who chaired the Truth and Reconciliation Commission.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Archbishop-Tutu-medium.jpg/500px-Archbishop-Tutu-medium.jpg",
      article: dec26DeathsArticles.dec26_death_desmond_tutu
    },
    {
      year: "1942 - 1999",
      name: "Curtis Mayfield",
      description: "Pioneering Chicago soul singer, songwriter, and producer famed for The Impressions and the 1972 Super Fly soundtrack.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Curtis_Mayfield.png",
      article: dec26DeathsArticles.dec26_death_curtis_mayfield
    }
  ],
  recordsBroken: [
    {
      year: "1975",
      title: "Tupolev Tu-144 Enters Scheduled Supersonic Service",
      text: "The Soviet Tupolev Tu-144 launches scheduled mail and freight service between Moscow and Alma-Ata, becoming the world's first commercial supersonic aircraft in active operation."
    },
    {
      year: "2012",
      title: "China Opens World's Longest High-Speed Rail Line",
      text: "China inaugurates full commercial operations along the 2,298-kilometer Beijing-Guangzhou High-Speed Railway, setting a world distance record for continuous bullet-train corridors."
    },
    {
      year: "2013",
      title: "Melbourne Cricket Ground Sets Ashes Attendance Record",
      text: "A single-day crowd of 91,112 spectators packs the Melbourne Cricket Ground for Day 1 of the fourth Ashes Test against England, eclipsing the previous Test cricket attendance record."
    },
    {
      year: "2018",
      title: "Colin O'Brady Completes First Solo Unsupported Antarctic Crossing",
      text: "American endurance athlete Colin O'Brady finishes a 932-mile ski trek across Antarctica in fifty-four days, claiming the first solo, unaided, unsupported continental crossing."
    },
    {
      year: "2021",
      title: "Spider-Man: No Way Home Crosses One Billion Dollars",
      text: "Spider-Man: No Way Home surpasses $1 billion at the global box office in twelve days, becoming the first release of the COVID-19 era to reach that commercial threshold."
    }
  ],
  weddings: [
    {
      year: "1644",
      text: "William Pabodie marries Elizabeth Alden, the first-born daughter of Mayflower Pilgrims John Alden and Priscilla Mullins, in Plymouth Colony."
    },
    {
      year: "1793",
      text: "Prince Friedrich Ludwig of Prussia marries Princess Frederica of Mecklenburg-Strelitz inside the Royal Palace in Berlin."
    },
    {
      year: "1946",
      text: "Pioneering silent-screen child actor Jackie Coogan marries actress and singer Ann McCormack."
    },
    {
      year: "1966",
      text: "American country-folk songwriter John Prine marries his high school sweetheart Ann Carole."
    },
    {
      year: "2002",
      text: "NBA superstar Shaquille O'Neal marries television producer Shaunie Nelson at the Beverly Hills Hotel in Los Angeles."
    }
  ],
  divorces: [
    {
      year: "1950",
      text: "Film producer and talent manager Sidney Luft and Hollywood actress Lynn Bari finalize their divorce after seven years of marriage."
    },
    {
      year: "1965",
      text: "Seventeen-year-old Franca Viola is abducted in Alcamo, Sicily, and breaks Italian social precedent by refusing forced marriage under Sicily's 'rehabilitating marriage' law."
    },
    {
      year: "1977",
      text: "Brazilian President Ernesto Geisel sanctions Law No. 6.515, officially legalizing civil divorce across Brazil for the first time."
    },
    {
      year: "1979",
      text: "American businessman Jack Catain Jr. and Marlene Noble complete legal dissolution of their marriage."
    },
    {
      year: "1980",
      text: "Actress Margot Kidder and actor John Heard finalize their divorce following a six-day marriage in 1979."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Henry Miller",
        year: "1891 - 1980",
        description: "Novelist behind Tropic of Cancer and Tropic of Capricorn.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Henry_Miller_1940.jpg/500px-Henry_Miller_1940.jpg",
        article: dec26BirthdaysArticles.dec26_bday_henry_miller
      }
    ],
    scientists: [
      {
        name: "Charles Babbage",
        year: "1791 - 1871",
        description: "Mathematician and computing pioneer behind the Analytical Engine.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Charles_Babbage_-_1860.jpg/500px-Charles_Babbage_-_1860.jpg",
        article: dec26BirthdaysArticles.dec26_bday_charles_babbage
      },
      {
        name: "Heinrich Schliemann",
        year: "1822 - 1890",
        description: "Bronze Age archaeologist who excavated Troy and Mycenae.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Heinrich_Schliemann_%28HeidICON_28763%29_%28cropped%29_%28cropped%29.jpg/500px-Heinrich_Schliemann_%28HeidICON_28763%29_%28cropped%29_%28cropped%29.jpg",
        article: dec26DeathsArticles.dec26_death_heinrich_schliemann
      }
    ],
    revolutionaries: [
      {
        name: "Mao Zedong",
        year: "1893 - 1976",
        description: "Founder of the People's Republic of China.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Mao_Zedong_1950_Portrait_%283x4_cropped%29%282%29.jpg/500px-Mao_Zedong_1950_Portrait_%283x4_cropped%29%282%29.jpg",
        article: dec26BirthdaysArticles.dec26_bday_mao_zedong
      }
    ],
    kings: [],
    inventors: [],
    notable: [
      {
        name: "George Dewey",
        year: "1837 - 1917",
        description: "Admiral of the Navy and victor of Manila Bay.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Adm._George_Dewey_%28flipped%29.jpg/500px-Adm._George_Dewey_%28flipped%29.jpg",
        article: dec26BirthdaysArticles.dec26_bday_george_dewey
      },
      {
        name: "Richard Widmark",
        year: "1914 - 2008",
        description: "Classic film noir star and Western dramatic actor.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/6/68/Richard_Widmark_-_1973.jpg/500px-Richard_Widmark_-_1973.jpg",
        article: dec26BirthdaysArticles.dec26_bday_richard_widmark
      },
      {
        name: "Steve Allen",
        year: "1921 - 2000",
        description: "Original creator and host of NBC's The Tonight Show.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Steve_Allen_-_press_photo.JPG/500px-Steve_Allen_-_press_photo.JPG",
        article: dec26BirthdaysArticles.dec26_bday_steve_allen
      },
      {
        name: "Harry S. Truman",
        year: "1884 - 1972",
        description: "Thirty-third President of the United States.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/TRUMAN_58-766-06_%28cropped%29.jpg/500px-TRUMAN_58-766-06_%28cropped%29.jpg",
        article: dec26DeathsArticles.dec26_death_harry_s_truman
      },
      {
        name: "Howard Hawks",
        year: "1896 - 1977",
        description: "Acclaimed Golden Age Hollywood director.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Howard_Hawks_head_shot.jpg/500px-Howard_Hawks_head_shot.jpg",
        article: dec26DeathsArticles.dec26_death_howard_hawks
      },
      {
        name: "Gerald Ford",
        year: "1913 - 2006",
        description: "Thirty-eighth President of the United States.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Gerald_Ford_presidential_portrait_%28cropped%29.jpg/500px-Gerald_Ford_presidential_portrait_%28cropped%29.jpg",
        article: dec26DeathsArticles.dec26_death_gerald_ford
      },
      {
        name: "Desmond Tutu",
        year: "1931 - 2021",
        description: "Nobel Peace Prize laureate and South African Archbishop.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Archbishop-Tutu-medium.jpg/500px-Archbishop-Tutu-medium.jpg",
        article: dec26DeathsArticles.dec26_death_desmond_tutu
      },
      {
        name: "Curtis Mayfield",
        year: "1942 - 1999",
        description: "Chicago soul pioneer behind The Impressions and Super Fly.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Curtis_Mayfield.png",
        article: dec26DeathsArticles.dec26_death_curtis_mayfield
      }
    ]
  },
  quote: {
    text: "The buck stops here.",
    author: "Harry S. Truman"
  },
  quotes: [
    {
      text: "The buck stops here.",
      author: "Harry S. Truman"
    },
    {
      text: "If you are neutral in situations of injustice, you have chosen the side of the oppressor.",
      author: "Desmond Tutu"
    },
    {
      text: "Errors using inadequate data are much less than those using no data at all.",
      author: "Charles Babbage"
    },
    {
      text: "We are all in the gutter, but some of us are looking at the stars.",
      author: "Oscar Wilde"
    }
  ],
  trending: [
    "Battle of Trenton",
    "Soviet Union Dissolved",
    "Indian Ocean Tsunami",
    "Bastogne Relieved 1944",
    "Parker Solar Probe"
  ],
  didYouKnow: {
    year: "1861",
    text: "At the height of the diplomatic Trent Affair crisis, President Abraham Lincoln's cabinet released two captured Confederate envoys headed for Europe aboard the British mail packet RMS Trent, narrowly preventing Great Britain from entering the American Civil War."
  },
  funFact: {
    year: "1941",
    text: "U.S. President Franklin D. Roosevelt signed a congressional joint resolution settling the date of American Thanksgiving on the fourth Thursday of November after his 1939 move to shift the holiday earlier had divided states into celebrating two separate Thanksgivings."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1791 - 1871",
        name: "Charles Babbage",
        description: "Computing pioneer and mathematician",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Charles_Babbage_-_1860.jpg/500px-Charles_Babbage_-_1860.jpg",
        article: dec26BirthdaysArticles.dec26_bday_charles_babbage
      },
      {
        year: "1837 - 1917",
        name: "George Dewey",
        description: "Admiral of the Navy",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Adm._George_Dewey_%28flipped%29.jpg/500px-Adm._George_Dewey_%28flipped%29.jpg",
        article: dec26BirthdaysArticles.dec26_bday_george_dewey
      },
      {
        year: "1891 - 1980",
        name: "Henry Miller",
        description: "Tropic of Cancer novelist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Henry_Miller_1940.jpg/500px-Henry_Miller_1940.jpg",
        article: dec26BirthdaysArticles.dec26_bday_henry_miller
      },
      {
        year: "1893 - 1976",
        name: "Mao Zedong",
        description: "Founder of the People's Republic of China",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Mao_Zedong_1950_Portrait_%283x4_cropped%29%282%29.jpg/500px-Mao_Zedong_1950_Portrait_%283x4_cropped%29%282%29.jpg",
        article: dec26BirthdaysArticles.dec26_bday_mao_zedong
      },
      {
        year: "1914 - 2008",
        name: "Richard Widmark",
        description: "Film noir and Western star",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/6/68/Richard_Widmark_-_1973.jpg/500px-Richard_Widmark_-_1973.jpg",
        article: dec26BirthdaysArticles.dec26_bday_richard_widmark
      },
      {
        year: "1921 - 2000",
        name: "Steve Allen",
        description: "Original Tonight Show host",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Steve_Allen_-_press_photo.JPG/500px-Steve_Allen_-_press_photo.JPG",
        article: dec26BirthdaysArticles.dec26_bday_steve_allen
      }
    ],
    historicalFact: {
      text: "W. S. Gilbert and Arthur Sullivan premiered their very first comic opera collaboration, Thespis; or, The Gods Grown Old, at London's Gaiety Theatre, launching a celebrated musical theater partnership.",
      year: "1871"
    },
    todaysStars: [
      {
        year: "1960",
        name: "Temuera Morrison",
        description: "Star Wars and Moana actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Temuera_Morrison_at_Los_Angeles_Comic_Con_2026-5.jpg/500px-Temuera_Morrison_at_Los_Angeles_Comic_Con_2026-5.jpg",
        article: dec26CelebritiesArticles.dec26_celeb_temuera_morrison
      },
      {
        year: "1963",
        name: "Lars Ulrich",
        description: "Metallica drummer and co-founder",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Lars_Ulrich_2025_Marvel_Stadium_%285%29.jpg/500px-Lars_Ulrich_2025_Marvel_Stadium_%285%29.jpg",
        article: dec26CelebritiesArticles.dec26_celeb_lars_ulrich
      },
      {
        year: "1971",
        name: "Jared Leto",
        description: "Oscar winner and rock frontman",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Jared_Leto_by_Gage_Skidmore_2.jpg/500px-Jared_Leto_by_Gage_Skidmore_2.jpg",
        article: dec26CelebritiesArticles.dec26_celeb_jared_leto
      },
      {
        year: "1979",
        name: "Chris Daughtry",
        description: "Multi-platinum rock vocalist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Daughtry_-_2022156133709_2022-06-05_Rock_am_Ring_-_Sven_-_1D_X_MK_II_-_0004_-_AK8I3642_%28cropped%29.jpg/500px-Daughtry_-_2022156133709_2022-06-05_Rock_am_Ring_-_Sven_-_1D_X_MK_II_-_0004_-_AK8I3642_%28cropped%29.jpg",
        article: dec26CelebritiesArticles.dec26_celeb_chris_daughtry
      },
      {
        year: "1986",
        name: "Kit Harington",
        description: "Game of Thrones actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/3/32/Kit_harrington_by_sachyn_mital_%28cropped_2%29.jpg",
        article: dec26CelebritiesArticles.dec26_celeb_kit_harington
      },
      {
        year: "1992",
        name: "Jade Thirlwall",
        description: "Little Mix and solo singer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Jade_2020.jpg/500px-Jade_2020.jpg",
        article: dec26CelebritiesArticles.dec26_celeb_jade_thirlwall
      }
    ],
    inventionArchive: [
      {
        year: "1865",
        text: "James H. Nason of Franklin, Massachusetts receives the first U.S. patent (No. 51,741) for a coffee percolator design."
      },
      {
        year: "1882",
        text: "Texas inventor James Alexander Williams receives U.S. Patent 269,766 for a revolver-triggered mechanical animal trap."
      },
      {
        year: "1893",
        text: "Electrical pioneer Nikola Tesla receives U.S. Patent 511,559 for operating alternating-current motors with independent energizing circuits."
      },
      {
        year: "1898",
        text: "Marie and Pierre Curie report the discovery of the radioactive element radium to the French Academy of Sciences in Paris."
      },
      {
        year: "1950",
        text: "Inventor Frederick McKinley Jones receives U.S. Patent 2,535,682 for prefabricated refrigerated shipping compartment construction."
      },
      {
        year: "1974",
        text: "The Soviet Union launches the Salyut 4 orbital space station aboard a Proton-K rocket from Baikonur Cosmodrome."
      }
    ],
    historicalRecords: [
      {
        year: "1975",
        text: "The Soviet Tupolev Tu-144 enters scheduled Moscow-to-Alma-Ata cargo service as the world's first operational supersonic airliner."
      },
      {
        year: "2012",
        text: "China opens the 2,298-kilometer Beijing-Guangzhou line, establishing a world distance record for continuous high-speed rail."
      },
      {
        year: "2013",
        text: "Melbourne Cricket Ground draws 91,112 spectators on Day 1 of the Boxing Day Ashes Test, setting a world Test cricket attendance mark."
      },
      {
        year: "2018",
        text: "Colin O'Brady completes a 932-mile ski trek in fifty-four days for the first solo unsupported crossing of Antarctica."
      },
      {
        year: "2021",
        text: "Spider-Man: No Way Home passes $1 billion globally in twelve days, becoming the pandemic era's first billion-dollar release."
      }
    ]
  }
};
