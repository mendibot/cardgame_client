import Card from "./Card";

class Weapon extends Card {
    constructor(name, description, rarity, cellID, xSize, ySize, attack, block, durability, blunt, effects, quantity, coolDown) {
        super(name, description, rarity, cellID, xSize, ySize);
        this.attack = attack;
        this.block = block;
        this.durability = durability;
        this.blunt = blunt;
        this.effects = effects;
        this.quantity = quantity;
        this.coolDown = coolDown;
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

    getWeaponQuantity() {
        return this.quantity;
    }

    getWeaponDurability() {
        return this.durability;
    }
}