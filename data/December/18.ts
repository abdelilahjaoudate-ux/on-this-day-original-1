import { DayData } from "../../types";
import { dec18EventsArticles, dec18FirstTimeEverArticles } from "./dec18/mainAndFirstTimeArticles";
import { dec18WarArticles, dec18FilmArticles } from "./dec18/warAndFilmArticles";
import { dec18CrimesArticles, dec18MusicArticles, dec18SportArticles } from "./dec18/crimesMusicSportArticles";
import { dec18BirthdaysArticles, dec18CelebritiesArticles } from "./dec18/birthdaysAndCelebritiesArticles";
import { dec18DeathsArticles } from "./dec18/deathsArticles";

export const December18Data: DayData = {
  date: "December 18",
  headline: "Thirteenth Amendment Certified, Project SCORE, and Argentina's World Cup",
  events: [
    {
      id: "dec18_1",
      year: "1865",
      title: "Thirteenth Amendment Abolishes Slavery",
      imageLabel: "Thirteenth Amendment Abolishes Slavery",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/AdoptionOf13thAmendment.jpg/960px-AdoptionOf13thAmendment.jpg",
      featuredImage: {
        title: "Thirteenth Amendment Abolishes Slavery",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/AdoptionOf13thAmendment.jpg/960px-AdoptionOf13thAmendment.jpg",
        wikipediaPage: "https://en.wikipedia.org/wiki/Thirteenth_Amendment_to_the_United_States_Constitution",
        credit: "Wikimedia Commons"
      },
      text: "Secretary of State William Seward proclaims adoption of the Thirteenth Amendment, a constitutional change that formally abolishes slavery across the United States.\n[FEATURED_IMAGE]\nTitle: Thirteenth Amendment Abolishes Slavery\nImage URL: https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/AdoptionOf13thAmendment.jpg/960px-AdoptionOf13thAmendment.jpg\nWikipedia Page: https://en.wikipedia.org/wiki/Thirteenth_Amendment_to_the_United_States_Constitution\n[/FEATURED_IMAGE]",
      article: dec18EventsArticles.dec18_1_thirteenth_amendment
    },
    {
      id: "dec18_2",
      year: "1271",
      title: "Kublai Khan Establishes Great Yuan Dynasty",
      text: "Mongol ruler Kublai Khan renames his empire Great Yuan in East Asia, a decree that formally establishes China's Yuan Dynasty and adopts Chinese imperial governance.",
      article: dec18EventsArticles.dec18_2_great_yuan_kublai_khan
    },
    {
      id: "dec18_3",
      year: "1878",
      title: "Sheikh Jassim Assumes Leadership in Qatar",
      text: "Sheikh Jassim bin Mohammed Al Thani succeeds his father as ruler on the Arabian Gulf, an ascent celebrated annually as Qatar National Day across unified Qatar.",
      article: dec18EventsArticles.dec18_3_qatar_national_day
    },
    {
      id: "dec18_4",
      year: "1956",
      title: "Japan Enters United Nations as Eightieth Member",
      text: "Japan gains admission as the eightieth member state of the United Nations in New York, a diplomatic milestone that completes its postwar return to global affairs.",
      article: dec18EventsArticles.dec18_4_japan_united_nations
    },
    {
      id: "dec18_5",
      year: "2007",
      title: "UN Adopts Resolution Urging Death Penalty Moratorium",
      text: "Delegates at the United Nations General Assembly adopt Resolution 62/149 by a wide majority to urge governments worldwide to suspend executions and death sentences.",
      article: dec18EventsArticles.dec18_5_un_death_penalty_moratorium
    },
    {
      id: "dec18_6",
      year: "2019",
      title: "House Votes to Impeach President Donald Trump",
      text: "Lawmakers in the United States House of Representatives vote to impeach President Donald Trump on formal charges of abuse of power and obstruction of Congress.",
      article: dec18EventsArticles.dec18_6_trump_first_impeachment
    }
  ],
  firstTimeEver: [
    {
      id: "dec18_fte_1",
      year: "1777",
      title: "United States Observes First National Thanksgiving",
      text: "Citizens across the thirteen United States observe the nation's first official Thanksgiving Day after Continental forces secure a decisive victory at Saratoga.",
      article: dec18FirstTimeEverArticles.dec18_fte_1_first_thanksgiving
    },
    {
      id: "dec18_fte_2",
      year: "1833",
      title: "Imperial Anthem God Save the Tsar Premieres",
      text: "Composer Alexei Lvov unveils the imperial anthem \"God Save the Tsar!\" in its first public performance before enthusiastic crowds inside Moscow's Bolshoi Theatre.",
      article: dec18FirstTimeEverArticles.dec18_fte_2_god_save_tsar
    },
    {
      id: "dec18_fte_3",
      year: "1958",
      title: "Project SCORE Becomes First Communications Satellite",
      text: "Rocket engineers launch Project SCORE from Cape Canaveral to place the world's first orbital communications satellite in space and relay radio voices back to Earth.",
      article: dec18FirstTimeEverArticles.dec18_fte_3_project_score
    },
    {
      id: "dec18_fte_4",
      year: "1973",
      title: "UN Adopts Arabic as Official Working Language",
      text: "Member states at the United Nations General Assembly pass Resolution 3190 to adopt Arabic as an official and working language of the global body for the first time.",
      article: dec18FirstTimeEverArticles.dec18_fte_4_un_arabic_language
    },
    {
      id: "dec18_fte_5",
      year: "2006",
      title: "UAE Holds First National Council Elections",
      text: "Voters across the United Arab Emirates cast ballots in the country's first national elections for seats on the newly expanded Federal National Council in Abu Dhabi.",
      article: dec18FirstTimeEverArticles.dec18_fte_5_uae_first_elections
    },
    {
      id: "dec18_fte_6",
      year: "2017",
      title: "Lakers Retire Both Kobe Bryant Numbers",
      text: "Basketball fans pack Los Angeles as the Lakers retire both jersey numbers eight and twenty-four for Kobe Bryant, an unprecedented honor for one NBA player.",
      article: dec18FirstTimeEverArticles.dec18_fte_6_kobe_bryant_jerseys
    }
  ],
  war: [
    {
      id: "dec18_war_1",
      year: "1118",
      title: "Alfonso I Captures Zaragoza After Seven Month Siege",
      text: "Troops led by King Alfonso I of Aragon capture the fortified Iberian city of Zaragoza from Almoravid defenders after enduring a punishing seven-month siege in Spain.",
      article: dec18WarArticles.dec18_war_1_zaragoza_1118
    },
    {
      id: "dec18_war_2",
      year: "1622",
      title: "Portuguese and Imbangala Forces Win at Mbumbi",
      text: "Colonial soldiers from Portugal and Imbangala warriors crush the Kingdom of Kongo army at the Battle of Mbumbi in modern Angola during a fierce dry-season clash.",
      article: dec18WarArticles.dec18_war_2_mbumbi_1622
    },
    {
      id: "dec18_war_3",
      year: "1845",
      title: "British Regiments Hold Mudki in First Anglo-Sikh War",
      text: "Bengal and British East India regiments repel a surprise Sikh Khalsa offensive at the Battle of Mudki in Punjab to open combat in the First Anglo-Sikh War.",
      article: dec18WarArticles.dec18_war_3_battle_of_mudki_1845
    },
    {
      id: "dec18_war_4",
      year: "1916",
      title: "French Counterattacks End Ten Month Battle of Verdun",
      text: "French counterattacks seize strategic ridges around Verdun and force German commanders to halt offensives after ten months of brutal World War One trench warfare.",
      article: dec18WarArticles.dec18_war_4_verdun_1916
    },
    {
      id: "dec18_war_5",
      year: "2005",
      title: "Chadian Rebels Assault Border Garrison at Adré",
      text: "Heavily armed Chadian rebel forces launch a coordinated assault on the eastern border town of Adre near Sudan to ignite five years of civil war across Chad.",
      article: dec18WarArticles.dec18_war_5_adre_chad_2005
    },
    {
      id: "dec18_war_6",
      year: "2011",
      title: "Final United States Military Convoy Departs Iraq",
      text: "Soldiers in the final United States military convoy cross the desert border from southern Iraq into Kuwait to complete the American troop withdrawal from Iraq.",
      article: dec18WarArticles.dec18_war_6_us_iraq_withdrawal_2011
    }
  ],
  film: [
    {
      id: "dec18_film_1",
      year: "1968",
      title: "Chitty Chitty Bang Bang Opens in US Cinemas",
      text: "Musical fantasy Chitty Chitty Bang Bang starring Dick Van Dyke opens in American cinemas with whimsical flying-car adventure and songs by the Sherman brothers.",
      article: dec18FilmArticles.dec18_film_1_chitty_chitty_bang_bang
    },
    {
      id: "dec18_film_2",
      year: "1985",
      title: "Sydney Pollack Releases Romantic Drama Out of Africa",
      text: "Director Sydney Pollack's sweeping romantic drama Out of Africa starring Meryl Streep and Robert Redford premieres across United States theaters to wide acclaim.",
      article: dec18FilmArticles.dec18_film_2_out_of_africa
    },
    {
      id: "dec18_film_3",
      year: "1998",
      title: "Nora Ephron Romantic Comedy You've Got Mail Debuts",
      text: "Filmmaker Nora Ephron's romantic comedy You've Got Mail reuniting Tom Hanks and Meg Ryan opens nationwide in North America as a warm tribute to online romance.",
      article: dec18FilmArticles.dec18_film_3_youve_got_mail
    },
    {
      id: "dec18_film_4",
      year: "2002",
      title: "The Lord of the Rings: The Two Towers Debuts",
      text: "Director Peter Jackson's fantasy epic The Lord of the Rings: The Two Towers debuts in theaters worldwide to advance Frodo Baggins toward Mordor and Helm's Deep.",
      article: dec18FilmArticles.dec18_film_4_two_towers
    },
    {
      id: "dec18_film_5",
      year: "2009",
      title: "James Cameron Releases Sci-Fi Blockbuster Avatar",
      text: "Director James Cameron's science-fiction blockbuster Avatar opens in movie theaters across North America with immersive stereoscopic three-dimensional visuals.",
      article: dec18FilmArticles.dec18_film_5_avatar_2009
    }
  ],
  crimes: [
    {
      id: "dec18_crime_1",
      year: "1922",
      title: "Armed Robbers Ambush Federal Reserve Truck at Denver Mint",
      text: "Five shotgun-armed bandits hijack a Federal Reserve Bank truck outside the Denver Mint and escape in a fierce shootout with two hundred thousand dollars in new bills.",
      article: dec18CrimesArticles.dec18_crime_1_denver_mint_1922
    },
    {
      id: "dec18_crime_2",
      year: "1978",
      title: "Lufthansa Getaway Driver Parnell Edwards Murdered in Queens",
      text: "Mafia gunmen fatally shoot Lufthansa heist getaway driver Parnell Edwards in his Queens apartment after federal investigators trace the abandoned van to his name.",
      article: dec18CrimesArticles.dec18_crime_2_parnell_edwards_1978
    },
    {
      id: "dec18_crime_3",
      year: "1981",
      title: "Arne Cheyenne Johnson Sentenced in Connecticut Court",
      text: "Connecticut Superior Court sentences Arne Cheyenne Johnson to ten to twenty years in prison for manslaughter after rejecting his bizarre demonic-possession defense.",
      article: dec18CrimesArticles.dec18_crime_3_arne_johnson_1981
    },
    {
      id: "dec18_crime_4",
      year: "2013",
      title: "Egypt Refers Mohamed Morsi to Espionage Trial",
      text: "Prosecutors in Egypt refer ousted president Mohamed Morsi to criminal trial on espionage charges tied to leaked security documents and foreign militant groups.",
      article: dec18CrimesArticles.dec18_crime_4_morsi_espionage_2013
    },
    {
      id: "dec18_crime_5",
      year: "2023",
      title: "Nikola Founder Trevor Milton Sentenced for Fraud",
      text: "Federal prosecutors secure a four-year prison sentence in Manhattan against Nikola founder Trevor Milton after a jury convicts him of defrauding truck investors.",
      article: dec18CrimesArticles.dec18_crime_5_trevor_milton_2023
    }
  ],
  music: [
    {
      id: "dec18_music_1",
      year: "1892",
      title: "Tchaikovsky Ballet The Nutcracker Premieres in Russia",
      text: "Composer Pyotr Ilyich Tchaikovsky unveils his beloved holiday ballet The Nutcracker in its world premiere at the Mariinsky Theatre in Saint Petersburg, Russia.",
      article: dec18MusicArticles.dec18_music_1_nutcracker_1892
    },
    {
      id: "dec18_music_2",
      year: "1961",
      title: "The Tokens Hit Number One With The Lion Sleeps Tonight",
      text: "Vocal quartet The Tokens climb to number one on the Billboard Hot 100 chart with their soaring falsetto recording of \"The Lion Sleeps Tonight\" for RCA Victor.",
      article: dec18MusicArticles.dec18_music_2_tokens_lion_sleeps_1961
    },
    {
      id: "dec18_music_3",
      year: "1982",
      title: "Hall & Oates Top Billboard Hot 100 With Maneater",
      text: "Pop rock duo Hall & Oates rise to number one on the Billboard Hot 100 with their saxophone-driven hit single \"Maneater\" from the hit album H2O in New York.",
      article: dec18MusicArticles.dec18_music_3_hall_and_oates_maneater_1982
    },
    {
      id: "dec18_music_4",
      year: "2012",
      title: "Chief Keef Releases Major-Label Debut Finally Rich",
      text: "Rapper Chief Keef releases his major-label debut studio album Finally Rich through Interscope Records to propel Chicago drill music onto national pop charts.",
      article: dec18MusicArticles.dec18_music_4_chief_keef_finally_rich_2012
    },
    {
      id: "dec18_music_5",
      year: "2015",
      title: "Cage the Elephant Releases Tell Me I'm Pretty",
      text: "Rock group Cage the Elephant releases its fourth studio album Tell Me I'm Pretty with producer Dan Auerbach and later captures the Grammy for Best Rock Album.",
      article: dec18MusicArticles.dec18_music_5_cage_the_elephant_2015
    }
  ],
  sport: [
    {
      id: "dec18_sport_1",
      year: "1949",
      title: "Philadelphia Eagles Shut Out Rams for NFL Title",
      text: "Muddy turf at Los Angeles Memorial Coliseum sees the Philadelphia Eagles shut out the Los Angeles Rams 14-0 to win a second straight NFL Championship title.",
      article: dec18SportArticles.dec18_sport_1_1949_nfl_title
    },
    {
      id: "dec18_sport_2",
      year: "1954",
      title: "Maurice Richard Scores Four Hundredth NHL Goal",
      text: "Canadiens forward Maurice Richard fires his four-hundredth career NHL goal past Chicago at the Montreal Forum to lift his club to a 4-2 regular-season victory.",
      article: dec18SportArticles.dec18_sport_2_maurice_richard_400th
    },
    {
      id: "dec18_sport_3",
      year: "1962",
      title: "Wilt Chamberlain Scores Sixty-One Points Against Hawks",
      text: "Scoring star Wilt Chamberlain pours in sixty-one points as the San Francisco Warriors overwhelm the St. Louis Hawks 130-110 in NBA regular-season basketball play.",
      article: dec18SportArticles.dec18_sport_3_wilt_61_points_1962
    },
    {
      id: "dec18_sport_4",
      year: "2010",
      title: "Inter Milan Wins FIFA Club World Cup Trophy",
      text: "Champions League winner Inter Milan shuts out Congolese club TP Mazembe 3-0 in Abu Dhabi to capture the FIFA Club World Cup trophy with three clinical strikes.",
      article: dec18SportArticles.dec18_sport_4_inter_milan_club_world_cup_2010
    },
    {
      id: "dec18_sport_5",
      year: "2022",
      title: "Argentina Defeats France on Penalties to Win World Cup",
      text: "Captain Lionel Messi scores twice as Argentina defeats France 4-2 in a dramatic penalty shootout after a 3-3 draw in Lusail to claim the FIFA World Cup crown.",
      article: dec18SportArticles.dec18_sport_5_argentina_world_cup_2022
    }
  ],
  birthdays: [
    {
      year: "1626 — 1689",
      name: "Queen Christina of Sweden",
      description: "Reforming Swedish monarch who abdicated the Lutheran throne in 1654 and became an influential Baroque patron in Rome.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Swedish_queen_Drottning_Kristina_portrait_by_S%C3%A9bastien_Bourdon_stor.jpg/500px-Swedish_queen_Drottning_Kristina_portrait_by_S%C3%A9bastien_Bourdon_stor.jpg",
      article: dec18BirthdaysArticles.dec18_bday_queen_christina
    },
    {
      year: "1856 — 1940",
      name: "J. J. Thomson",
      description: "British Nobel physicist who discovered the electron in 1897 and revealed stable neon isotopes.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/J.J_Thomson.jpg/500px-J.J_Thomson.jpg",
      article: dec18BirthdaysArticles.dec18_bday_jj_thomson
    },
    {
      year: "1879 — 1940",
      name: "Paul Klee",
      description: "Swiss-German modernist painter and Bauhaus master celebrated for poetic color theory and graphic wit.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Paul_Klee_by_Hugo_Erfurth%2C_1922.jpg/500px-Paul_Klee_by_Hugo_Erfurth%2C_1922.jpg",
      article: dec18BirthdaysArticles.dec18_bday_paul_klee
    },
    {
      year: "1886 — 1961",
      name: "Ty Cobb",
      description: "Detroit Tigers Hall of Fame outfielder holding Major League Baseball's highest career batting average at .366.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/1913_Ty_Cobb_portrait_photo.png/500px-1913_Ty_Cobb_portrait_photo.png",
      article: dec18BirthdaysArticles.dec18_bday_ty_cobb
    },
    {
      year: "1913 — 1992",
      name: "Willy Brandt",
      description: "West German Chancellor and Nobel Peace laureate whose Ostpolitik eased Cold War divisions across Europe.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Bundesarchiv_B_145_Bild-F057884-0009%2C_Willy_Brandt.jpg/500px-Bundesarchiv_B_145_Bild-F057884-0009%2C_Willy_Brandt.jpg",
      article: dec18BirthdaysArticles.dec18_bday_willy_brandt
    },
    {
      year: "1946 — 1977",
      name: "Steve Biko",
      description: "South African anti-apartheid thinker who founded the Black Consciousness Movement before dying in police detention.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Steve_Biko_on_Flyer_for_Steve_Biko_Memorial_at_the_Carver_Cultural_Center.jpg/500px-Steve_Biko_on_Flyer_for_Steve_Biko_Memorial_at_the_Carver_Cultural_Center.jpg",
      article: dec18BirthdaysArticles.dec18_bday_steve_biko
    }
  ],
  celebrities: [
    {
      year: "1946",
      name: "Steven Spielberg",
      description: "Academy Award-winning American director of Jaws, E.T., Schindler's List, Jurassic Park, and Saving Private Ryan.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg/500px-MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg",
      article: dec18CelebritiesArticles.dec18_celeb_steven_spielberg
    },
    {
      year: "1963",
      name: "Brad Pitt",
      description: "Oscar-winning American actor and Plan B producer recognized for Fight Club, Moneyball, and Once Upon a Time in Hollywood.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Brad_Pitt-69858.jpg/500px-Brad_Pitt-69858.jpg",
      article: dec18CelebritiesArticles.dec18_celeb_brad_pitt
    },
    {
      year: "1975",
      name: "Sia",
      description: "Australian pop singer-songwriter famed for Chandelier, Cheap Thrills, and chart hits penned for global stars.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Sia_%28cropped_2%29.jpg/500px-Sia_%28cropped_2%29.jpg",
      article: dec18CelebritiesArticles.dec18_celeb_sia
    },
    {
      year: "1978",
      name: "Katie Holmes",
      description: "American actress and filmmaker known for Dawson's Creek, Pieces of April, Batman Begins, and All We Had.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Katie_Holmes_at_the_2026_New_York_Film_Festival-094_%28cropped%29.jpg/500px-Katie_Holmes_at_the_2026_New_York_Film_Festival-094_%28cropped%29.jpg",
      article: dec18CelebritiesArticles.dec18_celeb_katie_holmes
    },
    {
      year: "1980",
      name: "Christina Aguilera",
      description: "Grammy and Latin Grammy-winning vocalist celebrated for Genie in a Bottle, Stripped, Beautiful, and Back to Basics.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Christina_Aguilera_2019_Disney_Legends_Awards_Ceremony_D23_EXPO_2019_%2851440742748%29_%28cropped3%29.jpg/500px-Christina_Aguilera_2019_Disney_Legends_Awards_Ceremony_D23_EXPO_2019_%2851440742748%29_%28cropped3%29.jpg",
      article: dec18CelebritiesArticles.dec18_celeb_christina_aguilera
    },
    {
      year: "2001",
      name: "Billie Eilish",
      description: "Multi-Grammy and two-time Oscar-winning Los Angeles singer-songwriter behind Bad Guy and What Was I Made For?.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/BillieEilishO2140725-39_-_54665577407_%28cropped%29.jpg/500px-BillieEilishO2140725-39_-_54665577407_%28cropped%29.jpg",
      article: dec18CelebritiesArticles.dec18_celeb_billie_eilish
    }
  ],
  deaths: [
    {
      year: "1644 — 1737",
      name: "Antonio Stradivari",
      description: "Italian master luthier of Cremona whose violins, violas, and cellos set enduring classical acoustic benchmarks.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Copy_of_portrait_possibly_depicting_Antonio_Stradivari_%28cropped%29.jpg/500px-Copy_of_portrait_possibly_depicting_Antonio_Stradivari_%28cropped%29.jpg",
      article: dec18DeathsArticles.dec18_death_antonio_stradivari
    },
    {
      year: "1744 — 1829",
      name: "Jean-Baptiste Lamarck",
      description: "French naturalist who coined biology and invertebrates while advancing an early evolutionary framework.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Jean-Baptiste_de_Lamarck.jpg/500px-Jean-Baptiste_de_Lamarck.jpg",
      article: dec18DeathsArticles.dec18_death_lamarck
    },
    {
      year: "1804 — 1892",
      name: "Richard Owen",
      description: "British comparative anatomist who coined Dinosauria and championed London's Natural History Museum.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Richard_Owen_original.jpg/500px-Richard_Owen_original.jpg",
      article: dec18DeathsArticles.dec18_death_richard_owen
    },
    {
      year: "1902 — 1971",
      name: "Bobby Jones",
      description: "Legendary amateur golfer who achieved golf's 1930 Calendar Grand Slam and co-founded Augusta National.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Bobby_Jones_c1921.jpg/500px-Bobby_Jones_c1921.jpg",
      article: dec18DeathsArticles.dec18_death_bobby_jones
    },
    {
      year: "1936 — 2011",
      name: "Václav Havel",
      description: "Czech playwright and dissident who led the Velvet Revolution and served as president of Czechoslovakia and Czechia.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Vaclav_Havel.jpg/500px-Vaclav_Havel.jpg",
      article: dec18DeathsArticles.dec18_death_vaclav_havel
    },
    {
      year: "1917 — 2016",
      name: "Zsa Zsa Gabor",
      description: "Hungarian-born Hollywood actress and socialite remembered for Moulin Rouge, Touch of Evil, and witty celebrity persona.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Zsa_Zsa_Gabor_-_1959.jpg/500px-Zsa_Zsa_Gabor_-_1959.jpg",
      article: dec18DeathsArticles.dec18_death_zsa_zsa_gabor
    }
  ],
  famousDeathsInHistory: [
    {
      year: "1644 — 1737",
      name: "Antonio Stradivari",
      description: "Italian master luthier of Cremona whose violins, violas, and cellos set enduring classical acoustic benchmarks.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Copy_of_portrait_possibly_depicting_Antonio_Stradivari_%28cropped%29.jpg/500px-Copy_of_portrait_possibly_depicting_Antonio_Stradivari_%28cropped%29.jpg",
      article: dec18DeathsArticles.dec18_death_antonio_stradivari
    },
    {
      year: "1744 — 1829",
      name: "Jean-Baptiste Lamarck",
      description: "French naturalist who coined biology and invertebrates while advancing an early evolutionary framework.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Jean-Baptiste_de_Lamarck.jpg/500px-Jean-Baptiste_de_Lamarck.jpg",
      article: dec18DeathsArticles.dec18_death_lamarck
    },
    {
      year: "1804 — 1892",
      name: "Richard Owen",
      description: "British comparative anatomist who coined Dinosauria and championed London's Natural History Museum.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Richard_Owen_original.jpg/500px-Richard_Owen_original.jpg",
      article: dec18DeathsArticles.dec18_death_richard_owen
    },
    {
      year: "1902 — 1971",
      name: "Bobby Jones",
      description: "Legendary amateur golfer who achieved golf's 1930 Calendar Grand Slam and co-founded Augusta National.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Bobby_Jones_c1921.jpg/500px-Bobby_Jones_c1921.jpg",
      article: dec18DeathsArticles.dec18_death_bobby_jones
    },
    {
      year: "1936 — 2011",
      name: "Václav Havel",
      description: "Czech playwright and dissident who led the Velvet Revolution and served as president of Czechoslovakia and Czechia.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Vaclav_Havel.jpg/500px-Vaclav_Havel.jpg",
      article: dec18DeathsArticles.dec18_death_vaclav_havel
    },
    {
      year: "1917 — 2016",
      name: "Zsa Zsa Gabor",
      description: "Hungarian-born Hollywood actress and socialite remembered for Moulin Rouge, Touch of Evil, and witty celebrity persona.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Zsa_Zsa_Gabor_-_1959.jpg/500px-Zsa_Zsa_Gabor_-_1959.jpg",
      article: dec18DeathsArticles.dec18_death_zsa_zsa_gabor
    }
  ],
  recordsBroken: [
    {
      year: "1898",
      title: "Gaston de Chasseloup-Laubat Sets First Automobile Speed Record",
      text: "Aristocrat Gaston de Chasseloup-Laubat drives a Jeantaud electric car at 39.24 miles per hour near Paris to set the first official automobile speed record."
    },
    {
      year: "1965",
      title: "Gemini 7 Splashes Down Completing Record Spaceflight Endurance",
      text: "NASA astronauts Frank Borman and Jim Lovell splash down in Gemini 7 to complete a record human spaceflight endurance mission of nearly fourteen days."
    },
    {
      year: "1983",
      title: "Wayne Gretzky Reaches Hundredth Season Point in 34 Games",
      text: "Edmonton Oilers superstar Wayne Gretzky notches his hundredth season point in his thirty-fourth game against Winnipeg to set the fastest NHL scoring pace."
    },
    {
      year: "2020",
      title: "Six Hundred Drones Create Record Van Gogh Animation in Tianjin",
      text: "Six hundred synchronized drones illuminate Tianjin's night sky with a twenty-six-minute animation of Vincent van Gogh paintings to claim a Guinness World Record."
    },
    {
      year: "2024",
      title: "Sharjah Scholars Complete Record 127-Volume Arabic Historical Dictionary",
      text: "Cultural scholars in Sharjah earn a Guinness World Record after publishing the 127-volume Historical Dictionary of the Arabic Language across 21.5 million words."
    }
  ],
  weddings: [
    {
      year: "1915",
      text: "Sitting United States President Woodrow Wilson marries socialite Edith Bolling Galt inside her Washington home during his first term."
    },
    {
      year: "1932",
      text: "Civil rights pioneer Rosa Parks weds barber and activist Raymond Parks in a small family ceremony in Pine Level."
    },
    {
      year: "1983",
      text: "Rolling Stones guitarist Keith Richards enters into marriage with model Patti Hansen on his fortieth birthday in Cabo San Lucas."
    },
    {
      year: "1984",
      text: "Actress Jamie Lee Curtis exchanges wedding vows with filmmaker Christopher Guest in a private ceremony in Los Angeles, California."
    },
    {
      year: "2021",
      text: "Riverdale actor Casey Cott unites in marriage with partner Nichola Basara during an outdoor winter celebration in Whistler, Canada."
    }
  ],
  divorces: [
    {
      year: "2001",
      text: "Comedian Tom Green files for divorce from actress Drew Barrymore in Los Angeles after just five months of marriage."
    },
    {
      year: "2009",
      text: "Television star Jon Gosselin divorces wife Kate Gosselin in Pennsylvania after ten years of a highly publicized marriage."
    },
    {
      year: "2014",
      text: "Media executive Kris Jenner finalizes divorce from Olympian Bruce Jenner after a Los Angeles judge signs their settlement judgment."
    },
    {
      year: "2018",
      text: "Television medium Theresa Caputo ends marriage to longtime husband Larry Caputo after twenty-eight years together as a married couple."
    },
    {
      year: "2020",
      text: "Actress Tisha Campbell dissolves marriage with actor Duane Martin when a California court grants their final divorce judgment."
    }
  ],
  historicalFigures: {
    authors: [
      {
        name: "Václav Havel",
        year: "1936 — 2011",
        description: "Czech playwright, dissident essayist, and post-communist president.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Vaclav_Havel.jpg/500px-Vaclav_Havel.jpg",
        article: dec18DeathsArticles.dec18_death_vaclav_havel
      }
    ],
    scientists: [
      {
        name: "J. J. Thomson",
        year: "1856 — 1940",
        description: "British physicist who discovered the electron and neon isotopes.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/J.J_Thomson.jpg/500px-J.J_Thomson.jpg",
        article: dec18BirthdaysArticles.dec18_bday_jj_thomson
      },
      {
        name: "Jean-Baptiste Lamarck",
        year: "1744 — 1829",
        description: "French naturalist who coined biology and invertebrate taxonomy.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Jean-Baptiste_de_Lamarck.jpg/500px-Jean-Baptiste_de_Lamarck.jpg",
        article: dec18DeathsArticles.dec18_death_lamarck
      },
      {
        name: "Richard Owen",
        year: "1804 — 1892",
        description: "Victorian anatomist who named Dinosauria and founded London's Natural History Museum.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Richard_Owen_original.jpg/500px-Richard_Owen_original.jpg",
        article: dec18DeathsArticles.dec18_death_richard_owen
      }
    ],
    revolutionaries: [
      {
        name: "Steve Biko",
        year: "1946 — 1977",
        description: "South African anti-apartheid thinker who led Black Consciousness.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Steve_Biko_on_Flyer_for_Steve_Biko_Memorial_at_the_Carver_Cultural_Center.jpg/500px-Steve_Biko_on_Flyer_for_Steve_Biko_Memorial_at_the_Carver_Cultural_Center.jpg",
        article: dec18BirthdaysArticles.dec18_bday_steve_biko
      }
    ],
    kings: [
      {
        name: "Queen Christina of Sweden",
        year: "1626 — 1689",
        description: "Swedish monarch who abdicated in 1654 and patronized Baroque arts in Rome.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Swedish_queen_Drottning_Kristina_portrait_by_S%C3%A9bastien_Bourdon_stor.jpg/500px-Swedish_queen_Drottning_Kristina_portrait_by_S%C3%A9bastien_Bourdon_stor.jpg",
        article: dec18BirthdaysArticles.dec18_bday_queen_christina
      }
    ],
    inventors: [
      {
        name: "Antonio Stradivari",
        year: "1644 — 1737",
        description: "Master Cremonese violin, viola, and cello maker of the Golden Period.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Copy_of_portrait_possibly_depicting_Antonio_Stradivari_%28cropped%29.jpg/500px-Copy_of_portrait_possibly_depicting_Antonio_Stradivari_%28cropped%29.jpg",
        article: dec18DeathsArticles.dec18_death_antonio_stradivari
      }
    ],
    notable: [
      {
        name: "Willy Brandt",
        year: "1913 — 1992",
        description: "West German Chancellor and 1971 Nobel Peace Prize laureate.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Bundesarchiv_B_145_Bild-F057884-0009%2C_Willy_Brandt.jpg/500px-Bundesarchiv_B_145_Bild-F057884-0009%2C_Willy_Brandt.jpg",
        article: dec18BirthdaysArticles.dec18_bday_willy_brandt
      },
      {
        name: "Paul Klee",
        year: "1879 — 1940",
        description: "Bauhaus modernist painter and color theorist.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Paul_Klee_by_Hugo_Erfurth%2C_1922.jpg/500px-Paul_Klee_by_Hugo_Erfurth%2C_1922.jpg",
        article: dec18BirthdaysArticles.dec18_bday_paul_klee
      },
      {
        name: "Ty Cobb",
        year: "1886 — 1961",
        description: "Detroit Tigers Hall of Famer with a .366 lifetime batting average.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/1913_Ty_Cobb_portrait_photo.png/500px-1913_Ty_Cobb_portrait_photo.png",
        article: dec18BirthdaysArticles.dec18_bday_ty_cobb
      },
      {
        name: "Bobby Jones",
        year: "1902 — 1971",
        description: "Golf Grand Slam amateur champion and co-founder of Augusta National.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Bobby_Jones_c1921.jpg/500px-Bobby_Jones_c1921.jpg",
        article: dec18DeathsArticles.dec18_death_bobby_jones
      }
    ]
  },
  quote: {
    text: "Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.",
    author: "Martin Luther King Jr."
  },
  quotes: [
    {
      text: "Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.",
      author: "Martin Luther King Jr."
    },
    {
      text: "I learned that courage was not the absence of fear, but the triumph over it. The brave man is not he who does not feel afraid, but he who conquers that fear.",
      author: "Nelson Mandela"
    },
    {
      text: "Imagination is more important than knowledge. For knowledge is limited, whereas imagination embraces the entire world, stimulating progress, giving birth to evolution.",
      author: "Albert Einstein"
    },
    {
      text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
      author: "Marie Curie"
    }
  ],
  trending: [
    "Thirteenth Amendment",
    "Project SCORE",
    "Argentina World Cup 2022",
    "The Nutcracker Premiere",
    "Steven Spielberg"
  ],
  didYouKnow: {
    year: "1966",
    text: "Astronomer Richard Walker peers through a telescope and spots a faint inner moon orbiting Saturn near its rings. Scientists initially confuse his discovery with another nearby moon named Janus until researchers realize the two icy neighbors actually swap orbital paths without ever colliding."
  },
  funFact: {
    year: "1932",
    text: "Bitter snowstorms force National Football League officials to move a championship tiebreaker between Chicago and Portsmouth indoors into Chicago Stadium. Players battle on a cramped eighty-yard circus dirt floor, and that unusual setting inspires rulemakers to add hash marks and goal-line goalposts."
  },
  sidebar: {
    famousBirthdaysThroughAges: [
      {
        year: "1626 — 1689",
        name: "Queen Christina of Sweden",
        description: "Monarch of Sweden",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Swedish_queen_Drottning_Kristina_portrait_by_S%C3%A9bastien_Bourdon_stor.jpg/500px-Swedish_queen_Drottning_Kristina_portrait_by_S%C3%A9bastien_Bourdon_stor.jpg",
        article: dec18BirthdaysArticles.dec18_bday_queen_christina
      },
      {
        year: "1856 — 1940",
        name: "J. J. Thomson",
        description: "British physicist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/J.J_Thomson.jpg/500px-J.J_Thomson.jpg",
        article: dec18BirthdaysArticles.dec18_bday_jj_thomson
      },
      {
        year: "1879 — 1940",
        name: "Paul Klee",
        description: "Swiss-German painter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Paul_Klee_by_Hugo_Erfurth%2C_1922.jpg/500px-Paul_Klee_by_Hugo_Erfurth%2C_1922.jpg",
        article: dec18BirthdaysArticles.dec18_bday_paul_klee
      },
      {
        year: "1886 — 1961",
        name: "Ty Cobb",
        description: "Baseball Hall of Famer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/1913_Ty_Cobb_portrait_photo.png/500px-1913_Ty_Cobb_portrait_photo.png",
        article: dec18BirthdaysArticles.dec18_bday_ty_cobb
      },
      {
        year: "1913 — 1992",
        name: "Willy Brandt",
        description: "West German Chancellor",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Bundesarchiv_B_145_Bild-F057884-0009%2C_Willy_Brandt.jpg/500px-Bundesarchiv_B_145_Bild-F057884-0009%2C_Willy_Brandt.jpg",
        article: dec18BirthdaysArticles.dec18_bday_willy_brandt
      },
      {
        year: "1946 — 1977",
        name: "Steve Biko",
        description: "Anti-apartheid leader",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Steve_Biko_on_Flyer_for_Steve_Biko_Memorial_at_the_Carver_Cultural_Center.jpg/500px-Steve_Biko_on_Flyer_for_Steve_Biko_Memorial_at_the_Carver_Cultural_Center.jpg",
        article: dec18BirthdaysArticles.dec18_bday_steve_biko
      }
    ],
    historicalFact: {
      text: "English merchants, lawyers, and clergymen conclude the Whitehall Conference in London by ruling that no law barred Jewish families from living in England, quietly clearing the way for Jewish communities to return legally.",
      year: "1655"
    },
    todaysStars: [
      {
        year: "1946",
        name: "Steven Spielberg",
        description: "American film director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg/500px-MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg",
        article: dec18CelebritiesArticles.dec18_celeb_steven_spielberg
      },
      {
        year: "1963",
        name: "Brad Pitt",
        description: "American actor and producer",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Brad_Pitt-69858.jpg/500px-Brad_Pitt-69858.jpg",
        article: dec18CelebritiesArticles.dec18_celeb_brad_pitt
      },
      {
        year: "1975",
        name: "Sia",
        description: "Australian singer-songwriter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Sia_%28cropped_2%29.jpg/500px-Sia_%28cropped_2%29.jpg",
        article: dec18CelebritiesArticles.dec18_celeb_sia
      },
      {
        year: "1978",
        name: "Katie Holmes",
        description: "American actress and director",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Katie_Holmes_at_the_2026_New_York_Film_Festival-094_%28cropped%29.jpg/500px-Katie_Holmes_at_the_2026_New_York_Film_Festival-094_%28cropped%29.jpg",
        article: dec18CelebritiesArticles.dec18_celeb_katie_holmes
      },
      {
        year: "1980",
        name: "Christina Aguilera",
        description: "American pop vocalist",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Christina_Aguilera_2019_Disney_Legends_Awards_Ceremony_D23_EXPO_2019_%2851440742748%29_%28cropped3%29.jpg/500px-Christina_Aguilera_2019_Disney_Legends_Awards_Ceremony_D23_EXPO_2019_%2851440742748%29_%28cropped3%29.jpg",
        article: dec18CelebritiesArticles.dec18_celeb_christina_aguilera
      },
      {
        year: "2001",
        name: "Billie Eilish",
        description: "American singer-songwriter",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/BillieEilishO2140725-39_-_54665577407_%28cropped%29.jpg/500px-BillieEilishO2140725-39_-_54665577407_%28cropped%29.jpg",
        article: dec18CelebritiesArticles.dec18_celeb_billie_eilish
      }
    ],
    inventionArchive: [
      {
        year: "1883",
        text: "Inventor William Irwin Allinder invents a descending cage fire escape with counterweighted pulleys to rescue occupants safely from burning multistory city buildings."
      },
      {
        year: "1930",
        text: "India's railway chief engineer opens Bombay Central station in Mumbai as a grand Art Deco long-distance passenger rail terminus serving western India."
      },
      {
        year: "1970",
        text: "Aerospace consortium Airbus Industrie forms in France and Germany and designs commercial widebody passenger jetliners to compete globally in civil aviation."
      },
      {
        year: "1999",
        text: "Space agency NASA launches the Terra Earth-observing satellite from California to monitor climate trends, cloud shifts, wildfires, and global ocean temperatures."
      },
      {
        year: "2016",
        text: "Transit operator Wuppertaler Stadtwerke introduces Generation 15 suspended electric railcars onto Germany's historic monorail to boost daily commuter capacity."
      },
      {
        year: "2021",
        text: "India's defense research agency demonstrates the canisterized Agni-P ballistic missile during a successful coastal flight test conducted off eastern Odisha."
      }
    ],
    historicalRecords: [
      {
        year: "1898",
        text: "Aristocrat Gaston de Chasseloup-Laubat drives a Jeantaud electric car at 39.24 miles per hour near Paris to set the first official automobile speed record."
      },
      {
        year: "1965",
        text: "NASA astronauts Frank Borman and Jim Lovell splash down in Gemini 7 to complete a record human spaceflight endurance mission of nearly fourteen days."
      },
      {
        year: "1983",
        text: "Edmonton Oilers superstar Wayne Gretzky notches his hundredth season point in his thirty-fourth game against Winnipeg to set the fastest NHL scoring pace."
      },
      {
        year: "2020",
        text: "Six hundred synchronized drones illuminate Tianjin's night sky with a twenty-six-minute animation of Vincent van Gogh paintings to claim a Guinness World Record."
      },
      {
        year: "2024",
        text: "Cultural scholars in Sharjah earn a Guinness World Record after publishing the 127-volume Historical Dictionary of the Arabic Language across 21.5 million words."
      }
    ]
  }
};
