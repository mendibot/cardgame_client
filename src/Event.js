import Card from "./Card";

class Event extends Card {
    constructor(name, description, rarity, cellID, xSize, ySize, duration) {
        super(name, description, rarity, cellID, xSize, ySize);
        this.duration = duration;
    }

    getEventDuration() {
        return this.duration;
    }
}