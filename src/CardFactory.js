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

                    cardId = this.cardData[i].cardId;
                    nameEn = this.cardData[i].nameEn;
                    nameEu = this.cardData[i].nameEu;
                    cardDescriptionEn = this.cardData[i].cardDescriptionEn;
                    cardDescriptionEu = this.cardData[i].cardDescriptionEu;
                    rarity = this.cardData[i].rarity;
                    type = this.cardData[i].type;
                    attributes = this.cardData[i].attributes;
                    attack = attributes[1];
                    defense = attributes[2];
                    hp = attributes[3];
                    

                    card = new Minion (cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, attack, defense, hp);
                    break;



                    case "event":

                    cardId = this.cardData[i].cardId;
                    nameEn = this.cardData[i].nameEn;
                    nameEu = this.cardData[i].nameEu;
                    cardDescriptionEn = this.cardData[i].cardDescriptionEn;
                    cardDescriptionEu = this.cardData[i].cardDescriptionEu;
                    rarity = this.cardData[i].rarity;

                    card = new Event (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity);
                    break;



                    case "weapon":

                    cardId = this.cardData[i].cardId;
                    nameEn = this.cardData[i].nameEn;
                    nameEu = this.cardData[i].nameEu;
                    cardDescriptionEn = this.cardData[i].cardDescriptionEn;
                    cardDescriptionEu = this.cardData[i].cardDescriptionEu;
                    rarity = this.cardData[i].rarity;
                    type = this.cardData[i].type;
                    attributes = this.cardData[i].attributes;
                    attack = attributes[1];
                    block = attributes[2];
                    durability = attributes[3];
                    turnForUse = attributes[4];
                    amount = attributes[5];
                    
                    card = new Weapon (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity, type, attack, block, durability, turnForUse, amount)
                    break;



                    case "joseph":

                    cardId = this.cardData[i].cardId;
                    nameEn = this.cardData[i].nameEn;
                    nameEu = this.cardData[i].nameEu;
                    cardDescriptionEn = this.cardData[i].cardDescriptionEn;
                    cardDescriptionEu = this.cardData[i].cardDescriptionEu;

                    card = new Joseph (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu);
                    break;



                    case "character":

                    cardId = this.cardData[i].cardId;
                    nameEn = this.cardData[i].nameEn;
                    nameEu = this.cardData[i].nameEu;
                    cardDescriptionEn = this.cardData[i].cardDescriptionEn;
                    cardDescriptionEu = this.cardData[i].cardDescriptionEu;

                    card = new Character (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu);
                    break;
                    

                }

            }
            

            return card; 
        }
        
    }

}



   
    
        