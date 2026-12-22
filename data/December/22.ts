import { DayData } from "../../types";
import { dec22EventsArticles } from "./dec22/eventsArticles";
import { dec22FirstTimeArticles } from "./dec22/firstTimeArticles";
import { dec22WarArticles } from "./dec22/warArticles";
import { dec22FilmArticles } from "./dec22/filmArticles";
import { dec22CrimesArticles } from "./dec22/crimesArticles";
import { dec22MusicArticles } from "./dec22/musicArticles";
import { dec22SportArticles } from "./dec22/sportArticles";
import { dec22BirthdaysArticles } from "./dec22/birthdaysArticles";
import { dec22CelebritiesArticles } from "./dec22/celebritiesArticles";
import { dec22DeathsArticles } from "./dec22/deathsArticles";

export const December22Data: DayData = {
  date: "December 22",
  headline: "Dreyfus Conviction, Brandenburg Gate Reopening, and Apollo 8 Broadcast",
  events: [
    {
      id: "dec22_1",
      year: "1894",
      title: "French Military Court Wrongfully Convicts Captain Alfred Dreyfus of Treason",
      imageLabel: "Degradation of Captain Alfred Dreyfus",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/52/Degradation_alfred_dreyfus.jpg",
      featuredImage: {
        title: "Degradation of Captain Alfred Dreyfus",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/52/Degradation_alfred_dreyfus.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Dreyfus_affair",
        credit: "Wikimedia Commons"
      },
      text: "A French military court in Paris wrongfully convicts artillery captain Alfred Dreyfus of treason and triggers a decade-long crisis over army justice and prejudice.\n[FEATURED_IMAGE]\nTitle: Degradation of Captain Alfred Dreyfus\nImage URL: https://upload.wikimedia.org/wikipedia/commons/5/52/Degradation_alfred_dreyfus.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Dreyfus_affair\n[/FEATURED_IMAGE]",
      article: dec22EventsArticles.dec22_1_dreyfus_wrongful_conviction_1894
    },
    {
      id: "dec22_2",
      year: "856",
      title: "Devastating Earthquake Strikes Damghan Across Eastern Persia Before Dawn",
      text: "A massive earthquake shakes Damghan in eastern Persia before dawn and ruins mud-brick cities across the region as roughly two hundred thousand residents lose lives.",
      article: dec22EventsArticles.dec22_2_damghan_earthquake_856
    },
    {
      id: "dec22_3",
      year: "1885",
      title: "Itō Hirobumi Takes Office as First Prime Minister of Modern Japan",
      text: "Itō Hirobumi takes office in Tokyo as the first Prime Minister of Japan and leads a cabinet shaped along European lines for modern state law and administration.",
      article: dec22EventsArticles.dec22_3_ito_hirobumi_prime_minister_1885
    },
    {
      id: "dec22_4",
      year: "1989",
      title: "West and East Germany Reopen Brandenburg Gate Ending Decades of Division",
      text: "Leaders from West and East Germany reopen the Brandenburg Gate in Berlin after twenty-eight years of division so jubilant crowds finally walk across freely together.",
      article: dec22EventsArticles.dec22_4_brandenburg_gate_reopens_1989
    },
    {
      id: "dec22_5",
      year: "2001",
      title: "Hamid Karzai Takes Oath Leading Interim Afghan Administration in Kabul",
      text: "Hamid Karzai takes the oath of office in Kabul as chairman of the interim Afghan administration after diplomatic talks among rival delegates conclude in Germany.",
      article: dec22EventsArticles.dec22_5_hamid_karzai_afghan_interim_2001
    },
    {
      id: "dec22_6",
      year: "2010",
      title: "President Barack Obama Signs Law Repealing Don't Ask Don't Tell",
      text: "President Barack Obama signs the Don't Ask, Don't Tell Repeal Act into federal law in Washington and ends a seventeen-year ban on open service in American uniform.",
      article: dec22EventsArticles.dec22_6_dadt_repeal_act_2010
    }
  ],
  firstTimeEver: [
    {
      id: "dec22_fte_1",
      year: "1968",
      title: "Apollo Eight Crew Transmits First Live Television From Deep Space",
      text: "Apollo 8 astronauts transmit the first live television broadcast from a crewed spacecraft past Earth orbit and beam views of home straight to millions of viewers.",
      article: dec22FirstTimeArticles.dec22_fte_1_apollo_8_tv_broadcast_1968
    },
    {
      id: "dec22_fte_2",
      year: "1983",
      title: "Saitama Prefecture Opens First Automated New Shuttle Guideway Transit Line",
      text: "Saitama Prefecture opens its first automated guideway line, the New Shuttle, to link Ōmiya and Hanuki stations on elevated tracks built for driverless transit.",
      article: dec22FirstTimeArticles.dec22_fte_2_saitama_new_shuttle_1983
    },
    {
      id: "dec22_fte_3",
      year: "1988",
      title: "Angola Cuba and South Africa Sign Tripartite Accord for Namibian Independence",
      text: "Angola, Cuba, and South Africa sign the Tripartite Accord in New York to end decades of regional conflict and open Namibia's first formal path to independence.",
      article: dec22FirstTimeArticles.dec22_fte_3_tripartite_accord_namibia_1988
    },
    {
      id: "dec22_fte_4",
      year: "1990",
      title: "Lech Wałęsa Takes Oath as Directly Elected President of Poland",
      text: "Solidarity leader Lech Wałęsa takes the oath of office in Warsaw as the first popularly elected President of post-communist Poland and receives the historic prewar state insignia.",
      article: dec22FirstTimeArticles.dec22_fte_4_lech_walesa_president_1990
    },
    {
      id: "dec22_fte_5",
      year: "2015",
      title: "SpaceX Completes First Upright Orbital Rocket Booster Landing on Solid Ground",
      text: "SpaceX successfully lands a Falcon 9 orbital-class first-stage booster vertically at Cape Canaveral (UTC Dec 22 / EST Dec 21), achieving reusable rocketry's first upright ground recovery.",
      article: dec22FirstTimeArticles.dec22_fte_5_spacex_falcon_9_landing_2015
    },
    {
      id: "dec22_fte_6",
      year: "2018",
      title: "China Launches First Hongyun Broadband Communications Satellite Into Low Orbit",
      text: "China sends its first experimental Hongyun broadband communications satellite into low Earth orbit atop a Long March 11 rocket from Jiuquan Satellite Launch Center.",
      article: dec22FirstTimeArticles.dec22_fte_6_hongyun_satellite_2018
    }
  ],
  war: [
    {
      id: "dec22_war_1",
      year: "1790",
      title: "Russian Troops Under Alexander Suvorov Storm Ottoman Fortress of Izmail",
      text: "Russian troops led by General Alexander Suvorov storm the heavily fortified Ottoman stronghold of Izmail on the Danube River after a daring pre-dawn multi-column assault.",
      article: dec22WarArticles.dec22_war_1_siege_of_izmail_1790
    },
    {
      id: "dec22_war_2",
      year: "1914",
      title: "Ottoman and Russian Armies Clash Inside Freezing Sarıkamış Mountain Passes",
      text: "Ottoman Third Army columns launch a winter offensive against Russian forces across the high snowbound mountain passes of Sarıkamış in the Caucasus theater of World War I.",
      article: dec22WarArticles.dec22_war_2_battle_of_sarikamish_1914
    },
    {
      id: "dec22_war_3",
      year: "1942",
      title: "Adolf Hitler Signs Order Approving Mass Production of V-2 Ballistic Missile",
      text: "Adolf Hitler authorizes mass production of the liquid-fueled A-4 ballistic rocket, later dubbed the V-2, engineered by Wernher von Braun's team at Peenemünde.",
      article: dec22WarArticles.dec22_war_3_v2_missile_production_order_1942
    },
    {
      id: "dec22_war_4",
      year: "1944",
      title: "General Anthony McAuliffe Delivers Famous One-Word Refusal at Besieged Bastogne",
      text: "Surrounded inside freezing Bastogne during the Battle of the Bulge, U.S. Brigadier General Anthony McAuliffe answers a German surrender ultimatum with a single word: 'Nuts!'",
      article: dec22WarArticles.dec22_war_4_bastogne_nuts_reply_1944
    },
    {
      id: "dec22_war_5",
      year: "2017",
      title: "United Nations Security Council Imposes Tight Fuel Sanctions on North Korea",
      text: "All fifteen United Nations Security Council members unanimously adopt Resolution 2397 slashing refined petroleum imports to North Korea following its Hwasong-15 missile test.",
      article: dec22WarArticles.dec22_war_5_un_resolution_2397_2017
    },
    {
      id: "dec22_war_6",
      year: "2022",
      title: "Kazakhstan and Uzbekistan Sign Treaty on Allied Relations in Tashkent",
      text: "Presidents Kassym-Jomart Tokayev and Shavkat Mirziyoyev sign a Treaty on Allied Relations and state border demarcation pact in Tashkent deepening Central Asian security ties.",
      article: dec22WarArticles.dec22_war_6_kazakhstan_uzbekistan_treaty_2022
    }
  ],
  film: [
    {
      id: "dec22_film_1",
      year: "1965",
      title: "David Lean Premieres Historical Romance Doctor Zhivago in New York City",
      text: "Director David Lean premieres his sweeping historical romance Doctor Zhivago in New York starring Omar Sharif and Julie Christie, adapted from Boris Pasternak's Nobel-winning novel.",
      article: dec22FilmArticles.dec22_film_1_doctor_zhivago_1965
    },
    {
      id: "dec22_film_2",
      year: "1995",
      title: "Michael Mann Releases Los Angeles Crime Drama Heat Starring Pacino and De Niro",
      text: "Michael Mann's crime epic Heat expands wide across North America, pairing Al Pacino and Robert De Niro together on screen in their celebrated diner confrontation and heist shootout.",
      article: dec22FilmArticles.dec22_film_2_heat_movie_1995
    },
    {
      id: "dec22_film_3",
      year: "1999",
      title: "Oliver Stone Releases Football Drama Any Given Sunday Across American Theaters",
      text: "Director Oliver Stone opens Any Given Sunday nationwide starring Al Pacino, Jamie Foxx, and Cameron Diaz in a hard-hitting drama exploring modern professional football.",
      article: dec22FilmArticles.dec22_film_3_any_given_sunday_1999
    },
    {
      id: "dec22_film_4",
      year: "2004",
      title: "Comedy Sequel Meet the Fockers Arrives Across North American Cinemas",
      text: "Universal Pictures releases Meet the Fockers starring Ben Stiller, Robert De Niro, Dustin Hoffman, and Barbra Streisand, becoming the top-grossing live-action comedy sequel of its era.",
      article: dec22FilmArticles.dec22_film_4_meet_the_fockers_2004
    },
    {
      id: "dec22_film_5",
      year: "2006",
      title: "Family Fantasy Comedy Night at the Museum Opens Across American Cinemas",
      text: "Director Shawn Levy's family adventure Night at the Museum opens nationwide starring Ben Stiller as a night guard inside New York's American Museum of Natural History.",
      article: dec22FilmArticles.dec22_film_5_night_at_the_museum_2006
    }
  ],
  crimes: [
    {
      id: "dec22_crime_1",
      year: "1978",
      title: "Soviet Serial Killer Andrei Chikatilo Commits First Documented Murder in Shakhty",
      text: "Andrei Chikatilo commits his first confirmed murder in the southern Russian city of Shakhty, launching a twelve-year crime spree that exposed severe Soviet policing failures.",
      article: dec22CrimesArticles.dec22_crime_1_andrei_chikatilo_1978
    },
    {
      id: "dec22_crime_2",
      year: "1984",
      title: "Bernhard Goetz Shoots Four Men Inside Manhattan Subway Car Sparking Debate",
      text: "Electrical engineer Bernhard Goetz shoots four young men aboard a Manhattan IRT subway train, igniting intense nationwide debates over urban crime, race, and self-defense law.",
      article: dec22CrimesArticles.dec22_crime_2_bernhard_goetz_1984
    },
    {
      id: "dec22_crime_3",
      year: "1997",
      title: "Paramilitary Gunmen Murder Forty-Five Tzotzil Villagers Inside Acteal Chapel",
      text: "Armed paramilitary attackers strike a pacifist prayer gathering in the Chiapas hamlet of Acteal, Mexico, murdering forty-five indigenous Tzotzil civilians including women and children.",
      article: dec22CrimesArticles.dec22_crime_3_acteal_massacre_1997
    },
    {
      id: "dec22_crime_4",
      year: "2000",
      title: "Lashkar-e-Taiba Militants Storm Historic Red Fort Garrison Complex in Delhi",
      text: "Militants from Lashkar-e-Taiba infiltrate the historic Red Fort army garrison inside Old Delhi, killing three people and heightening regional security tensions between India and Pakistan.",
      article: dec22CrimesArticles.dec22_crime_4_red_fort_attack_2000
    },
    {
      id: "dec22_crime_5",
      year: "2003",
      title: "Makassar District Court Sentences Militant Arman Over Fatal Cafe Bombing",
      text: "Judges at Makassar District Court in South Sulawesi convict and sentence militant Arman for his role in the deadly December 2002 bombing of a local McDonald's restaurant.",
      article: dec22CrimesArticles.dec22_crime_5_makassar_bombing_verdict_2003
    }
  ],
  music: [
    {
      id: "dec22_music_1",
      year: "1808",
      title: "Ludwig van Beethoven Premieres Fifth and Sixth Symphonies in Epic Vienna Concert",
      text: "Ludwig van Beethoven conducts a marathon four-hour benefit concert at Vienna's unheated Theater an der Wien premiering his Fifth Symphony, Sixth Symphony, and Choral Fantasy.",
      article: dec22MusicArticles.dec22_music_1_beethoven_1808_concert
    },
    {
      id: "dec22_music_2",
      year: "1962",
      title: "The Tornados Reach Number One in America With Space-Age Hit Telstar",
      text: "Produced by Joe Meek in a North London flat, British instrumental group The Tornados hit number one on the Billboard Hot 100 with 'Telstar,' becoming the first UK group to top the U.S. chart.",
      article: dec22MusicArticles.dec22_music_2_tornados_telstar_1962
    },
    {
      id: "dec22_music_3",
      year: "1979",
      title: "Rupert Holmes Climbs to Number One With Escape the Piña Colada Song",
      text: "Rupert Holmes tops the Billboard Hot 100 with 'Escape (The Piña Colada Song),' earning the final number-one single of the 1970s before returning to the summit in January 1980.",
      article: dec22MusicArticles.dec22_music_3_rupert_holmes_escape_1979
    },
    {
      id: "dec22_music_4",
      year: "2012",
      title: "Bruno Mars Reaches Number One With Rock-Pop Anthem Locked Out of Heaven",
      text: "Bruno Mars claims the top spot on the Billboard Hot 100 with 'Locked Out of Heaven,' launching a six-week chart reign from his sophomore album Unorthodox Jukebox.",
      article: dec22MusicArticles.dec22_music_4_bruno_mars_locked_out_2012
    },
    {
      id: "dec22_music_5",
      year: "2023",
      title: "Wham! Finally Captures United Kingdom Christmas Number One With Last Christmas",
      text: "Thirty-nine years after Band Aid blocked its 1984 debut, Wham!'s 'Last Christmas' officially claims the United Kingdom Christmas number-one single with a record 13.3 million weekly streams.",
      article: dec22MusicArticles.dec22_music_5_wham_last_christmas_2023
    }
  ],
  sport: [
    {
      id: "dec22_sport_1",
      year: "1946",
      title: "Cleveland Browns Defeat New York Yankees to Win Inaugural AAFC Title",
      text: "Quarterback Otto Graham connects with Dante Lavelli in the fourth quarter as Paul Brown's Cleveland Browns beat the New York Yankees 14-9 for the first AAFC Championship.",
      article: dec22SportArticles.dec22_sport_1_browns_aafc_title_1946
    },
    {
      id: "dec22_sport_2",
      year: "1969",
      title: "Pete Maravich Sinks Thirty Free Throws Setting NCAA Single-Game Mark",
      text: "LSU senior guard Pete Maravich makes thirty of thirty-one free-throw attempts in a 76-68 win over Oregon State, setting an unbroken NCAA Division I regulation record.",
      article: dec22SportArticles.dec22_sport_2_pete_maravich_free_throws_1969
    },
    {
      id: "dec22_sport_3",
      year: "1996",
      title: "Brett Hull Scores Hat Trick Reaching Five Hundred Career NHL Goals",
      text: "St. Louis Blues star Brett Hull nets a third-period hat trick against Los Angeles to reach 500 NHL goals, joining father Bobby Hull as the league's sole father-son 500-goal duo.",
      article: dec22SportArticles.dec22_sport_3_brett_hull_500_goals_1996
    },
    {
      id: "dec22_sport_4",
      year: "2013",
      title: "Peyton Manning Breaks Single-Season Touchdown Pass Record Against Houston Texans",
      text: "Denver Broncos quarterback Peyton Manning throws his fifty-first touchdown pass of the 2013 season in Houston, shattering Tom Brady's 2007 single-season NFL mark.",
      article: dec22SportArticles.dec22_sport_4_peyton_manning_51_tds_2013
    },
    {
      id: "dec22_sport_5",
      year: "2020",
      title: "Lionel Messi Breaks Pelé's Single-Club Goalscoring Record Playing for Barcelona",
      text: "Lionel Messi scores his 644th official competitive goal for FC Barcelona in a 3-0 win at Real Valladolid, breaking Pelé's forty-six-year-old single-club mark for Santos FC.",
      article: dec22SportArticles.dec22_sport_5_lionel_messi_644_goals_2020
    }
  ],
  birthdays: [
    {
      year: "244 — 311",
      name: "Diocletian",
      description: "Roman emperor who ended the Crisis of the Third Century, reorganized imperial administration under the Tetrarchy, and voluntarily abdicated to Dalmatia.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Istanbul_Archaeology_Museum_Bust_of_Diocletian%2C_from_Nikomedia%2C_Izmit%2C_end_3rd_century_AD_1536.jpg/500px-Istanbul_Archaeology_Museum_Bust_of_Diocletian%2C_from_Nikomedia%2C_Izmit%2C_end_3rd_century_AD_1536.jpg",
      article: dec22BirthdaysArticles.dec22_bday_diocletian
    },
    {
      year: "1696 — 1785",
      name: "James Oglethorpe",
      description: "British soldier, Parliamentarian, and philanthropist who founded the Province of Georgia in 1733 as a debtor refuge and buffer colony.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/James_Edward_Oglethorpe.jpg/500px-James_Edward_Oglethorpe.jpg",
      article: dec22BirthdaysArticles.dec22_bday_james_oglethorpe
    },
    {
      year: "1858 — 1924",
      name: "Giacomo Puccini",
      description: "Italian opera composer celebrated worldwide for La Bohème, Tosca, Madama Butterfly, and Turandot.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Giacomo_Puccini_LCCN2005685154_%281%29_cropped.jpg/500px-Giacomo_Puccini_LCCN2005685154_%281%29_cropped.jpg",
      article: dec22BirthdaysArticles.dec22_bday_giacomo_puccini
    },
    {
      year: "1887 — 1920",
      name: "Srinivasa Ramanujan",
      description: "Self-taught Indian mathematical prodigy who collaborated with G. H. Hardy at Cambridge to transform number theory and infinite series.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg/500px-Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg",
      article: dec22BirthdaysArticles.dec22_bday_srinivasa_ramanujan
    },
    {
      year: "1912 — 2007",
      name: "Lady Bird Johnson",
      description: "First Lady of the United States who championed the Highway Beautification Act and preserved native Texas wildflowers.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Lady_Bird_Johnson%2C_photo_portrait%2C_standing_at_rear_of_White_House%2C_color_crop.jpg/500px-Lady_Bird_Johnson%2C_photo_portrait%2C_standing_at_rear_of_White_House%2C_color_crop.jpg",
      article: dec22BirthdaysArticles.dec22_bday_lady_bird_johnson
    },
    {
      year: "1960 — 1988",
      name: "Jean-Michel Basquiat",
      description: "Brooklyn-born Neo-Expressionist painter who rose from downtown SAMO graffiti tags to international museum acclaim.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Jean-Michel_Basquiat_passport_%28cropped%29.jpg",
      article: dec22BirthdaysArticles.dec22_bday_jean_michel_basquiat
    }
  ],
  celebrities: [
    {
      year: "1936",
      name: "Héctor Elizondo",
      description: "Emmy-winning American character actor beloved in Pretty Woman, Chicago Hope, The Princess Diaries, and Monk.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/H%C3%A9ctorElizondoApr09.jpg/500px-H%C3%A9ctorElizondoApr09.jpg",
      article: dec22CelebritiesArticles.dec22_celeb_hector_elizondo
    },
    {
      year: "1945",
      name: "Diane Sawyer",
      description: "Trailblazing American broadcast journalist who became the first female correspondent on 60 Minutes and anchored ABC World News.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Diane_Sawyer_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Diane_Sawyer_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg",
      article: dec22CelebritiesArticles.dec22_celeb_diane_sawyer
    },
    {
      year: "1962",
      name: "Ralph Fiennes",
      description: "Acclaimed English actor and director celebrated for Schindler's List, The English Patient, The Grand Budapest Hotel, and Conclave.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/ConclaveBFILFF101024_%2816_of_44%29_%2854062064271%29_%28cropped%29.jpg/500px-ConclaveBFILFF101024_%2816_of_44%29_%2854062064271%29_%28cropped%29.jpg",
      article: dec22CelebritiesArticles.dec22_celeb_ralph_fiennes
    },
    {
      year: "1970",
      name: "Ted Cruz",
      description: "United States Senator from Texas and former Texas Solicitor General who argued nine cases before the U.S. Supreme Court.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Ted_Cruz_official_116th_portrait_%283x4_cropped%29.jpg/500px-Ted_Cruz_official_116th_portrait_%283x4_cropped%29.jpg",
      article: dec22CelebritiesArticles.dec22_celeb_ted_cruz
    },
    {
      year: "1972",
      name: "Vanessa Paradis",
      description: "French singer, actress, and longtime Chanel muse who achieved international fame with 'Joe le taxi' and won a César Award.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Vanessa_Paradis_Cannes_2016_2.jpg/500px-Vanessa_Paradis_Cannes_2016_2.jpg",
      article: dec22CelebritiesArticles.dec22_celeb_vanessa_paradis
    },
    {
      year: "1989",
      name: "Jordin Sparks",
      description: "Grammy-nominated American singer and actress who became the youngest winner of American Idol at seventeen and released 'No Air.'",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Jordin_Sparks_by_Gage_Skidmore.jpg/500px-Jordin_Sparks_by_Gage_Skidmore.jpg",
      article: dec22CelebritiesArticles.dec22_celeb_jordin_sparks
    }
  ],
  deaths: [
    {
      year: "15 — 69",
      name: "Vitellius",
      description: "Roman emperor overthrown after eight months during the Year of the Four Emperors civil war, opening the throne to Vespasian.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Gold_Aureus_of_Vitellius_%28MANTIS%29.jpg/500px-Gold_Aureus_of_Vitellius_%28MANTIS%29.jpg",
      article: dec22DeathsArticles.dec22_death_vitellius
    },
    {
      year: "1566 — 1603",
      name: "Mehmed III",
      description: "Ottoman sultan who won the Battle of Keresztes during the Long Turkish War and ruled amid turbulent palace factions and Anatolian revolts.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Sultan_Mehmet_III_of_the_Ottoman_Empire.jpg/500px-Sultan_Mehmet_III_of_the_Ottoman_Empire.jpg",
      article: dec22DeathsArticles.dec22_death_mehmed_iii
    },
    {
      year: "1819 — 1880",
      name: "George Eliot",
      description: "Victorian English novelist Mary Ann Evans, hailed across modern literature for Middlemarch, The Mill on the Floss, and Silas Marner.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/George_Eliot%2C_por_Fran%C3%A7ois_D%27Albert_Durade.jpg/500px-George_Eliot%2C_por_Fran%C3%A7ois_D%27Albert_Durade.jpg",
      article: dec22DeathsArticles.dec22_death_george_eliot
    },
    {
      year: "1886 — 1939",
      name: "Ma Rainey",
      description: "Pioneering American vocalist hailed as the Mother of the Blues who recorded nearly one hundred classic sides and mentored Bessie Smith.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/MaRainey.jpg/500px-MaRainey.jpg",
      article: dec22DeathsArticles.dec22_death_ma_rainey
    },
    {
      year: "1866 — 1943",
      name: "Beatrix Potter",
      description: "British author, illustrator, and conservationist who wrote The Tale of Peter Rabbit and bequeathed 4,000 acres to the National Trust.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Beatrix_Potter_by_King_cropped.jpg/500px-Beatrix_Potter_by_King_cropped.jpg",
      article: dec22DeathsArticles.dec22_death_beatrix_potter
    },
    {
      year: "1906 — 1989",
      name: "Samuel Beckett",
      description: "Irish-born Nobel laureate playwright and novelist celebrated for Waiting for Godot, Endgame, and stark modernist prose.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Samuel_Beckett%2C_Pic%2C_1_%28cropped%29.jpg/500px-Samuel_Beckett%2C_Pic%2C_1_%28cropped%29.jpg",
      article: dec22DeathsArticles.dec22_death_samuel_beckett
    }
  ],
  famousDeathsInHistory: [
    {
      year: "15 — 69",
      name: "Vitellius",
      description: "Roman emperor overthrown after eight months during the Year of the Four Emperors civil war, opening the throne to Vespasian.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Gold_Aureus_of_Vitellius_%28MANTIS%29.jpg/500px-Gold_Aureus_of_Vitellius_%28MANTIS%29.jpg",
      article: dec22DeathsArticles.dec22_death_vitellius
    },
    {
      year: "1566 — 1603",
      name: "Mehmed III",
      description: "Ottoman sultan who won the Battle of Keresztes during the Long Turkish War and ruled amid turbulent palace factions and Anatolian revolts.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Sultan_Mehmet_III_of_the_Ottoman_Empire.jpg/500px-Sultan_Mehmet_III_of_the_Ottoman_Empire.jpg",
      article: dec22DeathsArticles.dec22_death_mehmed_iii
    },
    {
      year: "1819 — 1880",
      name: "George Eliot",
      description: "Victorian English novelist Mary Ann Evans, hailed across modern literature for Middlemarch, The Mill on the Floss, and Silas Marner.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/George_Eliot%2C_por_Fran%C3%A7ois_D%27Albert_Durade.jpg/500px-George_Eliot%2C_por_Fran%C3%A7ois_D%27Albert_Durade.jpg",
      article: dec22DeathsArticles.dec22_death_george_eliot
    },
    {
      year: "1886 — 1939",
      name: "Ma Rainey",
      description: "Pioneering American vocalist hailed as the Mother of the Blues who recorded nearly one hundred classic sides and mentored Bessie Smith.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/MaRainey.jpg/500px-MaRainey.jpg",
      article: dec22DeathsArticles.dec22_death_ma_rainey
    },
    {
      year: "1866 — 1943",
      name: "Beatrix Potter",
      description: "British author, illustrator, and conservationist who wrote The Tale of Peter Rabbit and bequeathed 4,000 acres to the National Trust.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Beatrix_Potter_by_King_cropped.jpg/500px-Beatrix_Potter_by_King_cropped.jpg",
      article: dec22DeathsArticles.dec22_death_beatrix_potter
    },
    {
      year: "1906 — 1989",
      name: "Samuel Beckett",
      description: "Irish-born Nobel laureate playwright and novelist celebrated for Waiting for Godot, Endgame, and stark modernist prose.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Samuel_Beckett%2C_Pic%2C_1_%28cropped%29.jpg/500px-Samuel_Beckett%2C_Pic%2C_1_%28cropped%29.jpg",
      article: dec22DeathsArticles.dec22_death_samuel_beckett
    }
  ],
  recordsBroken: [
    {
      year: "1969",
      title: "Pete Maravich Sinks Thirty Free Throws in Regulation",
      text: "LSU guard Pete Maravich converts 30 of 31 free-throw attempts against Oregon State, establishing an NCAA Division I single-game regulation record."
    },
    {
      year: "1996",
      title: "Brett and Bobby Hull Become First Father-Son 500-Goal Duo",
      text: "Brett Hull scores his 500th career NHL goal in a hat trick against Los Angeles, joining his father Bobby Hull in hockey's exclusive 500-goal fraternity."
    },
    {
      year: "2013",
      title: "Peyton Manning Breaks NFL Single-Season Touchdown Pass Mark",
      text: "Denver Broncos quarterback Peyton Manning throws his 51st touchdown pass of the season against Houston, passing Tom Brady's 2007 record of 50."
    },
    {
      year: "2016",
      title: "Giang Brothers Climb Ninety Cathedral Stairs Head-to-Head",
      text: "Vietnamese acrobats Giang Quốc Cơ and Giang Quốc Nghiệp balance head-to-head while ascending 90 consecutive stairs at Girona Cathedral in Spain in 52 seconds for a Guinness World Record."
    },
    {
      year: "2020",
      title: "Lionel Messi Shatters Pelé's Single-Club Goalscoring Record",
      text: "Lionel Messi nets his 644th official competitive goal for FC Barcelona against Real Valladolid, surpassing Pelé's 643 official goals for Santos FC."
    }
  ],
  weddings: [
    {
      year: "1968",
      text: "Culinary author Ina Garten ('Barefoot Contessa') marries economist Jeffrey Garten in her parents' backyard in Connecticut."
    },
    {
      year: "1968",
      text: "United States Senator Strom Thurmond marries former Miss South Carolina Nancy Janice Moore."
    },
    {
      year: "1994",
      text: "Supermodel Christie Brinkley marries real estate developer Richard Taubman in Telluride, Colorado."
    },
    {
      year: "2000",
      text: "Pop superstar Madonna marries British filmmaker Guy Ritchie at Skibo Castle in Scotland."
    },
    {
      year: "2007",
      text: "Comedian and television host Jimmy Fallon marries film producer Nancy Juvonen four months after their engagement."
    }
  ],
  divorces: [
    {
      year: "2015",
      text: "Music producer David Foster breaks his silence with a public statement addressing his divorce from Yolanda Foster following their December split announcement."
    },
    {
      year: "2020",
      text: "Choreographer Elena Samodanova files for divorce in Los Angeles from Dancing with the Stars professional Gleb Savchenko after fourteen years of marriage."
    },
    {
      year: "2021",
      text: "Actress Meagan Good and producer DeVon Franklin announce their divorce filing after nine years of marriage."
    },
    {
      year: "2023",
      text: "Comedian Ali Wong formally files for divorce from Justin Hakuta in Los Angeles citing irreconcilable differences."
    },
    {
      year: "2023",
      text: "Comedian Kathy Griffin separates from husband Randy Bick, later recording December 22 as the official date of separation in court filings."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "George Eliot",
        year: "1819 — 1880",
        description: "Victorian novelist acclaimed for Middlemarch and psychological realism.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/George_Eliot%2C_por_Fran%C3%A7ois_D%27Albert_Durade.jpg/500px-George_Eliot%2C_por_Fran%C3%A7ois_D%27Albert_Durade.jpg",
        article: dec22DeathsArticles.dec22_death_george_eliot
      },
      {
        name: "Beatrix Potter",
        year: "1866 — 1943",
        description: "Author and illustrator of Peter Rabbit and Lakeland conservationist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Beatrix_Potter_by_King_cropped.jpg/500px-Beatrix_Potter_by_King_cropped.jpg",
        article: dec22DeathsArticles.dec22_death_beatrix_potter
      },
      {
        name: "Samuel Beckett",
        year: "1906 — 1989",
        description: "Nobel laureate Irish playwright of Waiting for Godot.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Samuel_Beckett%2C_Pic%2C_1_%28cropped%29.jpg/500px-Samuel_Beckett%2C_Pic%2C_1_%28cropped%29.jpg",
        article: dec22DeathsArticles.dec22_death_samuel_beckett
      }
    ],
    scientists: [
      {
        name: "Srinivasa Ramanujan",
        year: "1887 — 1920",
        description: "Self-taught Indian mathematical genius in number theory and infinite series.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg/500px-Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg",
        article: dec22BirthdaysArticles.dec22_bday_srinivasa_ramanujan
      }
    ],
    revolutionaries: [],
    kings: [
      {
        name: "Diocletian",
        year: "244 — 311",
        description: "Roman emperor who established the Tetrarchy administrative system.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Istanbul_Archaeology_Museum_Bust_of_Diocletian%2C_from_Nikomedia%2C_Izmit%2C_end_3rd_century_AD_1536.jpg/500px-Istanbul_Archaeology_Museum_Bust_of_Diocletian%2C_from_Nikomedia%2C_Izmit%2C_end_3rd_century_AD_1536.jpg",
        article: dec22BirthdaysArticles.dec22_bday_diocletian
      },
      {
        name: "Vitellius",
        year: "15 — 69",
        description: "Short-reigning Roman emperor during the Year of the Four Emperors.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Gold_Aureus_of_Vitellius_%28MANTIS%29.jpg/500px-Gold_Aureus_of_Vitellius_%28MANTIS%29.jpg",
        article: dec22DeathsArticles.dec22_death_vitellius
      },
      {
        name: "Mehmed III",
        year: "1566 — 1603",
        description: "Ottoman sultan who led troops at the Battle of Keresztes.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Sultan_Mehmet_III_of_the_Ottoman_Empire.jpg/500px-Sultan_Mehmet_III_of_the_Ottoman_Empire.jpg",
        article: dec22DeathsArticles.dec22_death_mehmed_iii
      }
    ],
    inventors: [],
    notable: [
      {
        name: "James Oglethorpe",
        year: "1696 — 1785",
        description: "British general and philanthropist who founded colonial Georgia.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/James_Edward_Oglethorpe.jpg/500px-James_Edward_Oglethorpe.jpg",
        article: dec22BirthdaysArticles.dec22_bday_james_oglethorpe
      },
      {
        name: "Giacomo Puccini",
        year: "1858 — 1924",
        description: "Italian composer of La Bohème, Tosca, and Madama Butterfly.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Giacomo_Puccini_LCCN2005685154_%281%29_cropped.jpg/500px-Giacomo_Puccini_LCCN2005685154_%281%29_cropped.jpg",
        article: dec22BirthdaysArticles.dec22_bday_giacomo_puccini
      },
      {
        name: "Lady Bird Johnson",
        year: "1912 — 2007",
        description: "U.S. First Lady and champion of national highway beautification.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Lady_Bird_Johnson%2C_photo_portrait%2C_standing_at_rear_of_White_House%2C_color_crop.jpg/500px-Lady_Bird_Johnson%2C_photo_portrait%2C_standing_at_rear_of_White_House%2C_color_crop.jpg",
        article: dec22BirthdaysArticles.dec22_bday_lady_bird_johnson
      },
      {
        name: "Jean-Michel Basquiat",
        year: "1960 — 1988",
        description: "Brooklyn Neo-Expressionist painter and downtown New York icon.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Jean-Michel_Basquiat_passport_%28cropped%29.jpg",
        article: dec22BirthdaysArticles.dec22_bday_jean_michel_basquiat
      },
      {
        name: "Ma Rainey",
        year: "1886 — 1939",
        description: "Pioneering Mother of the Blues singer and theater owner.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/MaRainey.jpg/500px-MaRainey.jpg",
        article: dec22DeathsArticles.dec22_death_ma_rainey
      }
    ]
  },
  quote: {
    text: "Ever tried. Ever failed. No matter. Try again. Fail again. Fail better.",
    author: "Samuel Beckett"
  },
  quotes: [
    {
      text: "Ever tried. Ever failed. No matter. Try again. Fail again. Fail better.",
      author: "Samuel Beckett"
    },
    {
      text: "An equation for me has no meaning unless it expresses a thought of God.",
      author: "Srinivasa Ramanujan"
    },
    {
      text: "Where flowers bloom, so does hope.",
      author: "Lady Bird Johnson"
    },
    {
      text: "It is never too late to be what you might have been.",
      author: "George Eliot"
    }
  ],
  trending: [
    "Dreyfus Affair",
    "Brandenburg Gate",
    "Apollo 8 Broadcast",
    "Beethoven 1808",
    "Lionel Messi 644"
  ],
  didYouKnow: {
    year: "1882",
    text: "Thomas Edison's friend and business associate Edward H. Johnson dazzles a Detroit reporter in New York City with the world's first electrically lit Christmas tree, wrapped in 80 hand-wired red, white, and blue bulbs on a rotating stand."
  },
  funFact: {
    year: "1981",
    text: "President Ronald Reagan authorizes the release of 30 million pounds of surplus federal cheese stored in underground warehouses for distribution to needy families, introducing 5-pound blocks widely remembered as 'government cheese.'"
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "244 — 311",
        name: "Diocletian",
        description: "Roman emperor and Tetrarchy architect",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Istanbul_Archaeology_Museum_Bust_of_Diocletian%2C_from_Nikomedia%2C_Izmit%2C_end_3rd_century_AD_1536.jpg/500px-Istanbul_Archaeology_Museum_Bust_of_Diocletian%2C_from_Nikomedia%2C_Izmit%2C_end_3rd_century_AD_1536.jpg",
        article: dec22BirthdaysArticles.dec22_bday_diocletian
      },
      {
        year: "1696 — 1785",
        name: "James Oglethorpe",
        description: "Founder of the Georgia colony",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/James_Edward_Oglethorpe.jpg/500px-James_Edward_Oglethorpe.jpg",
        article: dec22BirthdaysArticles.dec22_bday_james_oglethorpe
      },
      {
        year: "1858 — 1924",
        name: "Giacomo Puccini",
        description: "Italian opera composer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Giacomo_Puccini_LCCN2005685154_%281%29_cropped.jpg/500px-Giacomo_Puccini_LCCN2005685154_%281%29_cropped.jpg",
        article: dec22BirthdaysArticles.dec22_bday_giacomo_puccini
      },
      {
        year: "1887 — 1920",
        name: "Srinivasa Ramanujan",
        description: "Self-taught mathematical prodigy",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg/500px-Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg",
        article: dec22BirthdaysArticles.dec22_bday_srinivasa_ramanujan
      },
      {
        year: "1912 — 2007",
        name: "Lady Bird Johnson",
        description: "U.S. First Lady and environmentalist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Lady_Bird_Johnson%2C_photo_portrait%2C_standing_at_rear_of_White_House%2C_color_crop.jpg/500px-Lady_Bird_Johnson%2C_photo_portrait%2C_standing_at_rear_of_White_House%2C_color_crop.jpg",
        article: dec22BirthdaysArticles.dec22_bday_lady_bird_johnson
      },
      {
        year: "1960 — 1988",
        name: "Jean-Michel Basquiat",
        description: "Neo-Expressionist painter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Jean-Michel_Basquiat_passport_%28cropped%29.jpg",
        article: dec22BirthdaysArticles.dec22_bday_jean_michel_basquiat
      }
    ],
    historicalFact: {
      text: "The Brandenburg Gate reopens between West and East Berlin after twenty-eight years of separation, allowing jubilant crowds from both sides to cross freely.",
      year: "1989"
    },
    todaysStars: [
      {
        year: "1936",
        name: "Héctor Elizondo",
        description: "Emmy-winning character actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/H%C3%A9ctorElizondoApr09.jpg/500px-H%C3%A9ctorElizondoApr09.jpg",
        article: dec22CelebritiesArticles.dec22_celeb_hector_elizondo
      },
      {
        year: "1945",
        name: "Diane Sawyer",
        description: "Broadcast news anchor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Diane_Sawyer_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Diane_Sawyer_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg",
        article: dec22CelebritiesArticles.dec22_celeb_diane_sawyer
      },
      {
        year: "1962",
        name: "Ralph Fiennes",
        description: "English actor and director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/ConclaveBFILFF101024_%2816_of_44%29_%2854062064271%29_%28cropped%29.jpg/500px-ConclaveBFILFF101024_%2816_of_44%29_%2854062064271%29_%28cropped%29.jpg",
        article: dec22CelebritiesArticles.dec22_celeb_ralph_fiennes
      },
      {
        year: "1970",
        name: "Ted Cruz",
        description: "United States Senator from Texas",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Ted_Cruz_official_116th_portrait_%283x4_cropped%29.jpg/500px-Ted_Cruz_official_116th_portrait_%283x4_cropped%29.jpg",
        article: dec22CelebritiesArticles.dec22_celeb_ted_cruz
      },
      {
        year: "1972",
        name: "Vanessa Paradis",
        description: "French singer and actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Vanessa_Paradis_Cannes_2016_2.jpg/500px-Vanessa_Paradis_Cannes_2016_2.jpg",
        article: dec22CelebritiesArticles.dec22_celeb_vanessa_paradis
      },
      {
        year: "1989",
        name: "Jordin Sparks",
        description: "American Idol winner and singer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Jordin_Sparks_by_Gage_Skidmore.jpg/500px-Jordin_Sparks_by_Gage_Skidmore.jpg",
        article: dec22CelebritiesArticles.dec22_celeb_jordin_sparks
      }
    ],
    inventionArchive: [
      {
        year: "1882",
        text: "Edward H. Johnson displays the first electrically lit Christmas tree in New York City using 80 hand-wired Edison incandescent bulbs."
      },
      {
        year: "1942",
        text: "Mass production is authorized for the A-4 (V-2) liquid-fueled rocket, the world's first long-range guided ballistic missile."
      },
      {
        year: "1968",
        text: "Apollo 8 beams the first live television broadcast from a crewed spacecraft traveling beyond Earth orbit."
      },
      {
        year: "1983",
        text: "Japan's Saitama New Shuttle opens elevated automated guideway transit service linking Ōmiya and Hanuki stations."
      },
      {
        year: "2015",
        text: "SpaceX lands an orbital-class Falcon 9 first-stage booster upright at Cape Canaveral, demonstrating reusable rocket recovery."
      },
      {
        year: "2018",
        text: "China launches its first experimental Hongyun low-Earth-orbit broadband communications satellite aboard a Long March 11 rocket."
      }
    ],
    historicalRecords: [
      {
        year: "1969",
        text: "LSU guard Pete Maravich sinks 30 of 31 free throws against Oregon State, setting an unmatched NCAA Division I regulation single-game record."
      },
      {
        year: "1996",
        text: "Brett Hull nets his 500th NHL goal, making him and father Bobby Hull the first father-son pair to reach 500 goals."
      },
      {
        year: "2013",
        text: "Denver Broncos quarterback Peyton Manning throws his 51st touchdown pass of the season, breaking Tom Brady's 2007 NFL mark."
      },
      {
        year: "2016",
        text: "Giang Quốc Cơ and Giang Quốc Nghiệp climb 90 stairs at Girona Cathedral head-to-head in 52 seconds for a Guinness World Record."
      },
      {
        year: "2020",
        text: "Lionel Messi scores his 644th official FC Barcelona goal at Real Valladolid, breaking Pelé's single-club record of 643."
      }
    ]
  }
};
