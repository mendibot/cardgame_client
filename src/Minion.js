import Card from "./Card";

class Minion extends Card {
    constructor(name, description, rarity, cellID, xSize, ySize, life, attack, passive, weapon) {
        super(name, description, rarity, cellID, xSize, ySize);
        this.life = life;
        this.attack = attack;
        this.passive = passive;
        this.weapon = weapon;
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