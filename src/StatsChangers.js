import Event from "./Event";

class StatsChanger extends Event {
    constructor(name, description, rarity, cellID, xSize, ySize, duration, armor, life, attack, minionID) {
        super(name, description, rarity, cellID, xSize, ySize, duration);
        this.armor = armor;
        this.life = life;
        this.attack = attack;
        this.minionID = minionID;
    }

    calculateNewStats() {
       
    }
}