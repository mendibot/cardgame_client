import Card from "./Card.js";

export default class Minion extends Card {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, quantity, attack, defend, hp,smallImg,bigImg, cardId) {
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg, cardId);

        this.rarity = rarity;
        this.attack = attack;
        this.defend = defend;
        this.hp = hp;
        this.passive;
        this.weapon;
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