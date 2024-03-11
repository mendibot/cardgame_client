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
        let cardsId;
        let nameEn;
        let nameEu;
        let category;
        let cardDescriptionEn;
        let cardDescriptionEu;
        let rarity;
        let type;

        let smallBorder;
        let bigBorder;
        let smallImg;
        let bigImg;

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
            

            if (cardId === this.cardData[i].cardsid)
            {
                category = this.cardData[i].category
            
                switch(category)
                {
                    case "minion":

                    cardsId = this.cardData[i].cardsid;
                    nameEn = this.cardData[i].card_nameen;
                    nameEu = this.cardData[i].card_nameeu;
                    cardDescriptionEn = this.cardData[i].card_descriptionen;
                    cardDescriptionEu = this.cardData[i].card_descriptioneu;
                    rarity = this.cardData[i].rarity;
                    type = this.cardData[i].type;

                    smallBorder = this.cardData[i].border_small;
                    bigBorder = this.cardData[i].border_big;
                    smallImg = this.cardData[i].img_small;
                    bigImg = this.cardData[i].img_big;

                    attributes = this.cardData[i].attributes;
                    attack = attributes[0].atk;
                    defense = attributes[1].def;
                    hp = attributes[2].hp;
                    

                    card = new Minion (cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, attack, defense, hp);
                    break;



                    case "event":

                    cardId = this.cardData[i].cardsid;
                    nameEn = this.cardData[i].card_nameen;
                    nameEu = this.cardData[i].card_nameeu;
                    cardDescriptionEn = this.cardData[i].card_descriptionen;
                    cardDescriptionEu = this.cardData[i].card_descriptioneu;
                    rarity = this.cardData[i].rarity;

                    smallBorder = this.cardData[i].border_small;
                    bigBorder = this.cardData[i].border_big;
                    smallImg = this.cardData[i].img_small;
                    bigImg = this.cardData[i].img_big;

                    card = new Event (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity);
                    break;



                    case "weapon":

                    cardId = this.cardData[i].cardsid;
                    nameEn = this.cardData[i].card_nameen;
                    nameEu = this.cardData[i].card_nameeu;
                    cardDescriptionEn = this.cardData[i].card_descriptionen;
                    cardDescriptionEu = this.cardData[i].card_descriptioneu;
                    rarity = this.cardData[i].rarity;
                    type = this.cardData[i].type;
                    attributes = this.cardData[i].attributes;
                    attack = attributes[0].atk;
                    block = attributes[1].blk;
                    durability = attributes[2].dur;
                    turnForUse = attributes[3].turns_for_use;
                    amount = attributes[4].amount;

                    smallBorder = this.cardData[i].border_small;
                    bigBorder = this.cardData[i].border_big;
                    smallImg = this.cardData[i].img_small;
                    bigImg = this.cardData[i].img_big;
                    
                    card = new Weapon (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity, type, attack, block, durability, turnForUse, amount)
                    break;



                    case "joseph":

                    cardId = this.cardData[i].cardsid;
                    nameEn = this.cardData[i].card_nameen;
                    nameEu = this.cardData[i].card_nameeu;
                    cardDescriptionEn = this.cardData[i].card_descriptionen;
                    cardDescriptionEu = this.cardData[i].card_descriptioneu;

                    smallBorder = this.cardData[i].border_small;
                    bigBorder = this.cardData[i].border_big;
                    smallImg = this.cardData[i].img_small;
                    bigImg = this.cardData[i].img_big;

                    card = new Joseph (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu);
                    break;



                    case "character":

                    cardId = this.cardData[i].cardsid;
                    nameEn = this.cardData[i].card_nameen;
                    nameEu = this.cardData[i].card_nameeu;
                    cardDescriptionEn = this.cardData[i].card_descriptionen;
                    cardDescriptionEu = this.cardData[i].card_descriptioneu;

                    smallBorder = this.cardData[i].border_small;
                    bigBorder = this.cardData[i].border_big;
                    smallImg = this.cardData[i].img_small;
                    bigImg = this.cardData[i].img_big;

                    card = new Character (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu);
                    break;
                    

                }

            }
            

            
        }
        return card; 

        
    }

}



   
    
        