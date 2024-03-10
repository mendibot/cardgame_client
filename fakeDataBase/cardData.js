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
    "cardsid": 3,
    "card_nameen": "Grease Barrel",
    "card_nameeu": "Koipe upela",
    "category": "event",
    "card_descriptionen": "You throw a grease barrel at the selected opponent, causing them to slip and move back one space.",
    "card_descriptioneu": "Bota koipe-upel bat hautatutako aurkariari, irristarazi eta espazio bat atzerantz mugiaraziz.",
    "rarity": "common",
    "type": "NULL",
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
    "cardsid": 1,
    "card_nameen": "Lumberjack",
    "card_nameeu": "Egurgilea",
    "category": "minion",
    "card_descriptionen": "A lumberjack from distant lands. What could he be doing in a place like this? If equipped with the axe, due to his great skill in the art of logging, he intimidates the enemy, reducing their defense by 1.",
    "card_descriptioneu": "Lurralde urrunetako egurgilea. Zer egin zezakeen horrelako leku batean? Aizkoraz hornitzen bada, bere trebezia handia dela eta, etsaia beldurtzen du, hauen defentsa 1ekin murriztuz.",
    "rarity": "rare",
    "type": "NULL",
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
    "cardsid": 5,
    "card_nameen": "X.G",
    "card_nameeu": "X.G",
    "category": "character",
    "card_descriptionen": "A native of the city of evil tongues, The Scholar X.G is a being incapable of controlling his anger in adverse situations. He comes from a family of magicians dedicated to goldsmithing of reflective material.",
    "card_descriptioneu": "Erudito X.G, hizkuntza gaiztoak dituen hiriko jaioterria, egoera zailetan bere haserrea kontrolatzeko gai ez den izaki bat da. Material gogoetatsuaren urregintzan diharduen mago-familia batetik dator.",
    "rarity": "NULL",
    "type": "NULL",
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
    "cardsid": 2,
    "card_nameen": "Metal Cutlery",
    "card_nameeu": "Metalezko mahai-tresnak",
    "category": "weapon",
    "card_descriptionen": "You find metal cutlery on the surrounding tables and start throwing them until you run out.",
    "card_descriptioneu": "Inguruko mahaietan metalezko mahai-tresnak aurkitzen dituzu, eta amaitu arte botatzen hasten zara.",
    "rarity": "rare",
    "type": "range",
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
        "turns for use": 1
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