import Minion from "./Minion.js";
import Event from "./Event.js";
import Weapon from "./Weapon.js";
import Joseph from "./Joseph.js";
import Character from "./Character.js";


export default class CardFactory {


    constructor (cardData)
    {
        this.cardData = cardData;
    }

    createCard (cardId)
    {
        let card;
        let nameEn;
        let nameEu;
        let category;
        let cardDescriptionEn;
        let cardDescriptionEu;
        let rarity;
        let type;
        let attributes = [];
        let life;
        let attack;
        let defense;
        let hp;
        let block; 
        let durability;
        let turnForUse;
        let amount;



        for (let i = 0; i < this.cardData.length; ++i)
        {
            

            if (cardId === this.cardData[i].cardId)
            {
                category = this.cardData[i].category
            
                switch(category)
                {
                    case "minion":

                    cardId = cardData[i].cardId;
                    nameEn = cardData[i].nameEn;
                    nameEu = cardData[i].nameEu;
                    cardDescriptionEn = cardData[i].cardDescriptionEn;
                    cardDescriptionEu = cardData[i].cardDescriptionEu;
                    rarity = cardData[i].rarity;
                    type = cardData[i].type;
                    attributes = cardData[i].attributes;
                    life = attributes[1];
                    attack = attributes[2];
                    passive = attributes[3];
                    

                    card = new Minion (cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, attack, defense, hp);
                    break;



                    case "event":

                    cardId = cardData[i].cardId;
                    nameEn = cardData[i].nameEn;
                    nameEu = cardData[i].nameEu;
                    cardDescriptionEn = cardData[i].cardDescriptionEn;
                    cardDescriptionEu = cardData[i].cardDescriptionEu;
                    rarity = cardData[i].rarity;
                    type = cardData[i].type;
                    attributes = cardData[i].attributes;

                    card = new Event (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity);
                    break;



                    case "weapon":

                    cardId = cardData[i].cardId;
                    nameEn = cardData[i].nameEn;
                    nameEu = cardData[i].nameEu;
                    cardDescriptionEn = cardData[i].cardDescriptionEn;
                    cardDescriptionEu = cardData[i].cardDescriptionEu;
                    rarity = cardData[i].rarity;
                    type = cardData[i].type;
                    attributes = cardData[i].attributes;
                    
                    card = new Weapon (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity, type, attack, block, durability, turnForUse, amount)
                    break;



                    case "joseph":

                    cardId = cardData[i].cardId;
                    nameEn = cardData[i].nameEn;
                    nameEu = cardData[i].nameEu;
                    cardDescriptionEn = cardData[i].cardDescriptionEn;
                    cardDescriptionEu = cardData[i].cardDescriptionEu;

                    card = new Joseph (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu);
                    break;



                    case "character":

                    cardId = cardData[i].cardId;
                    nameEn = cardData[i].nameEn;
                    nameEu = cardData[i].nameEu;
                    cardDescriptionEn = cardData[i].cardDescriptionEn;
                    cardDescriptionEu = cardData[i].cardDescriptionEu;

                    card = new Character (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu);
                    break;
                    

                }

            }
            

            return card; 
        }
        
    }

}



   
    
        