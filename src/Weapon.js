import Card from "./Card.js";

export default class Weapon extends Card {
    constructor(cardId, cardsId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu,rarity, quantity, type, attack, block, durability, turnForUse, amount,smallImg,bigImg) { //blunt, effects, coolDown) { 
        super(cardId, cardsId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity,smallImg,bigImg);
        this.type = type; ///type solo en weapons //rarity there is not in character
        this.rarity = rarity;
        this.attack = attack;
        this.block = block;
        this.durability = durability;
        this.turnForUse = turnForUse;
        this.amount = amount;
        this.blunt;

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