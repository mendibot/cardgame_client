///tilde invertida para coger objeto JSON a cadena que es asi como se recibe 
const jsonData = ` 
[
  {
    "cardsid": 1,
    "card_nameen": "Lumberjack",
    "card_nameeu": "Egurgilea",
    "category": "minion",
    "card_descriptionen": "A lumberjack from distant lands. What could he be doing in a place like this? If equipped with the axe, due to his great skill in the art of logging, he intimidates the enemy, reducing their defense by 1.",
    "card_descriptioneu": "Lurralde urrunetako egurgilea. Zer egin zezakeen horrelako leku batean? Aizkoraz hornitzen bada, bere trebezia handia dela eta, etsaia beldurtzen du, hauen defentsa 1ekin murriztuz.",
    "rarity": "common",
    "type": null,
    "quantity": 4,
    "border_small": "carta_rara_pequeña.png",
    "border_big": "carta_rara_con_nombre_grande.png",
    "img_small": "img_leñador_pequeña.png",
    "img_big": "img_leñador_grande.png",

    "attributes": [
      {
        "atk": 12
      },
      {
        "def": 5
      },
      {
        "hp": 10
      }
    ]
  },
  {
    "cardsid": 2,
    "card_nameen": "Metal Cutlery",
    "card_nameeu": "Metalezko mahai-tresnak",
    "category": "weapon",
    "card_descriptionen": "You find metal cutlery on the surrounding tables and start throwing them until you run out.",
    "card_descriptioneu": "Inguruko mahaietan metalezko mahai-tresnak aurkitzen dituzu, eta amaitu arte botatzen hasten zara.",
    "rarity": "rare",
    "type": "range",
    "quantity": 8,
    "border_small": "carta_rara_pequeña.png",
    "border_big": "carta_rara_con_nombre_grande.png",
    "img_small": "img_cubieros_metal_pequeña.png",
    "img_big": "img_cubieros_metal_grande.png",

    "attributes": [
      {
        "atk": 5
      },
      {
        "blk": 2
      },
      {
        "dur": 2
      },
      {
        "turns_for_use": 1
      },
      {
        "amount": 4
      }
    ]
  },
  {
    "cardsid": 3,
    "card_nameen": "Grease Barrel",
    "card_nameeu": "Koipe upela",
    "category": "event",
    "card_descriptionen": "You throw a grease barrel at the selected opponent, causing them to slip and move back one space.",
    "card_descriptioneu": "Bota koipe-upel bat hautatutako aurkariari, irristarazi eta espazio bat atzerantz mugiaraziz.",
    "rarity": "common",
    "type": null,
    "quantity": 10,
    "border_small": "carta_comun_pequeña.png",
    "border_big": "carta_comun_con_nombre_grande.png",
    "img_small": "img_barril_pequeña.png",
    "img_big": "img_barril_grande.png",
    
    "attributes": [
      {
        "": null
      }
    ]
  },

  {
    "cardsid": 4,
    "card_nameen": "Joseph",
    "card_nameeu": "Joseph",
    "category": "joseph",
    "card_descriptionen": "Joseph affects ONLY those in play on the board (not those in hand). Good 70% and bad 30%. Effect changes depend of the character that use the card",
    "card_descriptioneu": "Joseph affects BAKARRIK taulan jokoan daudenak (ez eskuan daudenak). Ona% 70 eta txarra% 30. Efektu-aldaketak txartelak erabiltzen duen karakterearen araberakoak dira",
    "rarity": null,
    "type": null,
    "quantity": 1,
    "border_small": "carta_joseph_pequeña.png",
    "border_big": "carta_joseph_con_nombre_grande.png",
    "img_small": "img_joseph_pequeña.png",
    "img_big": "img_joseph_grande.png",


    "attributes": [
      {
        "": null
      }
    ]
  },
  {
    "cardsid": 5,
    "card_nameen": "X.G",
    "card_nameeu": "X.G",
    "category": "character",
    "card_descriptionen": "A native of the city of evil tongues, The Scholar X.G is a being incapable of controlling his anger in adverse situations. He comes from a family of magicians dedicated to goldsmithing of reflective material.",
    "card_descriptioneu": "Erudito X.G, hizkuntza gaiztoak dituen hiriko jaioterria, egoera zailetan bere haserrea kontrolatzeko gai ez den izaki bat da. Material gogoetatsuaren urregintzan diharduen mago-familia batetik dator.",
    "rarity": null,
    "type": null,
    "quantity": 1,
    "border_small": "carta_character_pequeña.png",
    "border_big": "carta_character_con_nombre_grande.png",
    "img_small": "img_erudito_pequeña.png",
    "img_big": "img_erudito_grande.png",

    "attributes": [
      {
        "": null
      }
    ]
  },

  {
    "cardsid": 6,
    "card_nameen": "Aulkia",
    "card_nameeu": "Chair",
    "category": "weapon",
    "card_descriptionen": "You grab a chair from the tavern and hit the opponent with it. The chair breaks upon use.",
    "card_descriptioneu": "Hartu aulki bat tabernatik eta jo aurkariari. Aulkia hautsi egiten da.",
    "rarity": "common",
    "type": "melee",
    "quantity": 8,
    "border_small": "carta_comun_pequeña.png",
    "border_big": "carta_comun_con_nombre_grande.png",
    "img_small": "img_silla_pequeña.png",
    "img_big": "img_silla_grande.png",

    "attributes": [
      {
        "atk": 7
      },
      {
        "blk": 4
      },
      {
        "dur": 10
      },
      {
        "turns_for_use": 3
      },
      {
        "amount": null
      }
    ]
  },
  {
    "cardsid": 7,
    "card_nameen": "Ukulele",
    "card_nameeu": "Ukulele",
    "category": "weapon",
    "card_descriptionen": "You steal the ukulele from the tavern singer, a used wooden ukulele, and hit the opponent with it. As you do so, the ukulele breaks, so it does not cause much damage.",
    "card_descriptioneu": "Tabernako abeslariaren ukelelea lapurtu, eta aurkariari jo. Ukelea hausten denez, ez du kalte handirik eragiten.",
    "rarity": "common",
    "type": "melee",
    "quantity": 8 ,
    "border_small": "carta_comun_pequeña.png",
    "border_big": "carta_comun_con_nombre_grande.png",
    "img_small": "img_ukelele_pequeña.png",
    "img_big": "img_ukelele_grande.png",

    "attributes": [
      {
        "atk": 5
      },
      {
        "blk": 3
      },
      {
        "dur": 10
      },
      {
        "turns_for_use": 2
      },
      {
        "amount": null
      }
    ]
  },
  {
    "cardsid": 8,
    "card_nameen": "Angelo di Mortis",
    "card_nameeu": "Angelo di Mortis",
    "category": "character",
    "card_descriptionen": "Born into a wealthy family, he has always liked toys. His cousin Arthur Alonzo gave him an oil lamp, cor the one who liked to wander at dusk through the dark corridors of the family mansion.",
    "card_descriptioneu": "Familia aberats batean jaioa, beti gustatu izan zaizkio jostailuak. Arthur Alonzo lehengusuak olio-lanpara bat oparitu zion, iluntzean, familiaren etxea. Misterioaren zalea zen, baina beldur pixka bat.",
    "rarity": null,
    "type": null,
    "quantity": 1,
    "border_small": "carta_character_pequeña.png",
    "border_big": "carta_character_con_nombre_grande.png",
    "img_small": "img_angelo_pequeña.png",
    "img_big": "img_angelo_grande.png",

    "attributes": [
      {
        "": null
      }
    ]
  },
  {
    "cardsid": 9,
    "card_nameen": "Lucretia",
    "card_nameeu": "Lucretia",
    "category": "character",
    "card_descriptionen": "Lucretia was born into a family of carnies. Abandoned at five years old In the inhospitable lands of the east, he learned to survive in the harshest loneliness deep He mastered the arts of the most rudimentary crafts and to know in depth the fauna and flora of the land.",
    "card_descriptioneu": "Ferialari-familia batean jaio zen Lucretia. Bost urterekin abandonatua ekialdeko lur babesgabeetan, bakardaderik bakartienean bizitzen ikasi zuen. sakona. Eskulangintzako arterik oinarrizkoenak menderatu zituen eta lurreko fauna eta flora sakon ezagutzeko.",
    "rarity": null,
    "type": null,
    "quantity": 1,
    "border_small": "carta_character_pequeña.png",
    "border_big": "carta_character_con_nombre_grande.png",
    "img_small": "img_lucretia_pequeña.png",
    "img_big": "img_lucretia_grande.png",

    "attributes": [
      {
        "": null
      }
    ]
  },
  {
    "cardsid": 10,
    "card_nameen": "The Decrepit Trone",
    "card_nameeu": "The Decrepit Trone",
    "category": "character",
    "card_descriptionen": "In their chambers, the nobles kept a colossal wooden chair solid oak with a multitude of engravings, the work of a great craftsman carpenter. Any guest of honor was taken to glimpse his gloss, who even dared to bow to him when they captured the magical essence it gave off.",
    "card_descriptioneu": "Bere kameretan, nobleek haritzezko zur-aulki trinko bat gordetzen zuten, hainbat grabaturekin: artisau-arotz handi baten lana. Ohorezko edozein gonbidatuk ikusi zuen bere distira, eta, gainera, aireratu zuen esentzia magikoa harrapatu zutenean, haren aurrean makurtzen ere ausartu zen.",
    "rarity": null,
    "type": null,
    "quantity": 1,
    "border_small": "carta_character_pequeña.png",
    "border_big": "carta_character_con_nombre_grande.png",
    "img_small": "img_trono_decrepito_pequeña.png",
    "img_big": "img_trono_decrepito_grande.png",

    "attributes": [
      {
        "": null
      }
    ]
  },
  {
    "cardsid": 11,
    "card_nameen": "Pazu Bizups",
    "card_nameeu": "Pazu Bizups",
    "category": "minion",
    "card_descriptionen": "Sometimes when killed, he retains 1 HP due to bicep reserves (5% chance). A lover of Lucretia, a short but quite resilient minion.",
    "card_descriptioneu": "Batzuetan, hiltzen dutenean, 1 HP izaten du, bipedo-erreserbak direla eta (%5eko probabilitatea). Gracietiako maitale bat, minoi labur baina nahiko gogorra.",
    "rarity": "common",
    "type": null,
    "quantity": 2,
    "border_small": "carta_comun_pequeña.png",
    "border_big": "carta_comun_con_nombre_grande.png",
    "img_small": "img_pazus_bizups_pequeña.png",
    "img_big": "img_pazus_bizups_grande.png",

    "attributes": [
      {
        "atk": 10
      },
      {
        "def": 5
      },
      {
        "hp": 10
      }
    ]
  },
  {
    "cardsid": 12,
    "card_nameen": "Ozantus",
    "card_nameeu": "Ozantus",
    "category": "minion",
    "card_descriptionen": "Crazy and selfish. Passive ability: He attacks with his finger, and being drunk, sometimes he has +1 ATK if he aims well or not.",
    "card_descriptioneu": "Zoroa eta berekoia. Ahalmen pasiboa: Hatzarekin egiten du eraso, eta mozkortuta dago; batzuetan +1 ATK du ondo apuntatzen badu edo ez.",
    "rarity": "common",
    "type": null,
    "quantity": 2,
    "border_small": "carta_comun_pequeña.png",
    "border_big": "carta_comun_con_nombre_grande.png",
    "img_small": "img_ozantus_pequeña.png",
    "img_big": "img_ozantus_grande.png",

    "attributes": [
      {
        "atk": 10
      },
      {
        "def": 5
      },
      {
        "hp": 10
      }
    ]
  }  
]`;


  //console.log(typeof jsonData); //cadena de string

  export const cardData1 = JSON.parse(jsonData); ///con esto pasamos la cadena json a objeto JS
  console.log(cardData1);
  /*console.log (typeof cardData); //cadena objeto JS

  let cardsId = 1;
  let matches = false;

  for (let i = 0; i < cardData.length; i++)
  {
    if (cardsId === cardData[i].cardsid)
    {
      matches = true;
    }
  }

  console.log (matches);*/




// insert into effects (duration, state, name_en, name_eu, description_en, description_eu) values (0, true, 'displacement', 'desplazamendua',
// 'This effect moves the selected minion in one direction.',
// 'Efektu horrek hautatutako minioia norabide batean mugitzen du.');

// insert into  stat_modifiers (attributeid, value, name_en, name_eu, description_en, description_eu) values (2, 1, 'defense reduction', 'defentsaren murrizketa',
// 'Reduces the target's defense, causing it to take more damage.',
// 'Helburuaren defentsa murrizten du, eta gehiago kaltetzen du.');

// insert into  stat_modifiers (attributeid, value, name_en, name_eu, description_en, description_eu) values (2, 1, 'defense reduction', 'defentsaren murrizketa',
// 'Reduces the target's defense, causing it to take more damage.',
// 'Helburuaren defentsa murrizten du, eta gehiago kaltetzen du.');

// insert into  stat_modifiers (attributeid, value, name_en, name_eu, description_en, description_eu) values (2, 1, 'defense reduction', 'defentsaren murrizketa',
// 'Reduces the target's defense, causing it to take more damage.',
// 'Helburuaren defentsa murrizten du, eta gehiago kaltetzen du.');

// insert into attributes (name_en, name_eu, description_en, description_eu) values ('atk', 'min', 'It is the statistic that determines the damage.', 'Kaltea zehazten duen estatistika da.');
// insert into attributes (name_en, name_eu, description_en, description_eu) values ('def', 'def', 'It is the statistic that determines how much damage you receive.', 'Zenbat kalte jasotzen duen zehazten duen estatistika da.');
// insert into attributes (name_en, name_eu, description_en, description_eu) values ('hp', 'biz', 'It is the amount of life you have.', 'Zenbat bizitza duzun esaten duen estatistika da.');
// insert into attributes (name_en, name_eu, description_en, description_eu) values ('blk', 'blk', 'It is the amount of damage the weapon blocked.', 'Armak blokeatze duen kaltea da.');
// insert into attributes (name_en, name_eu, description_en, description_eu) values ('dur', 'iraun', 'Is the amount of damage the weapon can take before breaking.', 'Hautsi aurretik armak har dezakeen kaltea da.');
// insert into attributes (name_en, name_eu, description_en, description_eu) values ('turns for use', 'erabiltzeko txandak', 'This statistic determines the number of turns this weapon or event needs to be used.', 'Estatistika horrek zehazten du arma edo gertaera horrek zenbat itzuli behar dituen.');
// insert into attributes (name_en, name_eu, description_en, description_eu) values ('amount', 'kopurua', 'It is the number of times you can use this weapon before it breaks.', 'Zenbat aldiz erabil dezakezun arma hori hautsi aurretik.');

// insert into card_attributes (value, cardsid, attributeid) values (5, 2, 1);
// insert into card_attributes (value, cardsid, attributeid) values (2, 2, 4);
// insert into card_attributes (value, cardsid, attributeid) values (2, 2, 5);
// insert into card_attributes (value, cardsid, attributeid) values (1, 2, 6);
// insert into card_attributes (value, cardsid, attributeid) values (4, 2, 7);

// insert into card_eff (cardsid, effectid) values (3, 1);

// insert into card_stats_mod (cardsid, stat_modid) values (4, 1);