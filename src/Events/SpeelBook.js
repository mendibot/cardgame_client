import Event from "./Event.js"
class SpellBook extends Event {
    constructor(name, description, rarity, cellID, xSize, ySize, duration, spells) {
        super(name, description, rarity, cellID, xSize, ySize, duration);
        this.spells = spells;
    }

    executeSpell() {
      
    }
}