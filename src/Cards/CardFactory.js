import Minion from "./Minion.js";
import Event from "./Event.js";
import Weapon from "./Weapon.js";
import Joseph from "../Events/Joseph.js";
import Character from "./Character.js";

//export let repeats = 0;
export default class CardFactory {


    constructor (cardData, assets)
    {
        this.cardData = cardData;
        this.assets = assets;
    }

    createCard(cardId) {
        let card;
        let name = [];
        let nameEn;
        let nameEu;
        let category;
        let cardDescription = [];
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
        let effects = [];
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
    
        for (let i = 0; i < this.cardData.length; ++i) {
            if (cardId === this.cardData[i].cardsid) {
                category = this.cardData[i].category;
                switch(category) {
                    case "minion":
                        cardId = this.cardData[i].cardsid;
                        nameEn = this.cardData[i].card_nameen;
                        nameEu = this.cardData[i].card_nameeu;
                        name = [nameEn, nameEu];
                        cardDescriptionEn = this.cardData[i].card_descriptionen;
                        cardDescriptionEu = this.cardData[i].card_descriptioneu;
                        cardDescription= [cardDescriptionEn, cardDescriptionEu];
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
    
                        card = new Minion(cardId, name, category, cardDescription, quantity, smallImg, bigImg,this.assets ,rarity, attack, defense, hp, baseAttack, baseDefense, baseHp, baseHp);
                        break;
    
                    case "event":
                        cardId = this.cardData[i].cardsid;
                        nameEn = this.cardData[i].card_nameen;
                        nameEu = this.cardData[i].card_nameeu;
                        name = [nameEn, nameEu];
                        cardDescriptionEn = this.cardData[i].card_descriptionen;
                        cardDescriptionEu = this.cardData[i].card_descriptioneu;
                        cardDescription= [cardDescriptionEn, cardDescriptionEu];
                        rarity = this.cardData[i].rarity;
                        quantity = this.cardData[i].quantity;
                        type = this.cardData[i].type;
                        attributes = this.cardData[i].attributes;
                        let atributescopy = JSON.parse(JSON.stringify(this.cardData[i].attributes));
                        let effectscopy = JSON.parse(JSON.stringify(this.cardData[i].effects));
                        if (nameEn === "Spellbook") {
                            turnForUse = attributes[4].turns_for_use;
                            baseTurnForUse = attributes[4].turns_for_use;
                        }
                        else{
                            turnForUse = attributes[1].turns_for_use;
                            baseTurnForUse = attributes[1].turns_for_use;
                        }
                        
    
                        smallBorder = this.cardData[i].border_small;
                        bigBorder = this.cardData[i].border_big;
                        smallImg = this.cardData[i].img_small;
                        bigImg = this.cardData[i].img_big;
    
                        card = Event.create(cardId, name, category, cardDescription, quantity, type, smallImg, bigImg,this.assets ,rarity, atributescopy, effectscopy, turnForUse, baseTurnForUse);
                        card.baseDuration = card.getDuration();
                        break;
    
                    case "weapon":
                        cardId = this.cardData[i].cardsid;
                        nameEn = this.cardData[i].card_nameen;
                        nameEu = this.cardData[i].card_nameeu;
                        name = [nameEn, nameEu];
                        cardDescriptionEn = this.cardData[i].card_descriptionen;
                        cardDescriptionEu = this.cardData[i].card_descriptioneu;
                        cardDescription= [cardDescriptionEn, cardDescriptionEu];
                        rarity = this.cardData[i].rarity;
                        quantity = this.cardData[i].quantity;
                        type = this.cardData[i].type;
                        attributes = this.cardData[i].attributes;
                        attack = attributes[1].atk;
                        block = attributes[2].blk;
                        durability = attributes[3].dur;
                        turnForUse = attributes[4].turns_for_use;
                        amount = attributes[0].amount;
                        baseAttack = attributes[1].atk;
                        baseBlock = attributes[2].blk;
                        baseDurability = attributes[3].dur;
                        baseTurnForUse = attributes[4].turns_for_use;
                        baseAmount = attributes[0].amount;
                        let effects2copy = JSON.parse(JSON.stringify(this.cardData[i].effects));
    
                        smallBorder = this.cardData[i].border_small;
                        bigBorder = this.cardData[i].border_big;
                        smallImg = this.cardData[i].img_small;
                        bigImg = this.cardData[i].img_big;
    
                        card = new Weapon(cardId, name, category, cardDescription, quantity, smallImg, bigImg,this.assets ,type, rarity, attack, block, durability, turnForUse, amount, baseAttack, baseBlock, baseDurability, baseTurnForUse, baseAmount, effects2copy);
                        break;
    
                    case "joseph":
                        cardId = this.cardData[i].cardsid;
                        nameEn = this.cardData[i].card_nameen;
                        nameEu = this.cardData[i].card_nameeu;
                        name = [nameEn, nameEu];
                        cardDescriptionEn = this.cardData[i].card_descriptionen;
                        cardDescriptionEu = this.cardData[i].card_descriptioneu;
                        cardDescription= [cardDescriptionEn, cardDescriptionEu];
                        quantity = this.cardData[i].quantity;
                        smallBorder = this.cardData[i].border_small;
                        bigBorder = this.cardData[i].border_big;
                        smallImg = this.cardData[i].img_small;
                        bigImg = this.cardData[i].img_big;
                        attributes = this.cardData[i].attributes;
                        duration =  attributes[0].dur;
                        baseDuration = attributes[0].dur;
    
                        card = new Joseph(cardId, name, category, cardDescription, quantity,smallImg,bigImg,this.assets ,duration, baseDuration);
                        break;
    
                    case "character":
                        cardId = this.cardData[i].cardsid;
                        nameEn = this.cardData[i].card_nameen;
                        nameEu = this.cardData[i].card_nameeu;
                        name = [nameEn, nameEu];
                        cardDescriptionEn = this.cardData[i].card_descriptionen;
                        cardDescriptionEu = this.cardData[i].card_descriptioneu;
                        cardDescription= [cardDescriptionEn, cardDescriptionEu];
                        quantity = this.cardData[i].quantity;
                        smallBorder = this.cardData[i].border_small;
                        bigBorder = this.cardData[i].border_big;
                        smallImg = this.cardData[i].img_small;
                        bigImg = this.cardData[i].img_big;
    
                        card = new Character(cardId, name, category, cardDescription, quantity, smallImg, bigImg, this.assets);
                        break;
                }
            }
        }
        return card;   
    }
    



}    