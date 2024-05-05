import Event from "./Event.js"
class TemporalEvent extends Event {
    constructor(name, description, rarity, cellID, xSize, ySize, duration, effect, minion) {
        super(name, description, rarity, cellID, xSize, ySize, duration);
        this.effect = effect;
        this.minion = minion;
    }

    applyEffect() {
        // Implementar aplicación de efecto temporal
    }

}