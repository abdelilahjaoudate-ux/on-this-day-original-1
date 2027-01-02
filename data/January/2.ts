import { DayData } from "../../types";
import { jan2EventsArticles } from "./jan2/eventsArticles";
import { jan2FirstTimeArticles } from "./jan2/firstTimeArticles";
import { jan2WarArticles } from "./jan2/warArticles";
import { jan2FilmArticles } from "./jan2/filmArticles";
import { jan2CrimesArticles } from "./jan2/crimesArticles";
import { jan2MusicArticles } from "./jan2/musicArticles";
import { jan2SportArticles } from "./jan2/sportArticles";
import { jan2BirthdaysArticles } from "./jan2/birthdaysArticles";
import { jan2CelebritiesArticles } from "./jan2/celebritiesArticles";
import { jan2DeathsArticles } from "./jan2/deathsArticles";

export const January2Data: DayData = {
  date: "January 2",
  headline: "Surrender of Granada, Robot Coined in R.U.R., and Port Arthur Falls",
  events: [
    {
      id: "jan2_1",
      year: "1492",
      title: "Emir Muhammad XII Surrenders Granada Ending Nearly Eight Centuries of Iberian Islamic Rule",
      imageLabel: "Surrender of Granada Ends Reconquista",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Capilla_Real_de_Granada._Portada_norte.jpg",
      featuredImage: {
        title: "Surrender of Granada Ends Reconquista",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Capilla_Real_de_Granada._Portada_norte.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Granada_War",
        credit: "Wikimedia Commons"
      },
      text: "Emir Muhammad XII surrenders the Emirate of Granada to Ferdinand II and Isabella I and brings nearly eight centuries of Muslim rule in Iberia to a decisive close.\n[FEATURED_IMAGE]\nTitle: Surrender of Granada Ends Reconquista\nURL: https://upload.wikimedia.org/wikipedia/commons/a/a1/Capilla_Real_de_Granada._Portada_norte.jpg\nCaption: The Royal Chapel of Granada, burial monument of Ferdinand II and Isabella I, commemorating the January 2, 1492 surrender of Granada.\n[/FEATURED_IMAGE]",
      article: jan2EventsArticles.jan2_1_granada_surrender_reconquista_1492
    },
    {
      id: "jan2_2",
      year: "1776",
      title: "Empress Maria Theresa Abolishes Judicial Torture Across Austrian and Bohemian Crown Lands",
      text: "Empress Maria Theresa amends the Habsburg criminal code to abolish judicial torture across Austria and Bohemia after fierce legal advocacy by Joseph von Sonnenfels.",
      article: jan2EventsArticles.jan2_2_maria_theresa_abolishes_torture_1776
    },
    {
      id: "jan2_3",
      year: "1788",
      title: "Georgia Convention Votes Unanimously to Ratify the New United States Constitution",
      text: "Delegates in Augusta vote unanimously for Georgia to ratify the United States Constitution and make their state the fourth member to enter the newly formed federal union.",
      article: jan2EventsArticles.jan2_3_georgia_ratifies_constitution_1788
    },
    {
      id: "jan2_4",
      year: "1954",
      title: "India Institutes Bharat Ratna and Padma Vibhushan Civilian State Honors",
      text: "India establishes its highest civilian honors, the Bharat Ratna and the Padma Vibhushan, to recognize citizens for exceptional national and public service across fields.",
      article: jan2EventsArticles.jan2_4_india_bharat_ratna_padma_awards_1954
    },
    {
      id: "jan2_5",
      year: "2006",
      title: "Sago Mine Methane Blast Traps Thirteen Coal Miners Across West Virginia Shift",
      text: "An underground coal mine explosion traps thirteen workers inside Sago Mine in West Virginia and claims twelve lives in a disaster that spurs national safety legislation.",
      article: jan2EventsArticles.jan2_5_sago_mine_explosion_west_virginia_2006
    },
    {
      id: "jan2_6",
      year: "2022",
      title: "Sharp Liquefied Gas Price Hikes Trigger Nationwide Protests Across Western Kazakhstan",
      text: "Sharp fuel price hikes spark mass demonstrations across Kazakhstan and ignite nationwide protests that force cabinet resignations and leave more than two hundred dead.",
      article: jan2EventsArticles.jan2_6_kazakhstan_fuel_protests_crisis_2022
    }
  ],
  firstTimeEver: [
    {
      id: "jan2_fte_1",
      year: "533",
      title: "Roman Priest Mercurius Becomes Pope John II Adopting First Papal Regnal Name",
      text: "Priest Mercurius becomes Pope John II in Rome and enters church history as the first Catholic pontiff recorded to adopt a new regnal name upon his papal election.",
      article: jan2FirstTimeArticles.jan2_fte_1_pope_john_ii_regnal_name_533
    },
    {
      id: "jan2_fte_2",
      year: "1921",
      title: "Karel Capek Premieres Science Fiction Play RUR Introducing the Word Robot",
      text: "Playwright Karel Čapek premieres his science fiction drama R.U.R. in Hradec Králové and introduces the newly coined word robot to theatergoers for the very first time.",
      article: jan2FirstTimeArticles.jan2_fte_2_karel_capek_rur_robot_premiere_1921
    },
    {
      id: "jan2_fte_3",
      year: "1949",
      title: "Luis Munoz Marin Takes Oath as First Democratically Elected Governor of Puerto Rico",
      text: "Luis Muñoz Marín takes the oath of office in San Juan as the first democratically elected governor of Puerto Rico after sweeping the island's inaugural popular election.",
      article: jan2FirstTimeArticles.jan2_fte_3_luis_munoz_marin_puerto_rico_governor_1949
    },
    {
      id: "jan2_fte_4",
      year: "1991",
      title: "Sharon Pratt Dixon Becomes First Black Woman Governing a Major American City",
      text: "Sharon Pratt Dixon takes the oath of office as mayor of Washington, D.C., to become the first African American woman to serve as chief executive of a major American city.",
      article: jan2FirstTimeArticles.jan2_fte_4_sharon_pratt_dixon_dc_mayor_1991
    },
    {
      id: "jan2_fte_5",
      year: "2018",
      title: "Ant Financial and MoneyGram Scrap Merger Under National Security Review Rejection",
      text: "Financial firms Ant Financial and MoneyGram scrap a $1.2 billion merger after United States security reviewers reject a major Chinese fintech buyout for the first time.",
      article: jan2FirstTimeArticles.jan2_fte_5_ant_financial_moneygram_blocked_2018
    },
    {
      id: "jan2_fte_6",
      year: "2025",
      title: "Turkish Naval Shipyards Cut First Steel for Indigenous Aircraft Carrier and Submarine",
      text: "Shipyards in Turkey cut steel simultaneously for the nation's first domestically built aircraft carrier MUGEM and first indigenous submarine program named MILDEN.",
      article: jan2FirstTimeArticles.jan2_fte_6_turkey_mugem_milden_shipbuilding_2025
    }
  ],
  war: [
    {
      id: "jan2_war_1",
      year: "69",
      title: "Roman Legions in Germania Superior Proclaim Vitellius Rival Emperor Against Galba",
      text: "Legions stationed in Germania Superior refuse loyalty oaths to Emperor Galba and proclaim their provincial commander Vitellius as rival ruler of the Roman Empire.",
      article: jan2WarArticles.jan2_war_1_vitellius_mutiny_germania_69
    },
    {
      id: "jan2_war_2",
      year: "1777",
      title: "George Washington Repulses Cornwallis Forces Along Frozen Assunpink Creek",
      text: "Continental soldiers under General George Washington repulse forces led by Charles Cornwallis at the Battle of the Assunpink Creek near Trenton in New Jersey.",
      article: jan2WarArticles.jan2_war_2_battle_assunpink_creek_trenton_1777
    },
    {
      id: "jan2_war_3",
      year: "1865",
      title: "Brazilian and Colorado Forces Storm Paysandu Ending Heroic Month Long Uruguayan Siege",
      text: "Allied troops from Brazil and the Colorado Party capture the river port of Paysandú after a fierce siege to break Uruguayan government defenses on the Uruguay River.",
      article: jan2WarArticles.jan2_war_3_siege_of_paysandu_uruguay_1865
    },
    {
      id: "jan2_war_4",
      year: "1905",
      title: "Russian Commander Anatoly Stessel Surrenders Besieged Port Arthur to Japanese Forces",
      text: "Commander Anatoly Stessel surrenders the fortified naval base of Port Arthur to besieging Japanese forces under General Nogi Maresuke across southern Manchuria.",
      article: jan2WarArticles.jan2_war_4_surrender_of_port_arthur_1905
    },
    {
      id: "jan2_war_5",
      year: "2009",
      title: "Sri Lankan Army Captures Rebel Political Capital Kilinochchi From Tamil Tigers",
      text: "Government troops capture the rebel political capital of Kilinochchi from Tamil Tiger fighters during a decisive northern offensive in Sri Lanka's long civil war.",
      article: jan2WarArticles.jan2_war_5_sri_lanka_captures_kilinochchi_2009
    },
    {
      id: "jan2_war_6",
      year: "2024",
      title: "Russia Launches Massive Dawn Missile and Drone Barrages Against Kyiv and Kharkiv",
      text: "Moscow launches ninety-nine missiles and thirty-five strike drones in coordinated dawn barrages against residential buildings and energy grids in Kyiv and Kharkiv.",
      article: jan2WarArticles.jan2_war_6_kyiv_kharkiv_missile_drone_barrage_2024
    }
  ],
  film: [
    {
      id: "jan2_film_1",
      year: "1931",
      title: "Walt Disney Studios Releases Mickey Mouse Cartoon Short The Birthday Party",
      text: "Walt Disney Studios releases the animated short The Birthday Party as the twenty-fifth Mickey Mouse cartoon in a lively musical comedy built around a surprise party.",
      article: jan2FilmArticles.jan2_film_1_mickey_mouse_birthday_party_1931
    },
    {
      id: "jan2_film_2",
      year: "1995",
      title: "CBS Premieres Comedy Series Cybill Starring Cybill Shepherd in Hollywood",
      text: "CBS premieres the sitcom Cybill with Cybill Shepherd portraying a struggling Hollywood actress who navigates stalled auditions and chaotic family life in Los Angeles.",
      article: jan2FilmArticles.jan2_film_2_cybill_cbs_sitcom_premiere_1995
    },
    {
      id: "jan2_film_3",
      year: "1996",
      title: "BBC One Debuts Sci Fi Series The Demon Headmaster Starring Terrence Hardiman",
      text: "BBC One debuts the children's sci-fi series The Demon Headmaster with Terrence Hardiman as a sinister school principal who uses hypnosis to control his young pupils.",
      article: jan2FilmArticles.jan2_film_3_the_demon_headmaster_bbc_premiere_1996
    },
    {
      id: "jan2_film_4",
      year: "2007",
      title: "FX Launches Celebrity Tabloid Drama Dirt Starring Courteney Cox in Los Angeles",
      text: "FX launches the drama series Dirt starring Courteney Cox as an ambitious tabloid editor who navigates ruthless celebrity scandals and paparazzi rivalries in Los Angeles.",
      article: jan2FilmArticles.jan2_film_4_dirt_fx_drama_courteney_cox_2007
    },
    {
      id: "jan2_film_5",
      year: "2020",
      title: "Fox Premieres Police Drama Deputy Starring Stephen Dorff as Unexpected Sheriff",
      text: "Fox premieres the crime drama Deputy starring Stephen Dorff as a veteran lawman unexpectedly appointed interim sheriff to run the Los Angeles County Sheriff's Department.",
      article: jan2FilmArticles.jan2_film_5_deputy_fox_stephen_dorff_2020
    }
  ],
  crimes: [
    {
      id: "jan2_crime_1",
      year: "1935",
      title: "Bruno Richard Hauptmann Stands Trial in Flemington Over Lindbergh Baby Murder",
      text: "Accused kidnapper Bruno Richard Hauptmann goes on trial in Flemington, New Jersey, for abducting and murdering aviator Charles Lindbergh's infant son from his crib.",
      article: jan2CrimesArticles.jan2_crime_1_hauptmann_lindbergh_trial_opens_1935
    },
    {
      id: "jan2_crime_2",
      year: "1975",
      title: "Station Bombing Fatally Wounds Indian Railway Minister Lalit Narayan Mishra in Bihar",
      text: "Bombers strike Indian Railway Minister Lalit Narayan Mishra during a station ceremony at Samastipur in Bihar and fatally wound the senior federal cabinet official.",
      article: jan2CrimesArticles.jan2_crime_2_lalit_narayan_mishra_bombing_1975
    },
    {
      id: "jan2_crime_3",
      year: "1978",
      title: "Pakistani Paramilitary Forces Open Fire on Striking Multan Textile Mill Workers",
      text: "Armed paramilitary troops open fire on striking industrial workers at Multan Colony Textile Mills in Pakistan and kill dozens during a wage dispute under martial law.",
      article: jan2CrimesArticles.jan2_crime_3_multan_colony_textile_mills_1978
    },
    {
      id: "jan2_crime_4",
      year: "2003",
      title: "Federal Agents Arrest Chicago Student for Leaking Confidential DirecTV Smart Card Designs",
      text: "Federal agents arrest nineteen-year-old student Igor Serebryany in Los Angeles for stealing and leaking confidential encryption designs for DirecTV smart cards online.",
      article: jan2CrimesArticles.jan2_crime_4_igor_serebryany_directv_theft_2003
    },
    {
      id: "jan2_crime_5",
      year: "2016",
      title: "Gunmen Assassinate Newly Sworn Mayor Gisela Mota Inside Her Morelos Family Home",
      text: "Masked gunmen assassinate newly inaugurated Temixco mayor Gisela Mota Ocampo at her home in Morelos shortly after she takes office with a pledge against local cartels.",
      article: jan2CrimesArticles.jan2_crime_5_gisela_mota_ocampo_assassination_2016
    }
  ],
  music: [
    {
      id: "jan2_music_1",
      year: "1843",
      title: "Richard Wagner Conducts World Premiere of Opera Der Fliegende Hollander in Dresden",
      text: "Composer Richard Wagner conducts the world premiere of his romantic opera Der fliegende Holländer at Dresden's Royal Court Theatre in an acclaimed dramatic debut.",
      article: jan2MusicArticles.jan2_music_1_wagner_flying_dutchman_premiere_1843
    },
    {
      id: "jan2_music_2",
      year: "1965",
      title: "Offshore Pirate Station Radio Veronica Launches Inaugural Dutch Top Forty Chart",
      text: "Offshore radio station Radio Veronica broadcasts the first Dutch Top 40 chart from the North Sea and places the Beatles hit single I Feel Fine in the inaugural top spot.",
      article: jan2MusicArticles.jan2_music_2_radio_veronica_dutch_top_40_1965
    },
    {
      id: "jan2_music_3",
      year: "1971",
      title: "George Harrison Triple Album All Things Must Pass Tops American Billboard Chart",
      text: "Former Beatle George Harrison begins a seven-week run atop the Billboard Top LPs chart in the United States with his acclaimed triple studio album All Things Must Pass.",
      article: jan2MusicArticles.jan2_music_3_george_harrison_all_things_must_pass_1971
    },
    {
      id: "jan2_music_4",
      year: "2010",
      title: "Pop Artist Kesha Captures First Billboard Hot Hundred Number One With Tik Tok",
      text: "Pop singer Kesha reaches number one on the Billboard Hot 100 singles chart for the first time with her electropop debut hit Tik Tok to start a nine-week chart streak.",
      article: jan2MusicArticles.jan2_music_4_kesha_tik_tok_hot_100_2010
    },
    {
      id: "jan2_music_5",
      year: "2017",
      title: "Pioneering K Pop Trio SES Celebrates Twenty Years Releasing Reunion Album Remember",
      text: "Pioneering K-pop girl group S.E.S. releases their reunion studio album Remember through SM Entertainment to celebrate the popular vocal trio's twentieth musical anniversary.",
      article: jan2MusicArticles.jan2_music_5_ses_reunion_album_remember_2017
    }
  ],
  sport: [
    {
      id: "jan2_sport_1",
      year: "1980",
      title: "Gordie Howe Skates for Hartford Whalers Spanning Five Separate Hockey Decades",
      text: "Veteran forward Gordie Howe skates for the Hartford Whalers in a three-to-three tie with Edmonton to become the first NHL athlete to compete across five distinct decades.",
      article: jan2SportArticles.jan2_sport_1_gordie_howe_five_decades_nhl_1980
    },
    {
      id: "jan2_sport_2",
      year: "1982",
      title: "San Diego Chargers Outlast Miami Dolphins in Overtime Classic Epic in Miami",
      text: "San Diego Chargers outlast the Miami Dolphins 41 to 38 in overtime after four hours of humid NFL playoff drama in South Florida forever remembered as the Epic in Miami.",
      article: jan2SportArticles.jan2_sport_2_chargers_dolphins_epic_in_miami_1982
    },
    {
      id: "jan2_sport_3",
      year: "1986",
      title: "Islanders Star Mike Bossy Scores Five Hundredth NHL Goal Against Boston Bruins",
      text: "New York Islanders winger Mike Bossy scores his five-hundredth NHL goal in a seven-to-five comeback win over Boston to reach the mark faster than anyone before.",
      article: jan2SportArticles.jan2_sport_3_mike_bossy_500th_nhl_goal_1986
    },
    {
      id: "jan2_sport_4",
      year: "2012",
      title: "Oklahoma State Edges Stanford in Overtime Drama to Claim First Fiesta Bowl Crown",
      text: "Oklahoma State Cowboys defeat the Stanford Cardinal 41 to 38 in overtime on a dramatic field goal to capture the program's first Fiesta Bowl title in Glendale, Arizona.",
      article: jan2SportArticles.jan2_sport_4_oklahoma_state_stanford_fiesta_bowl_2012
    },
    {
      id: "jan2_sport_5",
      year: "2023",
      title: "Tulane Green Wave Rally Scoring Sixteen Late Points to Stun USC in Cotton Bowl",
      text: "Tulane Green Wave score sixteen points in the final four minutes to stun the USC Trojans 46 to 45 in a wild Cotton Bowl Classic victory at AT&T Stadium in Arlington.",
      article: jan2SportArticles.jan2_sport_5_tulane_usc_cotton_bowl_comeback_2023
    }
  ],
  birthdays: [
    {
      year: "1727 - 1759",
      name: "James Wolfe",
      description: "British Army Major General who commanded the 1759 Battle of the Plains of Abraham victory capturing Quebec.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/James_Wolfe.jpeg/500px-James_Wolfe.jpeg",
      article: jan2BirthdaysArticles.jan2_bday_james_wolfe
    },
    {
      year: "1822 - 1888",
      name: "Rudolf Clausius",
      description: "German physicist who formulated the second law of thermodynamics and introduced the entropy concept.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Rudolf_Clausius_01.jpg/500px-Rudolf_Clausius_01.jpg",
      article: jan2BirthdaysArticles.jan2_bday_rudolf_clausius
    },
    {
      year: "1873 - 1897",
      name: "Thérèse of Lisieux",
      description: "French Discalced Carmelite nun whose spiritual autobiography Story of a Soul inspired millions worldwide.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Teresa-de-Lisieux.jpg/500px-Teresa-de-Lisieux.jpg",
      article: jan2BirthdaysArticles.jan2_bday_therese_of_lisieux
    },
    {
      year: "1903 - 2022",
      name: "Kane Tanaka",
      description: "Japanese supercentenarian verified as the world's oldest living person and second-oldest human ever documented.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Supercentenarian-Kane-Tanaka-c1923-%28cropped%29.jpg/500px-Supercentenarian-Kane-Tanaka-c1923-%28cropped%29.jpg",
      article: jan2BirthdaysArticles.jan2_bday_kane_tanaka
    },
    {
      year: "1909 - 1998",
      name: "Barry Goldwater",
      description: "Longtime Arizona U.S. Senator whose 1964 presidential run forged modern American conservatism.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Senator_Goldwater_1960.jpg/500px-Senator_Goldwater_1960.jpg",
      article: jan2BirthdaysArticles.jan2_bday_barry_goldwater
    },
    {
      year: "1920 - 1992",
      name: "Isaac Asimov",
      description: "Biochemist and prolific writer behind the Foundation series and Three Laws of Robotics.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Isaac.Asimov01.jpg/500px-Isaac.Asimov01.jpg",
      article: jan2BirthdaysArticles.jan2_bday_isaac_asimov
    }
  ],
  celebrities: [
    {
      year: "1961",
      name: "Todd Haynes",
      description: "Acclaimed independent filmmaker behind Safe, Far from Heaven, I'm Not There, and Carol.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Todd_Haynes_MFF_2023.jpg/500px-Todd_Haynes_MFF_2023.jpg",
      article: jan2CelebritiesArticles.jan2_celeb_todd_haynes
    },
    {
      year: "1968",
      name: "Cuba Gooding Jr.",
      description: "Oscar-winning American actor celebrated for Boyz n the Hood, Jerry Maguire, and Men of Honor.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Cuba_Gooding_Jr_2022_%28cropped%29.jpg/500px-Cuba_Gooding_Jr_2022_%28cropped%29.jpg",
      article: jan2CelebritiesArticles.jan2_celeb_cuba_gooding_jr
    },
    {
      year: "1969",
      name: "Christy Turlington",
      description: "Supermodel icon of 1990s fashion and founder of global maternal health nonprofit Every Mother Counts.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Christy_Turlington_and_Edward_Burns_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Christy_Turlington_and_Edward_Burns_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg",
      article: jan2CelebritiesArticles.jan2_celeb_christy_turlington
    },
    {
      year: "1971",
      name: "Taye Diggs",
      description: "Broadway Rent original cast standout and screen star of The Best Man alongside Private Practice.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Taye_Diggs_at_the_Alza_Film_Festival.jpg/500px-Taye_Diggs_at_the_Alza_Film_Festival.jpg",
      article: jan2CelebritiesArticles.jan2_celeb_taye_diggs
    },
    {
      year: "1976",
      name: "Paz Vega",
      description: "Goya-winning Spanish actress celebrated for Sex and Lucia, Talk to Her, Spanglish, and Rita.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Premios_Goya_2020_-_Paz_Vega_%28cropped%29.jpg/500px-Premios_Goya_2020_-_Paz_Vega_%28cropped%29.jpg",
      article: jan2CelebritiesArticles.jan2_celeb_paz_vega
    },
    {
      year: "1983",
      name: "Kate Bosworth",
      description: "American actress known for Blue Crush, Superman Returns, 21, and Still Alice.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Kate_Bosworth_Deauville_2011.jpg/500px-Kate_Bosworth_Deauville_2011.jpg",
      article: jan2CelebritiesArticles.jan2_celeb_kate_bosworth
    }
  ],
  deaths: [
    {
      year: "1801 - 1892",
      name: "George Biddell Airy",
      description: "British Astronomer Royal who modernized Greenwich Observatory and anchored the Prime Meridian line.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/George_Biddell_Airy_1891.jpg/500px-George_Biddell_Airy_1891.jpg",
      article: jan2DeathsArticles.jan2_death_george_biddell_airy
    },
    {
      year: "1821 - 1904",
      name: "James Longstreet",
      description: "Senior Confederate corps general under Robert E. Lee who became a postwar Republican diplomat.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Lt._Gen._Jas._Longstreet_LCCN2014646254_%28cropped%29.jpg/500px-Lt._Gen._Jas._Longstreet_LCCN2014646254_%28cropped%29.jpg",
      article: jan2DeathsArticles.jan2_death_james_longstreet
    },
    {
      year: "1881 - 1953",
      name: "Guccio Gucci",
      description: "Florentine leather craftsman who founded the luxury House of Gucci in 1921.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Guccio_Gucci_c.1940.JPG/500px-Guccio_Gucci_c.1940.JPG",
      article: jan2DeathsArticles.jan2_death_guccio_gucci
    },
    {
      year: "1904 - 1963",
      name: "Dick Powell",
      description: "Hollywood musical crooner who reinvented himself as noir detective Philip Marlowe and founded Four Star TV.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Dick_Powell_%22The_Dick_Powell_Show%22_%281961_NBC_press_photo%29.jpg/500px-Dick_Powell_%22The_Dick_Powell_Show%22_%281961_NBC_press_photo%29.jpg",
      article: jan2DeathsArticles.jan2_death_dick_powell
    },
    {
      year: "1946 - 2011",
      name: "Pete Postlethwaite",
      description: "Oscar-nominated English actor hailed for In the Name of the Father, The Usual Suspects, and Brassed Off.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Pete_Postlethwaite_cropped.jpg",
      article: jan2DeathsArticles.jan2_death_pete_postlethwaite
    },
    {
      year: "1921 - 2025",
      name: "Ágnes Keleti",
      description: "Holocaust survivor and ten-time Olympic medalist gymnast who lived to 103 in Budapest.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Keleti_%C3%81gnes_2021_RTG_2950_%28crop%29.jpg/500px-Keleti_%C3%81gnes_2021_RTG_2950_%28crop%29.jpg",
      article: jan2DeathsArticles.jan2_death_agnes_keleti
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1801 - 1892",
      name: "George Biddell Airy",
      description: "British Astronomer Royal who modernized Greenwich Observatory and anchored the Prime Meridian line.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/George_Biddell_Airy_1891.jpg/500px-George_Biddell_Airy_1891.jpg",
      article: jan2DeathsArticles.jan2_death_george_biddell_airy
    },
    {
      year: "1821 - 1904",
      name: "James Longstreet",
      description: "Senior Confederate corps general under Robert E. Lee who became a postwar Republican diplomat.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Lt._Gen._Jas._Longstreet_LCCN2014646254_%28cropped%29.jpg/500px-Lt._Gen._Jas._Longstreet_LCCN2014646254_%28cropped%29.jpg",
      article: jan2DeathsArticles.jan2_death_james_longstreet
    },
    {
      year: "1881 - 1953",
      name: "Guccio Gucci",
      description: "Florentine leather craftsman who founded the luxury House of Gucci in 1921.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Guccio_Gucci_c.1940.JPG/500px-Guccio_Gucci_c.1940.JPG",
      article: jan2DeathsArticles.jan2_death_guccio_gucci
    },
    {
      year: "1904 - 1963",
      name: "Dick Powell",
      description: "Hollywood musical crooner who reinvented himself as noir detective Philip Marlowe and founded Four Star TV.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Dick_Powell_%22The_Dick_Powell_Show%22_%281961_NBC_press_photo%29.jpg/500px-Dick_Powell_%22The_Dick_Powell_Show%22_%281961_NBC_press_photo%29.jpg",
      article: jan2DeathsArticles.jan2_death_dick_powell
    },
    {
      year: "1946 - 2011",
      name: "Pete Postlethwaite",
      description: "Oscar-nominated English actor hailed for In the Name of the Father, The Usual Suspects, and Brassed Off.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Pete_Postlethwaite_cropped.jpg",
      article: jan2DeathsArticles.jan2_death_pete_postlethwaite
    },
    {
      year: "1921 - 2025",
      name: "Ágnes Keleti",
      description: "Holocaust survivor and ten-time Olympic medalist gymnast who lived to 103 in Budapest.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Keleti_%C3%81gnes_2021_RTG_2950_%28crop%29.jpg/500px-Keleti_%C3%81gnes_2021_RTG_2950_%28crop%29.jpg",
      article: jan2DeathsArticles.jan2_death_agnes_keleti
    }
  ],
  recordsBroken: [
    {
      year: "1942",
      title: "Duquesne Spy Ring Yields Largest Espionage Conviction in American History",
      text: "Federal prosecutors win convictions against thirty-three German espionage agents in New York's Duquesne Spy Ring for the largest espionage conviction in United States history."
    },
    {
      year: "2004",
      title: "NASA Stardust Spacecraft Captures First Cometary Dust Samples Near Wild 2",
      text: "NASA's robotic Stardust spacecraft flies 237 kilometers past Comet Wild 2 and captures the very first cometary dust samples collected for laboratory return to Earth."
    },
    {
      year: "2008",
      title: "Crude Oil Futures Touch One Hundred Dollars a Barrel for First Time",
      text: "Crude oil futures on the New York Mercantile Exchange climb to $100 a barrel during intraday trading for the first time in global energy history."
    },
    {
      year: "2019",
      title: "Record Crowds Visit Tokyo Imperial Palace for Emperor Akihito Final Greeting",
      text: "Record-breaking crowds of 154,800 well-wishers visit Tokyo's Imperial Palace for Emperor Akihito's final New Year greeting for the largest turnout of his Heisei reign."
    },
    {
      year: "2021",
      title: "Turkey Opens Single Pylon New Komurhan Bridge Across Euphrates River",
      text: "Turkey opens the New Kömürhan Bridge across the Euphrates River to unveil a 380-meter single-pylon span ranked fourth longest of its cable-stayed design worldwide."
    }
  ],
  weddings: [
    {
      year: "1815",
      text: "Poet George Gordon Byron marries heiress Anne Isabella Milbanke during a quiet parlor ceremony at Seaham Hall in County Durham."
    },
    {
      year: "1939",
      text: "Screen actress Jennifer Jones weds fellow actor Robert Walker at a ceremony in Tulsa, Oklahoma, early in her film career."
    },
    {
      year: "1951",
      text: "Future Nobel economist John Harsanyi enters into marriage with Anne Klauber in Sydney shortly after their arrival in Australia."
    },
    {
      year: "1971",
      text: "Bestselling novelist Stephen King exchanges wedding vows with writer Tabitha Spruce at a church ceremony in Old Town, Maine."
    },
    {
      year: "2010",
      text: "Comedy star Vince Vaughn unites in marriage with realtor Kyla Weber during an intimate winter ceremony in Lake Forest, Illinois."
    }
  ],
  divorces: [
    {
      year: "1883",
      text: "Augusta Tabor ends marriage to mining magnate Horace Tabor after a Denver court grants her divorce decree and settlement."
    },
    {
      year: "1940",
      text: "Stage actress Jessica Tandy divorces actor Jack Hawkins in London after nearly eight years of marriage and one daughter."
    },
    {
      year: "2009",
      text: "Actor Dylan McDermott finalizes divorce from Shiva Rose in Los Angeles following their separation after twelve years of marriage."
    },
    {
      year: "2015",
      text: "Actress Nikki Reed dissolves marriage with singer Paul McDonald in Los Angeles after living apart for over nine months."
    },
    {
      year: "2024",
      text: "Chiropractor Bryan Abasolo files for divorce from Rachel Lindsay in Los Angeles court after more than four years together."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Isaac Asimov",
        year: "1920 - 1992",
        description: "Biochemist and prolific writer behind the Foundation series and Three Laws of Robotics.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Isaac.Asimov01.jpg/500px-Isaac.Asimov01.jpg",
        article: jan2BirthdaysArticles.jan2_bday_isaac_asimov
      }
    ],
    scientists: [
      {
        name: "George Biddell Airy",
        year: "1801 - 1892",
        description: "British Astronomer Royal who modernized Greenwich Observatory and anchored the Prime Meridian.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/George_Biddell_Airy_1891.jpg/500px-George_Biddell_Airy_1891.jpg",
        article: jan2DeathsArticles.jan2_death_george_biddell_airy
      },
      {
        name: "Rudolf Clausius",
        year: "1822 - 1888",
        description: "German physicist who formulated the second law of thermodynamics and introduced entropy.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Rudolf_Clausius_01.jpg/500px-Rudolf_Clausius_01.jpg",
        article: jan2BirthdaysArticles.jan2_bday_rudolf_clausius
      }
    ],
    revolutionaries: [],
    kings: [],
    inventors: [],
    notable: [
      {
        name: "James Wolfe",
        year: "1727 - 1759",
        description: "British Major General who commanded the 1759 Plains of Abraham victory capturing Quebec.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/James_Wolfe.jpeg/500px-James_Wolfe.jpeg",
        article: jan2BirthdaysArticles.jan2_bday_james_wolfe
      },
      {
        name: "James Longstreet",
        year: "1821 - 1904",
        description: "Confederate corps commander under Lee who became a postwar Republican diplomat.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Lt._Gen._Jas._Longstreet_LCCN2014646254_%28cropped%29.jpg/500px-Lt._Gen._Jas._Longstreet_LCCN2014646254_%28cropped%29.jpg",
        article: jan2DeathsArticles.jan2_death_james_longstreet
      },
      {
        name: "Thérèse of Lisieux",
        year: "1873 - 1897",
        description: "French Carmelite nun and Doctor of the Church behind Story of a Soul.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Teresa-de-Lisieux.jpg/500px-Teresa-de-Lisieux.jpg",
        article: jan2BirthdaysArticles.jan2_bday_therese_of_lisieux
      },
      {
        name: "Guccio Gucci",
        year: "1881 - 1953",
        description: "Florentine saddlery craftsman who established the House of Gucci.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Guccio_Gucci_c.1940.JPG/500px-Guccio_Gucci_c.1940.JPG",
        article: jan2DeathsArticles.jan2_death_guccio_gucci
      },
      {
        name: "Kane Tanaka",
        year: "1903 - 2022",
        description: "Japanese supercentenarian who lived to 119 years and 107 days.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Supercentenarian-Kane-Tanaka-c1923-%28cropped%29.jpg/500px-Supercentenarian-Kane-Tanaka-c1923-%28cropped%29.jpg",
        article: jan2BirthdaysArticles.jan2_bday_kane_tanaka
      },
      {
        name: "Dick Powell",
        year: "1904 - 1963",
        description: "Hollywood musical star turned noir icon and Four Star Television co-founder.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Dick_Powell_%22The_Dick_Powell_Show%22_%281961_NBC_press_photo%29.jpg/500px-Dick_Powell_%22The_Dick_Powell_Show%22_%281961_NBC_press_photo%29.jpg",
        article: jan2DeathsArticles.jan2_death_dick_powell
      },
      {
        name: "Barry Goldwater",
        year: "1909 - 1998",
        description: "Arizona U.S. Senator and 1964 conservative presidential nominee.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Senator_Goldwater_1960.jpg/500px-Senator_Goldwater_1960.jpg",
        article: jan2BirthdaysArticles.jan2_bday_barry_goldwater
      },
      {
        name: "Ágnes Keleti",
        year: "1921 - 2025",
        description: "Ten-time Olympic gymnastics medalist and Holocaust survivor.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Keleti_%C3%81gnes_2021_RTG_2950_%28crop%29.jpg/500px-Keleti_%C3%81gnes_2021_RTG_2950_%28crop%29.jpg",
        article: jan2DeathsArticles.jan2_death_agnes_keleti
      },
      {
        name: "Pete Postlethwaite",
        year: "1946 - 2011",
        description: "British stage and cinema actor honored for In the Name of the Father.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Pete_Postlethwaite_cropped.jpg",
        article: jan2DeathsArticles.jan2_death_pete_postlethwaite
      }
    ]
  },
  quote: {
    text: "Be less curious about people and more curious about ideas.",
    author: "Marie Curie"
  },
  quotes: [
    {
      text: "Be less curious about people and more curious about ideas.",
      author: "Marie Curie"
    },
    {
      text: "Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world.",
      author: "Albert Einstein"
    },
    {
      text: "Without courage we cannot practice any other virtue with consistency. We can't be kind, true, merciful, generous, or honest.",
      author: "Maya Angelou"
    },
    {
      text: "Businesses owned by responsible and organized merchants shall eventually surpass those owned by wealthy rulers.",
      author: "Ibn Khaldun"
    }
  ],
  trending: [
    "Surrender of Granada 1492",
    "R.U.R. Robot Debut 1921",
    "Port Arthur Falls 1905",
    "Epic in Miami 1982",
    "Tulane Cotton Bowl 2023"
  ],
  didYouKnow: {
    year: "1955",
    text: "Weather forecasters formally declare tropical storm Alice a hurricane after it crosses the Leeward Islands in a rare meteorological twist. Because it formed days earlier and survived into a brand-new year, Alice became the only Atlantic hurricane recorded to span two separate calendar years."
  },
  funFact: {
    year: "1963",
    text: "Brothers Bill and Milt Larsen open The Magic Castle inside a restored Hollywood mansion built with zero visible doors in the lobby. Guests wishing to enter the private magicians' club must speak a secret phrase aloud to an owl sculpture to unlock the hidden passage."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1727 - 1759",
        name: "James Wolfe",
        description: "British general who captured Quebec",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/James_Wolfe.jpeg/500px-James_Wolfe.jpeg",
        article: jan2BirthdaysArticles.jan2_bday_james_wolfe
      },
      {
        year: "1822 - 1888",
        name: "Rudolf Clausius",
        description: "German thermodynamics & entropy pioneer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Rudolf_Clausius_01.jpg/500px-Rudolf_Clausius_01.jpg",
        article: jan2BirthdaysArticles.jan2_bday_rudolf_clausius
      },
      {
        year: "1873 - 1897",
        name: "Thérèse of Lisieux",
        description: "French Carmelite saint & author",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Teresa-de-Lisieux.jpg/500px-Teresa-de-Lisieux.jpg",
        article: jan2BirthdaysArticles.jan2_bday_therese_of_lisieux
      },
      {
        year: "1903 - 2022",
        name: "Kane Tanaka",
        description: "Japanese supercentenarian aged 119",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Supercentenarian-Kane-Tanaka-c1923-%28cropped%29.jpg/500px-Supercentenarian-Kane-Tanaka-c1923-%28cropped%29.jpg",
        article: jan2BirthdaysArticles.jan2_bday_kane_tanaka
      },
      {
        year: "1909 - 1998",
        name: "Barry Goldwater",
        description: "Arizona U.S. Senator & nominee",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Senator_Goldwater_1960.jpg/500px-Senator_Goldwater_1960.jpg",
        article: jan2BirthdaysArticles.jan2_bday_barry_goldwater
      },
      {
        year: "1920 - 1992",
        name: "Isaac Asimov",
        description: "Foundation & Robotics author",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Isaac.Asimov01.jpg/500px-Isaac.Asimov01.jpg",
        article: jan2BirthdaysArticles.jan2_bday_isaac_asimov
      }
    ],
    historicalFact: {
      text: "Astronomer Urbain Le Verrier and physician Edmond Lescarbault announce the apparent discovery of a new planet named Vulcan orbiting between Mercury and the Sun before later physics disproved its existence.",
      year: "1860"
    },
    todaysStars: [
      {
        year: "1961",
        name: "Todd Haynes",
        description: "Carol and Far from Heaven director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Todd_Haynes_MFF_2023.jpg/500px-Todd_Haynes_MFF_2023.jpg",
        article: jan2CelebritiesArticles.jan2_celeb_todd_haynes
      },
      {
        year: "1968",
        name: "Cuba Gooding Jr.",
        description: "Jerry Maguire Oscar winner",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Cuba_Gooding_Jr_2022_%28cropped%29.jpg/500px-Cuba_Gooding_Jr_2022_%28cropped%29.jpg",
        article: jan2CelebritiesArticles.jan2_celeb_cuba_gooding_jr
      },
      {
        year: "1969",
        name: "Christy Turlington",
        description: "Supermodel & maternal advocate",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Christy_Turlington_and_Edward_Burns_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Christy_Turlington_and_Edward_Burns_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg",
        article: jan2CelebritiesArticles.jan2_celeb_christy_turlington
      },
      {
        year: "1971",
        name: "Taye Diggs",
        description: "Rent & The Best Man actor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Taye_Diggs_at_the_Alza_Film_Festival.jpg/500px-Taye_Diggs_at_the_Alza_Film_Festival.jpg",
        article: jan2CelebritiesArticles.jan2_celeb_taye_diggs
      },
      {
        year: "1976",
        name: "Paz Vega",
        description: "Spanish Goya-winning actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Premios_Goya_2020_-_Paz_Vega_%28cropped%29.jpg/500px-Premios_Goya_2020_-_Paz_Vega_%28cropped%29.jpg",
        article: jan2CelebritiesArticles.jan2_celeb_paz_vega
      },
      {
        year: "1983",
        name: "Kate Bosworth",
        description: "Blue Crush & Still Alice actress",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Kate_Bosworth_Deauville_2011.jpg/500px-Kate_Bosworth_Deauville_2011.jpg",
        article: jan2CelebritiesArticles.jan2_celeb_kate_bosworth
      }
    ],
    inventionArchive: [
      {
        year: "1839",
        text: "Photography pioneer Louis Daguerre invents lunar astrophotography in Paris when he captures the very first daguerreotype image of the Moon through a telescope."
      },
      {
        year: "1906",
        text: "Refrigeration engineer Willis Carrier designs his spray-type industrial humidity-control apparatus to establish modern air conditioning after securing formal federal approval for his system."
      },
      {
        year: "1983",
        text: "Venezuela opens the first 11.5-kilometer passenger segment of the Caracas Metro rapid transit system to bring modern underground rail travel to the capital city."
      },
      {
        year: "1989",
        text: "Design bureau Tupolev demonstrates the Soviet Union's first digital fly-by-wire passenger airliner as the twin-engine Tu-204 prototype completes its maiden test flight."
      },
      {
        year: "2001",
        text: "An international research team launches the TopHat balloon-borne telescope from McMurdo Station in Antarctica to map cosmic microwave background radiation across southern skies."
      },
      {
        year: "2011",
        text: "Taiwan Railway introduces direct high-speed rail station shuttle trains when passenger service officially begins along the newly constructed Shalun branch line in Tainan."
      }
    ],
    historicalRecords: [
      {
        year: "1942",
        text: "Federal prosecutors win convictions against thirty-three German espionage agents in New York's Duquesne Spy Ring for the largest espionage conviction in United States history."
      },
      {
        year: "2004",
        text: "NASA's robotic Stardust spacecraft flies 237 kilometers past Comet Wild 2 and captures the very first cometary dust samples collected for laboratory return to Earth."
      },
      {
        year: "2008",
        text: "Crude oil futures on the New York Mercantile Exchange climb to $100 a barrel during intraday trading for the first time in global energy history."
      },
      {
        year: "2019",
        text: "Record-breaking crowds of 154,800 well-wishers visit Tokyo's Imperial Palace for Emperor Akihito's final New Year greeting for the largest turnout of his Heisei reign."
      },
      {
        year: "2021",
        text: "Turkey opens the New Kömürhan Bridge across the Euphrates River to unveil a 380-meter single-pylon span ranked fourth longest of its cable-stayed design worldwide."
      }
    ]
  }
};
