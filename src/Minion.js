import Card from "./Card.js";

export default class Minion extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, smallImg,bigImg, rarity, attack, defense, hp, baseAttack, baseDefense, baseHp, modifiedBaseHp) {
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.rarity = rarity;
        this.attack = attack;
        this.defense = defense;
        this.hp = hp;
        this.baseAttack = baseAttack;
        this.baseDefense = baseDefense;
        this.baseHp = baseHp;
        this.modifiedBaseHp = modifiedBaseHp;
        this.passive;
        this.weapon;
        this.damageRecived = 0;
        this.eventId = []; ///es un array porque al minion se le puede aplicar varios eventos y dice que carta de evento le tiene aplicado el minion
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