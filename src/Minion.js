import Card from "./Card";

export default class Minion extends Card {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu,rarity, attack, defend, hp) {
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu);

        this.rarity = rarity;
        this.type = type;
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