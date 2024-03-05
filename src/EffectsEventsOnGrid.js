import Event from "./Event.js"

class EffectEventsOnGrid extends Event {
    constructor(name, description, rarity, cellID, xSize, ySize, duration, effect, grid) {
        super(name, description, rarity, cellID, xSize, ySize, duration);
        this.effect = effect;
        this.grid = grid;
    }

    applyEffect() {
        // Implementar aplicación de efecto en el tablero
    }
}