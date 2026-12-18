import { DayData } from "../../types";
import { dec19EventsArticles } from "./dec19/eventsArticles";
import { dec19FirstTimeArticles } from "./dec19/firstTimeArticles";
import { dec19WarArticles } from "./dec19/warArticles";
import { dec19FilmArticles } from "./dec19/filmArticles";
import { dec19CrimesArticles } from "./dec19/crimesArticles";
import { dec19MusicArticles } from "./dec19/musicArticles";
import { dec19SportArticles } from "./dec19/sportArticles";
import { dec19BirthdaysArticles } from "./dec19/birthdaysArticles";
import { dec19CelebritiesArticles } from "./dec19/celebritiesArticles";
import { dec19DeathsArticles } from "./dec19/deathsArticles";

export const December19Data: DayData = {
  date: "December 19",
  headline: "Valley Forge Winter Quarters, A Christmas Carol, and Hong Kong's Declaration",
  events: [
    {
      id: "dec19_1",
      year: "1777",
      title: "Washington Leads Continental Army Into Valley Forge",
      imageLabel: "Washington Camps at Valley Forge",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/George_Washington_at_Valley_Forge.jpg/500px-George_Washington_at_Valley_Forge.jpg",
      featuredImage: {
        title: "Washington Camps at Valley Forge",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/George_Washington_at_Valley_Forge.jpg/500px-George_Washington_at_Valley_Forge.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Valley_Forge",
        credit: "Wikimedia Commons"
      },
      text: "General George Washington leads twelve thousand Continental soldiers into freezing winter quarters at Valley Forge in Pennsylvania after losing Philadelphia.\n[FEATURED_IMAGE]\nTitle: Washington Camps at Valley Forge\nImage URL: https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/George_Washington_at_Valley_Forge.jpg/500px-George_Washington_at_Valley_Forge.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Valley_Forge\n[/FEATURED_IMAGE]",
      article: dec19EventsArticles.dec19_1_valley_forge_1777
    },
    {
      id: "dec19_2",
      year: "1843",
      title: "Charles Dickens Publishes A Christmas Carol in London",
      text: "Author Charles Dickens publishes A Christmas Carol in London at his own expense, and Ebenezer Scrooge immediately reshapes Victorian holiday culture and charity.",
      article: dec19EventsArticles.dec19_2_christmas_carol_1843
    },
    {
      id: "dec19_3",
      year: "1984",
      title: "Britain and China Sign Sino-British Joint Declaration",
      text: "British Prime Minister Margaret Thatcher and Chinese Premier Zhao Ziyang sign the Sino-British Joint Declaration in Beijing setting Hong Kong's 1997 return to China.",
      article: dec19EventsArticles.dec19_3_sino_british_joint_declaration_1984
    },
    {
      id: "dec19_4",
      year: "1998",
      title: "United States House Impeaches President Bill Clinton",
      text: "Members of the United States House of Representatives vote largely along party lines to impeach President Bill Clinton on charges of perjury and obstruction of justice.",
      article: dec19EventsArticles.dec19_4_bill_clinton_impeachment_1998
    },
    {
      id: "dec19_5",
      year: "2007",
      title: "President Bush Signs Energy Independence and Security Act",
      text: "President George W. Bush signs the Energy Independence and Security Act into U.S. law to mandate higher car fuel economy and phase out old incandescent bulbs.",
      article: dec19EventsArticles.dec19_5_energy_independence_security_act_2007
    },
    {
      id: "dec19_6",
      year: "2012",
      title: "Park Geun-hye Elected South Korea's First Female President",
      text: "Saenuri leader Park Geun-hye defeats liberal rival Moon Jae-in in South Korea's presidential vote to become the republic's first woman elected to the presidency.",
      article: dec19EventsArticles.dec19_6_park_geun_hye_elected_2012
    }
  ],
  firstTimeEver: [
    {
      id: "dec19_fte_1",
      year: "1154",
      title: "Henry II Crowned England's First Plantagenet King",
      text: "Archbishop Theobald crowns Henry II and Queen Eleanor of Aquitaine inside Westminster Abbey as England greets its first Plantagenet monarch after bitter civil war.",
      article: dec19FirstTimeArticles.dec19_fte_1_henry_ii_coronation_1154
    },
    {
      id: "dec19_fte_2",
      year: "1776",
      title: "Thomas Paine Issues First American Crisis Essay",
      text: "Revolutionary pamphleteer Thomas Paine publishes the first American Crisis essay in Philadelphia and coins the famous cry These are the times that try men's souls.",
      article: dec19FirstTimeArticles.dec19_fte_2_thomas_paine_american_crisis_1776
    },
    {
      id: "dec19_fte_3",
      year: "1932",
      title: "BBC Empire Service Launches Global Shortwave Radio",
      text: "London engineers flip the switch on the BBC Empire Service from Daventry to launch the world's first continuous global shortwave radio network across continents.",
      article: dec19FirstTimeArticles.dec19_fte_3_bbc_empire_service_1932
    },
    {
      id: "dec19_fte_4",
      year: "1958",
      title: "Project SCORE Beams First Human Voice From Space",
      text: "Orbiting relay Project SCORE beams President Dwight Eisenhower's taped holiday peace greeting to Earth as humanity hears the first spoken human voice from space.",
      article: dec19FirstTimeArticles.dec19_fte_4_project_score_voice_from_space_1958
    },
    {
      id: "dec19_fte_5",
      year: "1990",
      title: "Bo Jackson Becomes First NFL and MLB All-Star",
      text: "Los Angeles Raiders star Bo Jackson wins selection to the AFC Pro Bowl roster as the first two-sport athlete ever named an All-Star in both NFL football and MLB baseball.",
      article: dec19FirstTimeArticles.dec19_fte_5_bo_jackson_pro_bowl_1990
    },
    {
      id: "dec19_fte_6",
      year: "2023",
      title: "Ontario Ruling Strikes Down Canada Citizenship Limit",
      text: "Ontario Superior Court Justice Jasmine Akbarali issues the Bjorkquist ruling overturning Canada's first-generation citizenship cutoff abroad for lost Canadians.",
      article: dec19FirstTimeArticles.dec19_fte_6_bjorkquist_canada_citizenship_2023
    }
  ],
  war: [
    {
      id: "dec19_war_1",
      year: "1675",
      title: "New England Militia Storms Narragansett Fort in Great Swamp Fight",
      text: "Colonial militia from Plymouth, Massachusetts, and Connecticut storm a frozen Narragansett palisade in Rhode Island during King Philip's War's bloodiest assault.",
      article: dec19WarArticles.dec19_war_1_great_swamp_fight_1675
    },
    {
      id: "dec19_war_2",
      year: "1793",
      title: "Napoleon Bonaparte's Artillery Recaptures Toulon",
      text: "Republican French troops directed by young artillery captain Napoleon Bonaparte storm Fort Mulgrave and recapture the Mediterranean port of Toulon from royalists.",
      article: dec19WarArticles.dec19_war_2_siege_of_toulon_1793
    },
    {
      id: "dec19_war_3",
      year: "1941",
      title: "Italian Naval Commandos Disable British Battleships at Alexandria",
      text: "Italian manned-torpedo commandos slip inside Alexandria harbor during pre-dawn darkness and cripple British battleships HMS Queen Elizabeth and HMS Valiant.",
      article: dec19WarArticles.dec19_war_3_raid_on_alexandria_1941
    },
    {
      id: "dec19_war_4",
      year: "1946",
      title: "Viet Minh Surprise Strikes Open First Indochina War",
      text: "Viet Minh fighters sabotage Hanoi's power plant and shell French garrisons across northern Vietnam to launch the First Indochina War for national independence.",
      article: dec19WarArticles.dec19_war_4_first_indochina_war_hanoi_1946
    },
    {
      id: "dec19_war_5",
      year: "1961",
      title: "Indian Forces Liberate Goa Ending Portuguese Colonial Rule",
      text: "Indian Army regiments accept Portuguese Governor General Vassalo e Silva's surrender in Panaji to conclude Operation Vijay and end four centuries of Lisbon rule.",
      article: dec19WarArticles.dec19_war_5_operation_vijay_goa_1961
    },
    {
      id: "dec19_war_6",
      year: "2025",
      title: "United States Launches Operation Hawkeye Strike Across Syria",
      text: "United States warplanes and artillery strike seventy Islamic State positions across central Syria under Operation Hawkeye Strike after deadly Palmyra attacks.",
      article: dec19WarArticles.dec19_war_6_operation_hawkeye_strike_2025
    }
  ],
  film: [
    {
      id: "dec19_film_1",
      year: "1971",
      title: "Stanley Kubrick Releases A Clockwork Orange in New York",
      text: "Stanley Kubrick's dystopian satire A Clockwork Orange premieres in New York theaters starring Malcolm McDowell as delinquent Alex DeLarge to fierce cultural debate.",
      article: dec19FilmArticles.dec19_film_1_clockwork_orange_1971
    },
    {
      id: "dec19_film_2",
      year: "1980",
      title: "Workplace Comedy 9 to 5 Opens Across North America",
      text: "Workplace farce 9 to 5 opens nationwide starring Jane Fonda, Lily Tomlin, and Dolly Parton as fed-up office secretaries turning the tables on a cruel boss.",
      article: dec19FilmArticles.dec19_film_2_nine_to_five_1980
    },
    {
      id: "dec19_film_3",
      year: "1997",
      title: "James Cameron's Epic Romance Titanic Debuts in US Cinemas",
      text: "James Cameron's historical drama Titanic sets sail across North American theaters starring Leonardo DiCaprio and Kate Winslet toward eleven Academy Award wins.",
      article: dec19FilmArticles.dec19_film_3_titanic_1997
    },
    {
      id: "dec19_film_4",
      year: "2001",
      title: "The Fellowship of the Ring Launches Lord of the Rings Trilogy",
      text: "Peter Jackson brings Middle-earth onto cinema screens worldwide with The Lord of the Rings: The Fellowship of the Ring starring Elijah Wood and Ian McKellen.",
      article: dec19FilmArticles.dec19_film_4_fellowship_of_the_ring_2001
    },
    {
      id: "dec19_film_5",
      year: "2014",
      title: "Contemporary Musical Film Annie Opens Starring Quvenzhane Wallis",
      text: "Columbia Pictures releases Will Gluck's contemporary musical Annie starring Quvenzhané Wallis, Jamie Foxx, and Cameron Diaz across holiday theaters worldwide.",
      article: dec19FilmArticles.dec19_film_5_annie_2014
    }
  ],
  crimes: [
    {
      id: "dec19_crime_1",
      year: "1956",
      title: "Police Arrest Sussex Doctor John Bodkin Adams for Murder",
      text: "Sussex detectives arrest coastal physician John Bodkin Adams on murder and fraud charges tied to elderly wealthy patients before a landmark 1957 Old Bailey trial.",
      article: dec19CrimesArticles.dec19_crime_1_john_bodkin_adams_1956
    },
    {
      id: "dec19_crime_2",
      year: "1983",
      title: "Thieves Steal Original Jules Rimet World Cup Trophy in Rio",
      text: "Burglars pry open a display cabinet inside Brazilian football headquarters in Rio de Janeiro and steal the solid-gold Jules Rimet World Cup trophy permanently.",
      article: dec19CrimesArticles.dec19_crime_2_jules_rimet_trophy_stolen_1983
    },
    {
      id: "dec19_crime_3",
      year: "2003",
      title: "Green River Killer Gary Ridgway Receives Forty-Eight Life Terms",
      text: "King County Judge Richard Jones sentences Green River Killer Gary Ridgway to forty-eight consecutive life terms without parole inside a packed Seattle courtroom.",
      article: dec19CrimesArticles.dec19_crime_3_gary_ridgway_sentenced_2003
    },
    {
      id: "dec19_crime_4",
      year: "2008",
      title: "Jury Convicts Former Procurement Chief David Safavian",
      text: "A federal jury in Washington convicts former White House procurement chief David Safavian on obstruction and false-statement charges tied to Jack Abramoff.",
      article: dec19CrimesArticles.dec19_crime_4_david_safavian_convicted_2008
    },
    {
      id: "dec19_crime_5",
      year: "2016",
      title: "Gunman Assassinates Russian Ambassador Andrei Karlov in Ankara",
      text: "Off-duty Turkish police officer Mevlüt Mert Altıntaş fatally shoots Russian Ambassador Andrei Karlov during a live televised art exhibition opening in Ankara.",
      article: dec19CrimesArticles.dec19_crime_5_andrei_karlov_assassinated_2016
    }
  ],
  music: [
    {
      id: "dec19_music_1",
      year: "1955",
      title: "Carl Perkins Records Rockabilly Hit Blue Suede Shoes at Sun",
      text: "Rockabilly pioneer Carl Perkins cuts his signature single \"Blue Suede Shoes\" inside Memphis's Sun Studio with Sam Phillips, igniting rock's first million-seller.",
      article: dec19MusicArticles.dec19_music_1_carl_perkins_blue_suede_shoes_1955
    },
    {
      id: "dec19_music_2",
      year: "1964",
      title: "The Supremes Reach Number One With Come See About Me",
      text: "Motown stars The Supremes climb to number one on the Billboard Hot 100 with \"Come See About Me,\" securing their third consecutive American chart-topper in 1964.",
      article: dec19MusicArticles.dec19_music_2_supremes_come_see_about_me_1964
    },
    {
      id: "dec19_music_3",
      year: "1981",
      title: "ABBA Tops UK Album Chart With Final Original LP The Visitors",
      text: "Swedish pop quartet ABBA reaches number one on the British Albums Chart with The Visitors, their mature eighth studio release reflecting adult heartache and tension.",
      article: dec19MusicArticles.dec19_music_3_abba_the_visitors_1981
    },
    {
      id: "dec19_music_4",
      year: "2000",
      title: "Snoop Dogg Releases Priority Records Album Tha Last Meal",
      text: "West Coast rap star Snoop Dogg releases his fifth studio album Tha Last Meal through No Limit and Priority Records alongside Dr. Dre production and hits.",
      article: dec19MusicArticles.dec19_music_4_snoop_dogg_tha_last_meal_2000
    },
    {
      id: "dec19_music_5",
      year: "2006",
      title: "Nas Releases Provocative Number-One Album Hip Hop Is Dead",
      text: "Queensbridge lyricist Nas releases his eighth studio album Hip Hop Is Dead through Def Jam, sparking fierce regional hip-hop debates while debuting at number one.",
      article: dec19MusicArticles.dec19_music_5_nas_hip_hop_is_dead_2006
    }
  ],
  sport: [
    {
      id: "dec19_sport_1",
      year: "1917",
      title: "National Hockey League Plays Inaugural Opening Night Games",
      text: "The newly founded National Hockey League drops the puck on its first opening night as Montreal Wanderers nip Toronto 10-9 and Montreal Canadiens defeat Ottawa 7-4.",
      article: dec19SportArticles.dec19_sport_1_first_nhl_games_1917
    },
    {
      id: "dec19_sport_2",
      year: "1948",
      title: "Philadelphia Eagles Win Blizzard Bowl for First NFL Title",
      text: "Steve Van Buren plunges through blinding snow in Philadelphia as the Eagles shut out the Chicago Cardinals 7-0 in the Blizzard Bowl to capture their first NFL title.",
      article: dec19SportArticles.dec19_sport_2_eagles_blizzard_bowl_1948
    },
    {
      id: "dec19_sport_3",
      year: "1987",
      title: "Bruins and Blues Score Fastest Two Goals in NHL History",
      text: "Ken Linseman and Doug Gilmour stun Boston Garden by scoring twice just two seconds apart in the third period to set an unmatched NHL fastest-goals standard.",
      article: dec19SportArticles.dec19_sport_3_linseman_gilmour_two_seconds_1987
    },
    {
      id: "dec19_sport_4",
      year: "2009",
      title: "Barcelona Beats Estudiantes for Historic Six-Trophy Sextuple",
      text: "Lionel Messi chests an extra-time winner in Abu Dhabi as FC Barcelona beats Estudiantes 2-1 to win the FIFA Club World Cup and complete an unmatched six-trophy year.",
      article: dec19SportArticles.dec19_sport_4_barcelona_club_world_cup_2009
    },
    {
      id: "dec19_sport_5",
      year: "2010",
      title: "DeSean Jackson Seals Miracle at New Meadowlands Comeback",
      text: "DeSean Jackson sprints sixty-five yards on a walk-off punt return as the Philadelphia Eagles erase a twenty-one-point fourth-quarter deficit to stun New York 38-31.",
      article: dec19SportArticles.dec19_sport_5_miracle_at_new_meadowlands_2010
    }
  ],
  birthdays: [
    {
      year: "1852 — 1931",
      name: "Albert A. Michelson",
      description: "First American science Nobel laureate whose precision interferometers measured light speed and disproved luminiferous aether.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Albert_Abraham_Michelson2.jpg/500px-Albert_Abraham_Michelson2.jpg",
      article: dec19BirthdaysArticles.dec19_bday_albert_michelson
    },
    {
      year: "1906 — 1982",
      name: "Leonid Brezhnev",
      description: "General Secretary of the Soviet Communist Party who led the USSR for eighteen years of arms treaties and Cold War stalemate.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Leonid_Brezhnev%2C_Staatshoofden%2C_portretten%2C_Bestanddeelnr_925-6564_%28cropped%29%282%29.jpg/500px-Leonid_Brezhnev%2C_Staatshoofden%2C_portretten%2C_Bestanddeelnr_925-6564_%28cropped%29%282%29.jpg",
      article: dec19BirthdaysArticles.dec19_bday_leonid_brezhnev
    },
    {
      year: "1910 — 1986",
      name: "Jean Genet",
      description: "French novelist and dramatist behind Our Lady of the Flowers, The Maids, and The Balcony.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/JeanGenet-HansKoechler1983-cropped.jpg/500px-JeanGenet-HansKoechler1983-cropped.jpg",
      article: dec19BirthdaysArticles.dec19_bday_jean_genet
    },
    {
      year: "1915 — 1963",
      name: "Édith Piaf",
      description: "Iconic French chanson singer whose heartfelt ballads La Vie en rose and Non, je ne regrette rien captivated global stages.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Piaf_Harcourt_1946_2.jpg/500px-Piaf_Harcourt_1946_2.jpg",
      article: dec19BirthdaysArticles.dec19_bday_edith_piaf
    },
    {
      year: "1924 — 2021",
      name: "Cicely Tyson",
      description: "Emmy, Tony, and Honorary Oscar-winning American actress praised for Sounder and The Autobiography of Miss Jane Pittman.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Cicely_Tyson_1973_%28cropped%29.jpg/500px-Cicely_Tyson_1973_%28cropped%29.jpg",
      article: dec19BirthdaysArticles.dec19_bday_cicely_tyson
    },
    {
      year: "1941 — 2016",
      name: "Maurice White",
      description: "Seven-time Grammy-winning songwriter, kalimba innovator, and founder of Earth, Wind & Fire.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Maurice_White_1982.jpg/500px-Maurice_White_1982.jpg",
      article: dec19BirthdaysArticles.dec19_bday_maurice_white
    }
  ],
  celebrities: [
    {
      year: "1963",
      name: "Jennifer Beals",
      description: "American actress acclaimed for Flashdance, Devil in a Blue Dress, and six seasons leading Showtime's The L Word.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Jennifer_Beals_at_GLAAD_Awards_cropped.jpg",
      article: dec19CelebritiesArticles.dec19_celeb_jennifer_beals
    },
    {
      year: "1966",
      name: "Alberto Tomba",
      description: "Italian three-time Olympic gold medalist and fifty-race World Cup champion alpine ski racer.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Alberto_Tomba_-_240422_185233.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Alberto_Tomba_-_240422_185233.jpg",
      article: dec19CelebritiesArticles.dec19_celeb_alberto_tomba
    },
    {
      year: "1969",
      name: "Richard Hammond",
      description: "British television broadcaster known worldwide for co-hosting BBC's Top Gear, The Grand Tour, and Brainiac.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Richard_Hammond_Driver_of_1961_Austin_Healey_3000_%2854847438701%29_%28cropped%29.jpg/500px-Richard_Hammond_Driver_of_1961_Austin_Healey_3000_%2854847438701%29_%28cropped%29.jpg",
      article: dec19CelebritiesArticles.dec19_celeb_richard_hammond
    },
    {
      year: "1972",
      name: "Alyssa Milano",
      description: "American actress, producer, and UNICEF ambassador famous for Who's the Boss?, Charmed, and sparking #MeToo awareness.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Alyssa_Milano_Is_This_Thing_On-64_%28cropped%29.jpg/500px-Alyssa_Milano_Is_This_Thing_On-64_%28cropped%29.jpg",
      article: dec19CelebritiesArticles.dec19_celeb_alyssa_milano
    },
    {
      year: "1980",
      name: "Jake Gyllenhaal",
      description: "BAFTA-winning and Oscar-nominated American actor celebrated for Donnie Darko, Brokeback Mountain, Zodiac, and Nightcrawler.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Jake_Gyllenhaal_2019_by_Glenn_Francis.jpg/500px-Jake_Gyllenhaal_2019_by_Glenn_Francis.jpg",
      article: dec19CelebritiesArticles.dec19_celeb_jake_gyllenhaal
    },
    {
      year: "1987",
      name: "Karim Benzema",
      description: "French striker who captured the 2022 Ballon d'Or and five UEFA Champions League titles with Real Madrid.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg/500px-Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg",
      article: dec19CelebritiesArticles.dec19_celeb_karim_benzema
    }
  ],
  deaths: [
    {
      year: "1681 — 1741",
      name: "Vitus Bering",
      description: "Danish-born Russian naval explorer who charted Kamchatka and Alaska waters before perishing on Bering Island.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Vitus_Bering_reconstruction.jpg/500px-Vitus_Bering_reconstruction.jpg",
      article: dec19DeathsArticles.dec19_death_vitus_bering
    },
    {
      year: "1818 — 1848",
      name: "Emily Brontë",
      description: "English novelist and poet whose solitary novel Wuthering Heights remains a Victorian literary peak.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Emily_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg/500px-Emily_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg",
      article: dec19DeathsArticles.dec19_death_emily_bronte
    },
    {
      year: "1775 — 1851",
      name: "J. M. W. Turner",
      description: "English Romantic painter of The Fighting Temeraire whose shimmering explorations of sea and sunlight anticipated Impressionism.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Turner_selfportrait_%28cropped%29.jpg/500px-Turner_selfportrait_%28cropped%29.jpg",
      article: dec19DeathsArticles.dec19_death_jmw_turner
    },
    {
      year: "1864 — 1915",
      name: "Alois Alzheimer",
      description: "German neuropathologist who first identified the brain plaques and tangles defining Alzheimer's disease.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Alois_Alzheimer_002.jpg/500px-Alois_Alzheimer_002.jpg",
      article: dec19DeathsArticles.dec19_death_alois_alzheimer
    },
    {
      year: "1868 — 1953",
      name: "Robert Andrews Millikan",
      description: "Nobel physicist who measured the elementary charge of the electron and guided Caltech's rise.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Millikan.jpg/500px-Millikan.jpg",
      article: dec19DeathsArticles.dec19_death_robert_millikan
    },
    {
      year: "1924 — 1996",
      name: "Marcello Mastroianni",
      description: "Beloved Italian screen star of La Dolce Vita, 8½, and Divorce Italian Style honored with three Oscar nominations.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Marcello_Mastroianni_02.jpg/500px-Marcello_Mastroianni_02.jpg",
      article: dec19DeathsArticles.dec19_death_marcello_mastroianni
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1681 — 1741",
      name: "Vitus Bering",
      description: "Danish-born Russian naval explorer who charted Kamchatka and Alaska waters before perishing on Bering Island.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Vitus_Bering_reconstruction.jpg/500px-Vitus_Bering_reconstruction.jpg",
      article: dec19DeathsArticles.dec19_death_vitus_bering
    },
    {
      year: "1818 — 1848",
      name: "Emily Brontë",
      description: "English novelist and poet whose solitary novel Wuthering Heights remains a Victorian literary peak.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Emily_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg/500px-Emily_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg",
      article: dec19DeathsArticles.dec19_death_emily_bronte
    },
    {
      year: "1775 — 1851",
      name: "J. M. W. Turner",
      description: "English Romantic painter of The Fighting Temeraire whose shimmering explorations of sea and sunlight anticipated Impressionism.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Turner_selfportrait_%28cropped%29.jpg/500px-Turner_selfportrait_%28cropped%29.jpg",
      article: dec19DeathsArticles.dec19_death_jmw_turner
    },
    {
      year: "1864 — 1915",
      name: "Alois Alzheimer",
      description: "German neuropathologist who first identified the brain plaques and tangles defining Alzheimer's disease.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Alois_Alzheimer_002.jpg/500px-Alois_Alzheimer_002.jpg",
      article: dec19DeathsArticles.dec19_death_alois_alzheimer
    },
    {
      year: "1868 — 1953",
      name: "Robert Andrews Millikan",
      description: "Nobel physicist who measured the elementary charge of the electron and guided Caltech's rise.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Millikan.jpg/500px-Millikan.jpg",
      article: dec19DeathsArticles.dec19_death_robert_millikan
    },
    {
      year: "1924 — 1996",
      name: "Marcello Mastroianni",
      description: "Beloved Italian screen star of La Dolce Vita, 8½, and Divorce Italian Style honored with three Oscar nominations.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Marcello_Mastroianni_02.jpg/500px-Marcello_Mastroianni_02.jpg",
      article: dec19DeathsArticles.dec19_death_marcello_mastroianni
    }
  ],
  recordsBroken: [
    {
      year: "1903",
      title: "Williamsburg Bridge Opens as Longest Suspension Span",
      text: "New York City opens the steel-tower Williamsburg Bridge across the East River with a sixteen-hundred-foot span, setting the global suspension bridge record."
    },
    {
      year: "1943",
      title: "Harry Lumley Becomes Youngest NHL Goaltender",
      text: "Canadian teenager Harry Lumley debuts in net for the Detroit Red Wings at seventeen years and thirty-eight days old, setting the NHL youth record."
    },
    {
      year: "1972",
      title: "Apollo 17 Sets Lunar Endurance and Sample Records",
      text: "Apollo 17 splashes down in the Pacific Ocean after spending seventy-five hours on the Moon and returning a record 243 pounds of lunar rocks."
    },
    {
      year: "2020",
      title: "Twenty One Pilots Earns Longest Music Video Guinness Record",
      text: "Rock duo Twenty One Pilots earns a Guinness World Record for the longest music video after their continuous fan livestream runs 4,264 hours."
    },
    {
      year: "2021",
      title: "Spider-Man: No Way Home Shatters December Box Office Record",
      text: "Superhero blockbuster Spider-Man: No Way Home closes its opening weekend with $260.1 million in North America, setting the all-time December debut record."
    }
  ],
  weddings: [
    {
      year: "1490",
      text: "Duchess Anne of Brittany marries future Holy Roman Emperor Maximilian I of Austria by proxy in Rennes to shield Breton autonomy."
    },
    {
      year: "1762",
      text: "Future Rhode Island Deputy Governor Jabez Bowen weds Sarah Brown during a colonial winter ceremony in Providence, Rhode Island."
    },
    {
      year: "1847",
      text: "Frontier missionary leader Erastus Snow enters into marriage with Elizabeth Rebecca Ashby during the early Utah settlement era."
    },
    {
      year: "1953",
      text: "Rising film actor Clint Eastwood exchanges wedding vows with Margaret Neville Johnson at Oneonta Congregational Church in South Pasadena."
    },
    {
      year: "2009",
      text: "Pop musician Kevin Jonas unites in marriage with stylist Danielle Deleasa during a snowy winter ceremony at Oheka Castle."
    }
  ],
  divorces: [
    {
      year: "2007",
      text: "Actor Dermot Mulroney finalizes divorce from fellow Oscar-nominated actress Catherine Keener in Los Angeles after seventeen years of marriage."
    },
    {
      year: "2017",
      text: "Desiree Williams files for divorce from popular internet broadcaster Steven Williams following their five-year marriage in Arkansas."
    },
    {
      year: "2018",
      text: "Television personality Audrina Patridge ends marriage to BMX athlete Corey Bohan when a California judge signs their dissolution judgment."
    },
    {
      year: "2019",
      text: "Country vocalist Natalie Maines dissolves marriage with television actor Adrian Pasdar after two years of formal divorce proceedings."
    },
    {
      year: "2024",
      text: "Actress Sara Gilbert divorces songwriter and producer Linda Perry in Los Angeles five years after their initial 2019 separation."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Emily Brontë",
        year: "1818 — 1848",
        description: "English novelist and poet behind Wuthering Heights.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Emily_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg/500px-Emily_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg",
        article: dec19DeathsArticles.dec19_death_emily_bronte
      },
      {
        name: "Jean Genet",
        year: "1910 — 1986",
        description: "French playwright and novelist of The Maids and The Balcony.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/JeanGenet-HansKoechler1983-cropped.jpg/500px-JeanGenet-HansKoechler1983-cropped.jpg",
        article: dec19BirthdaysArticles.dec19_bday_jean_genet
      }
    ],
    scientists: [
      {
        name: "Albert A. Michelson",
        year: "1852 — 1931",
        description: "Nobel physicist who measured light speed via optical interferometry.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Albert_Abraham_Michelson2.jpg/500px-Albert_Abraham_Michelson2.jpg",
        article: dec19BirthdaysArticles.dec19_bday_albert_michelson
      },
      {
        name: "Alois Alzheimer",
        year: "1864 — 1915",
        description: "German neuropathologist who identified brain plaques in dementia.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Alois_Alzheimer_002.jpg/500px-Alois_Alzheimer_002.jpg",
        article: dec19DeathsArticles.dec19_death_alois_alzheimer
      },
      {
        name: "Robert Andrews Millikan",
        year: "1868 — 1953",
        description: "Nobel physicist who measured elementary electron charge.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Millikan.jpg/500px-Millikan.jpg",
        article: dec19DeathsArticles.dec19_death_robert_millikan
      }
    ],
    revolutionaries: [
      {
        name: "Leonid Brezhnev",
        year: "1906 — 1982",
        description: "Soviet leader who presided over eighteen years of Cold War parity.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Leonid_Brezhnev%2C_Staatshoofden%2C_portretten%2C_Bestanddeelnr_925-6564_%28cropped%29%282%29.jpg/500px-Leonid_Brezhnev%2C_Staatshoofden%2C_portretten%2C_Bestanddeelnr_925-6564_%28cropped%29%282%29.jpg",
        article: dec19BirthdaysArticles.dec19_bday_leonid_brezhnev
      }
    ],
    kings: [],
    inventors: [],
    notable: [
      {
        name: "Vitus Bering",
        year: "1681 — 1741",
        description: "Danish-Russian explorer who mapped North Pacific waters and Alaska.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Vitus_Bering_reconstruction.jpg/500px-Vitus_Bering_reconstruction.jpg",
        article: dec19DeathsArticles.dec19_death_vitus_bering
      },
      {
        name: "J. M. W. Turner",
        year: "1775 — 1851",
        description: "English Romantic painter of light, storms, and industrial modernity.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Turner_selfportrait_%28cropped%29.jpg/500px-Turner_selfportrait_%28cropped%29.jpg",
        article: dec19DeathsArticles.dec19_death_jmw_turner
      },
      {
        name: "Édith Piaf",
        year: "1915 — 1963",
        description: "Beloved French chanson vocalist famed for La Vie en rose.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Piaf_Harcourt_1946_2.jpg/500px-Piaf_Harcourt_1946_2.jpg",
        article: dec19BirthdaysArticles.dec19_bday_edith_piaf
      },
      {
        name: "Cicely Tyson",
        year: "1924 — 2021",
        description: "Award-winning American actress of Sounder and Miss Jane Pittman.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Cicely_Tyson_1973_%28cropped%29.jpg/500px-Cicely_Tyson_1973_%28cropped%29.jpg",
        article: dec19BirthdaysArticles.dec19_bday_cicely_tyson
      },
      {
        name: "Maurice White",
        year: "1941 — 2016",
        description: "Founder and co-lead singer of Grammy-winning Earth, Wind & Fire.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Maurice_White_1982.jpg/500px-Maurice_White_1982.jpg",
        article: dec19BirthdaysArticles.dec19_bday_maurice_white
      },
      {
        name: "Marcello Mastroianni",
        year: "1924 — 1996",
        description: "Italian screen icon celebrated for La Dolce Vita and 8½.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Marcello_Mastroianni_02.jpg/500px-Marcello_Mastroianni_02.jpg",
        article: dec19DeathsArticles.dec19_death_marcello_mastroianni
      }
    ]
  },
  quote: {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  quotes: [
    {
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill"
    },
    {
      text: "Well done is better than well said.",
      author: "Benjamin Franklin"
    },
    {
      text: "Do what you can, with what you have, where you are.",
      author: "Theodore Roosevelt"
    },
    {
      text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
      author: "Ralph Waldo Emerson"
    }
  ],
  trending: [
    "Valley Forge",
    "A Christmas Carol",
    "Titanic 1997",
    "Édith Piaf",
    "Jake Gyllenhaal"
  ],
  didYouKnow: {
    year: "1828",
    text: "South Carolina lawmakers order the printing of a fiery tariff protest arguing states may reject federal laws, unaware its anonymous author is sitting Vice President John C. Calhoun secretly rebelling against President John Quincy Adams's trade policy."
  },
  funFact: {
    year: "1900",
    text: "Australia's newly appointed Governor-General Lord Hopetoun accidentally invites New South Wales Premier William Lyne instead of federation hero Edmund Barton to form the country's first national cabinet. Embarrassed politicians reject Lyne, forcing Hopetoun to summon Barton instead."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1852 — 1931",
        name: "Albert A. Michelson",
        description: "Nobel physicist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Albert_Abraham_Michelson2.jpg/500px-Albert_Abraham_Michelson2.jpg",
        article: dec19BirthdaysArticles.dec19_bday_albert_michelson
      },
      {
        year: "1906 — 1982",
        name: "Leonid Brezhnev",
        description: "Soviet General Secretary",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Leonid_Brezhnev%2C_Staatshoofden%2C_portretten%2C_Bestanddeelnr_925-6564_%28cropped%29%282%29.jpg/500px-Leonid_Brezhnev%2C_Staatshoofden%2C_portretten%2C_Bestanddeelnr_925-6564_%28cropped%29%282%29.jpg",
        article: dec19BirthdaysArticles.dec19_bday_leonid_brezhnev
      },
      {
        year: "1910 — 1986",
        name: "Jean Genet",
        description: "French playwright",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/JeanGenet-HansKoechler1983-cropped.jpg/500px-JeanGenet-HansKoechler1983-cropped.jpg",
        article: dec19BirthdaysArticles.dec19_bday_jean_genet
      },
      {
        year: "1915 — 1963",
        name: "Édith Piaf",
        description: "French chanson singer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Piaf_Harcourt_1946_2.jpg/500px-Piaf_Harcourt_1946_2.jpg",
        article: dec19BirthdaysArticles.dec19_bday_edith_piaf
      },
      {
        year: "1924 — 2021",
        name: "Cicely Tyson",
        description: "American actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Cicely_Tyson_1973_%28cropped%29.jpg/500px-Cicely_Tyson_1973_%28cropped%29.jpg",
        article: dec19BirthdaysArticles.dec19_bday_cicely_tyson
      },
      {
        year: "1941 — 2016",
        name: "Maurice White",
        description: "Earth, Wind & Fire founder",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Maurice_White_1982.jpg/500px-Maurice_White_1982.jpg",
        article: dec19BirthdaysArticles.dec19_bday_maurice_white
      }
    ],
    historicalFact: {
      text: "Three small wooden English ships, Susan Constant, Godspeed, and Discovery, sail down the Thames carrying settlers across the Atlantic to found Jamestown, Virginia.",
      year: "1606"
    },
    todaysStars: [
      {
        year: "1963",
        name: "Jennifer Beals",
        description: "American actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Jennifer_Beals_at_GLAAD_Awards_cropped.jpg",
        article: dec19CelebritiesArticles.dec19_celeb_jennifer_beals
      },
      {
        year: "1966",
        name: "Alberto Tomba",
        description: "Italian alpine skier",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Alberto_Tomba_-_240422_185233.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Alberto_Tomba_-_240422_185233.jpg",
        article: dec19CelebritiesArticles.dec19_celeb_alberto_tomba
      },
      {
        year: "1969",
        name: "Richard Hammond",
        description: "British presenter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Richard_Hammond_Driver_of_1961_Austin_Healey_3000_%2854847438701%29_%28cropped%29.jpg/500px-Richard_Hammond_Driver_of_1961_Austin_Healey_3000_%2854847438701%29_%28cropped%29.jpg",
        article: dec19CelebritiesArticles.dec19_celeb_richard_hammond
      },
      {
        year: "1972",
        name: "Alyssa Milano",
        description: "American actress and activist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Alyssa_Milano_Is_This_Thing_On-64_%28cropped%29.jpg/500px-Alyssa_Milano_Is_This_Thing_On-64_%28cropped%29.jpg",
        article: dec19CelebritiesArticles.dec19_celeb_alyssa_milano
      },
      {
        year: "1980",
        name: "Jake Gyllenhaal",
        description: "American actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Jake_Gyllenhaal_2019_by_Glenn_Francis.jpg/500px-Jake_Gyllenhaal_2019_by_Glenn_Francis.jpg",
        article: dec19CelebritiesArticles.dec19_celeb_jake_gyllenhaal
      },
      {
        year: "1987",
        name: "Karim Benzema",
        description: "French footballer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg/500px-Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg",
        article: dec19CelebritiesArticles.dec19_celeb_karim_benzema
      }
    ],
    inventionArchive: [
      {
        year: "1863",
        text: "British inventor Frederick Walton invents linoleum flooring in London by pressing oxidized linseed oil and cork dust onto durable jute canvas backing."
      },
      {
        year: "1871",
        text: "Inventor Albert L. Jones introduces single-sided corrugated packing paper in New York to cushion delicate glass lamp chimneys and bottles during transit."
      },
      {
        year: "1908",
        text: "French aviation pioneers open Port-Aviation outside Paris as the world's first purpose-built aerodrome featuring grandstands, wooden hangars, and flying tracks."
      },
      {
        year: "1974",
        text: "Engineer Ed Roberts designs the MITS Altair 8800 microcomputer kit unveiled on Popular Electronics newsstands, launching personal desktop computing among hobbyists."
      },
      {
        year: "1999",
        text: "Space agency NASA launches Space Shuttle Discovery on mission STS-103 from Florida to replace failing gyroscopes aboard the Hubble Space Telescope."
      },
      {
        year: "2013",
        text: "European Space Agency engineers demonstrate precision astrometry readiness as the Gaia observatory lifts off aboard a Soyuz rocket to chart one billion stars."
      }
    ],
    historicalRecords: [
      {
        year: "1903",
        text: "New York City opens the steel-tower Williamsburg Bridge across the East River with a sixteen-hundred-foot span, setting the global suspension bridge record."
      },
      {
        year: "1943",
        text: "Canadian teenager Harry Lumley debuts in net for the Detroit Red Wings at seventeen years and thirty-eight days old, setting the NHL youth record."
      },
      {
        year: "1972",
        text: "Apollo 17 splashes down in the Pacific Ocean after spending seventy-five hours on the Moon and returning a record 243 pounds of lunar rocks."
      },
      {
        year: "2020",
        text: "Rock duo Twenty One Pilots earns a Guinness World Record for the longest music video after their continuous fan livestream runs 4,264 hours."
      },
      {
        year: "2021",
        text: "Blockbuster superhero film Spider-Man: No Way Home closes its opening weekend with $260.1 million in North America, setting the all-time December debut record."
      }
    ]
  }
};
