///tilde invertida para coger objeto JSON a cadena que es asi como se recibe 
const jsonData = ` 
[
  {
    "cardsid": 4,
    "card_nameen": "Joseph",
    "card_nameeu": "Joseph",
    "category": "joseph",
    "card_descriptionen": "Joseph affects ONLY those in play on the board (not those in hand). Good 70% and bad 30%. Effect changes depend of the character that use the card",
    "card_descriptioneu": "Joseph affects BAKARRIK taulan jokoan daudenak (ez eskuan daudenak). Ona% 70 eta txarra% 30. Efektu-aldaketak txartelak erabiltzen duen karakterearen araberakoak dira",
    "rarity": "NULL",
    "type": "NULL",
    "quantity": 4,
    "border_small": 1,
    "border_big": "carta_joseph_con_nombre_grande.png",
    "img_small": 6,
    "img_big": 7,


    "attributes": [
      {
        "": null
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
    "type": "NULL",
    "quantity": 10,
    "border_small": "carta_comun_pequeña.png",
    "border_big": "carta_comun_con_nombre_grande.png",
    "img_small": 4,
    "img_big": 5,

    "attributes": [
      {
        "": null
      }
    ]
  },
  {
    "cardsid": 1,
    "card_nameen": "Lumberjack",
    "card_nameeu": "Egurgilea",
    "category": "minion",
    "card_descriptionen": "A lumberjack from distant lands. What could he be doing in a place like this? If equipped with the axe, due to his great skill in the art of logging, he intimidates the enemy, reducing their defense by 1.",
    "card_descriptioneu": "Lurralde urrunetako egurgilea. Zer egin zezakeen horrelako leku batean? Aizkoraz hornitzen bada, bere trebezia handia dela eta, etsaia beldurtzen du, hauen defentsa 1ekin murriztuz.",
    "rarity": "common",
    "type": "NULL",
    "quantity": 26,
    "border_small": "carta_rara_pequeña.png",
    "border_big": "carta_rara_con_nombre_grande.png",
    "img_small": 0,
    "img_big": 1,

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
    "cardsid": 6,
    "card_nameen": "Lumberjack",
    "card_nameeu": "Egurgilea",
    "category": "minion",
    "card_descriptionen": "A lumberjack from distant lands. What could he be doing in a place like this? If equipped with the axe, due to his great skill in the art of logging, he intimidates the enemy, reducing their defense by 1.",
    "card_descriptioneu": "Lurralde urrunetako egurgilea. Zer egin zezakeen horrelako leku batean? Aizkoraz hornitzen bada, bere trebezia handia dela eta, etsaia beldurtzen du, hauen defentsa 1ekin murriztuz.",
    "rarity": "common",
    "type": "NULL",
    "quantity": 26,
    "border_small": "carta_rara_pequeña.png",
    "border_big": "carta_rara_con_nombre_grande.png",
    "img_small": 0,
    "img_big": 1,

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
    "cardsid": 5,
    "card_nameen": "X.G",
    "card_nameeu": "X.G",
    "category": "character",
    "card_descriptionen": "A native of the city of evil tongues, The Scholar X.G is a being incapable of controlling his anger in adverse situations. He comes from a family of magicians dedicated to goldsmithing of reflective material.",
    "card_descriptioneu": "Erudito X.G, hizkuntza gaiztoak dituen hiriko jaioterria, egoera zailetan bere haserrea kontrolatzeko gai ez den izaki bat da. Material gogoetatsuaren urregintzan diharduen mago-familia batetik dator.",
    "rarity": "NULL",
    "type": "NULL",
    "quantity": 4,
    "border_small": "carta_character_pequeña.png",
    "border_big": "carta_character_con_nombre_grande.png",
    "img_small": 8,
    "img_big": 9,

    "attributes": [
      {
        "": null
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
    "quantity": 10,
    "border_small": "carta_rara_pequeña.png",
    "border_big": "carta_rara_con_nombre_grande.png",
    "img_small": 2,
    "img_big": 3,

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
  }
]`;


  //console.log(typeof jsonData); //cadena de string

  export const cardData = JSON.parse(jsonData); ///con esto pasamos la cadena json a objeto JS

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