import Card from "./Card.js";

export default class Minion extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, smallImg,bigImg, rarity, attack, defense, hp) {
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.rarity = rarity;
        this.attack = attack;
        this.defense = defense;
        this.hp = hp;
        this.passive;
        this.weapon;
        this.damageRecived = 0;
    }

    getMinionLife() {
        return this.life;
    }

    getMinionAtk() {
        return this.attack;
    }

    getMinionPassive() {
        return this.passive;
    }

    getMinionWeapon() {
        return this.weapon;
    }
}