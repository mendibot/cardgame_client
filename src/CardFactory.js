import Minion from "./Minion.js";
import Event from "./Event.js";
import Weapon from "./Weapon.js";
import Joseph from "./Joseph.js";
import Character from "./Character.js";

//export let repeats = 0;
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
        let quantity;

        let smallBorder;
        let bigBorder;
        let smallImg;
        let bigImg;

        let attributes = [];
        let attack;
        let defense;
        let hp;
        let baseAttack;
        let baseDefense; 
        let baseHp;
        let block; 
        let durability;
        let turnForUse;
        let amount;
        let baseBlock;
        let baseDurability; 
        let baseTurnForUse;
        let baseAmount;
        let duration;
        let baseDuration;

console.log(this.cardData);
        for (let i = 0; i < this.cardData.length; ++i)
        {
            
           //for(let j = 0; j < this.cardData[i].quantity; j++)
                    
                

                if (cardId === this.cardData[i].cardsid)
                {
                    category = this.cardData[i].category
                    //repeats++;
                
                    switch(category)
                    {
                        case "minion":
                            
                            //idCard = repeats;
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
                            baseAttack = attributes[0].atk;
                            baseDefense = attributes[1].def;
                            baseHp = attributes[2].hp;

                            card = new Minion (cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, smallImg,bigImg, rarity, attack, defense, hp, baseAttack, baseDefense, baseHp);
                        
                            break;



                        case "event":
                            //idCard = repeats;
                            cardId = this.cardData[i].cardsid;
                            nameEn = this.cardData[i].card_nameen;
                            nameEu = this.cardData[i].card_nameeu;
                            cardDescriptionEn = this.cardData[i].card_descriptionen;
                            cardDescriptionEu = this.cardData[i].card_descriptioneu;
                            rarity = this.cardData[i].rarity;
                            quantity = this.cardData[i].quantity;
                            type = this.cardData[i].type;
                            attributes = this.cardData[i].attributes;

                            smallBorder = this.cardData[i].border_small;
                            bigBorder = this.cardData[i].border_big;
                            smallImg = this.cardData[i].img_small;
                            bigImg = this.cardData[i].img_big;

                            if (attributes[0].duration != undefined){
                                attack = 0;
                                defense = 0;
                                duration =  attributes[0].duration;
                                baseDuration = attributes[0].duration;
                            }
                            else if (attributes[0].atk != undefined && attributes[1].duration != undefined){
                                attack = attributes[0].atk;
                                defense = 0;
                                duration =  attributes[1].duration;
                                baseDuration = attributes[1].duration;
                            }
                            else if (attributes[0].def != undefined && attributes[1].duration != undefined){
                                attack = 0;
                                defense = attributes[0].def;
                                duration =  attributes[1].duration;
                                baseDuration = attributes[1].duration;
                            }
                            else if (attributes[0].atk != undefined && attributes[1].def != undefined && attributes[2].duration != undefined){
                                attack = attributes[0].atk;
                                defense = attributes[1].def;
                                duration =  attributes[2].duration;
                                baseDuration = attributes[2].duration;
                            }
                            

                            

                            card = new Event (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity, type, smallImg, bigImg, rarity, attack, defense, duration, baseDuration);
            
                            break;



                        case "weapon":
                            //idCard = repeats;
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
                            baseAttack = attributes[0].atk;
                            baseBlock = attributes[1].blk;
                            baseDurability = attributes[2].dur;
                            baseTurnForUse = attributes[3].turns_for_use;
                            baseAmount = attributes[4].amount;

                            smallBorder = this.cardData[i].border_small;
                            bigBorder = this.cardData[i].border_big;
                            smallImg = this.cardData[i].img_small;
                            bigImg = this.cardData[i].img_big;
                            
                            
                            card = new Weapon (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity, smallImg, bigImg, type, rarity, attack, block, durability, turnForUse, amount, baseAttack, baseBlock, baseDurability, baseTurnForUse, baseAmount)
                            break;



                        case "joseph":
                            //idCard = repeats;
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
                            attributes = this.cardData[i].attributes;
                            duration =  attributes[0].duration;
                            baseDuration = attributes[0].duration;

                            card = new Joseph (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity,smallImg,bigImg, duration, baseDuration);
                            break;



                        case "character":
                            //idCard = repeats;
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
                            

                            card = new Character (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity, smallImg,bigImg);
                            break;
                        
                        
                    }
                
                }
                
        }
        
        
        return card;   
    }



}    