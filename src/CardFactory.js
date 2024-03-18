import Minion from "./Minion.js";
import Event from "./Event.js";
import Weapon from "./Weapon.js";
import Joseph from "./Joseph.js";
import Character from "./Character.js";

export let repeats = 0;
export default class CardFactory {


    constructor (cardData)
    {
        this.cardData = cardData;
    }

    createCard (cardId)
    {
        let card;
        let idCard;
        let nameEn;
        let nameEu;
        let category;
        let cardDescriptionEn;
        let cardDescriptionEu;
        let rarity;
        let type;
        let quantity;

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
            
            for(let j = 0; j < this.cardData[i].quantity; j++)
                    
                

                if (cardId === this.cardData[i].cardsid)
                {
                    category = this.cardData[i].category
                    repeats++;
                
                    switch(category)
                    {
                        case "minion":
                            
                            idCard = repeats;
                            cardId = this.cardData[i].cardsid;
                            nameEn = this.cardData[i].card_nameen;
                            nameEu = this.cardData[i].card_nameeu;
                            cardDescriptionEn = this.cardData[i].card_descriptionen;
                            cardDescriptionEu = this.cardData[i].card_descriptioneu;
                            rarity = this.cardData[i].rarity;
                            quantity = this.cardData[i].quantity;                        

                            smallBorder = this.cardData[i].border_small;
                            bigBorder = this.cardData[i].border_big;
                            smallImg = this.cardData[i].img_small;
                            bigImg = this.cardData[i].img_big;

                            attributes = this.cardData[i].attributes;
                            attack = attributes[0].atk;
                            defense = attributes[1].def;
                            hp = attributes[2].hp;

                            card = new Minion (cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, quantity, attack, defense, hp,smallImg,bigImg, idCard);
                        
                            break;



                        case "event":
                            idCard = repeats;
                            cardId = this.cardData[i].cardsid;
                            nameEn = this.cardData[i].card_nameen;
                            nameEu = this.cardData[i].card_nameeu;
                            cardDescriptionEn = this.cardData[i].card_descriptionen;
                            cardDescriptionEu = this.cardData[i].card_descriptioneu;
                            rarity = this.cardData[i].rarity;
                            quantity = this.cardData[i].quantity;

                            smallBorder = this.cardData[i].border_small;
                            bigBorder = this.cardData[i].border_big;
                            smallImg = this.cardData[i].img_small;
                            bigImg = this.cardData[i].img_big;

                            card = new Event (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity, quantity,smallImg,bigImg, idCard);
            
                            break;



                        case "weapon":
                            idCard = repeats;
                            cardId = this.cardData[i].cardsid;
                            nameEn = this.cardData[i].card_nameen;
                            nameEu = this.cardData[i].card_nameeu;
                            cardDescriptionEn = this.cardData[i].card_descriptionen;
                            cardDescriptionEu = this.cardData[i].card_descriptioneu;
                            rarity = this.cardData[i].rarity;
                            quantity = this.cardData[i].quantity;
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
                            
                            
                            card = new Weapon (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity, quantity, type, attack, block, durability, turnForUse, amount,smallImg,bigImg, idCard)
                            break;



                        case "joseph":
                            idCard = repeats;
                            cardId = this.cardData[i].cardsid;
                            nameEn = this.cardData[i].card_nameen;
                            nameEu = this.cardData[i].card_nameeu;
                            cardDescriptionEn = this.cardData[i].card_descriptionen;
                            cardDescriptionEu = this.cardData[i].card_descriptioneu;
                            quantity = this.cardData[i].quantity;
                            smallBorder = this.cardData[i].border_small;
                            bigBorder = this.cardData[i].border_big;
                            smallImg = this.cardData[i].img_small;
                            bigImg = this.cardData[i].img_big;

                            card = new Joseph (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity,smallImg,bigImg, idCard);
                            break;



                        case "character":
                            idCard = repeats;
                            cardId = this.cardData[i].cardsid;
                            nameEn = this.cardData[i].card_nameen;
                            nameEu = this.cardData[i].card_nameeu;
                            cardDescriptionEn = this.cardData[i].card_descriptionen;
                            cardDescriptionEu = this.cardData[i].card_descriptioneu;
                            quantity = this.cardData[i].quantity;
                            smallBorder = this.cardData[i].border_small;
                            bigBorder = this.cardData[i].border_big;
                            smallImg = this.cardData[i].img_small;
                            bigImg = this.cardData[i].img_big;
                            

                            card = new Character (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity,smallImg,bigImg, idCard);
                            break;
                        
                        
                    }
                    console.log(card);
                }
                
        }
        
        
        return card;   
    }



}    