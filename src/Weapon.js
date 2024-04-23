import Card from "./Card.js";

export default class Weapon extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu,quantity, smallImg,bigImg, type, rarity, attack, block, durability, turnForUse, amount, baseAttack, baseBlock, baseDurability, baseTurnForUse, baseAmount) { //blunt, effects, coolDown) { 
        super(cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity,smallImg,bigImg);
        this.type = type; ///type solo en weapons //rarity there is not in character
        this.rarity = rarity;
        this.attack = attack;
        this.block = block;
        this.durability = durability;
        this.turnForUse = turnForUse;
        this.amount = amount;
        this.baseAttack = baseAttack;
        this.baseBlock = baseBlock;
        this.baseDurability = baseDurability;
        this.baseTurnForUse = baseTurnForUse;
        this.baseAmount = baseAmount;
        this.blunt;
        this.preparing;

    }


    getWeaponLife() {
        return this.durability;
    }

    getWeaponAtk() {
        return this.attack;
    }

    getWeaponBlunt() {
        return this.blunt;
    }

    getWeaponEffect() {
        return this.effects;
    }

    // getWeaponQuantity() {
    //     return this.quantity;
    // }

    getWeaponDurability() {
        return this.durability;
    }
}