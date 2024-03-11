import Card from "./Card.js";

export default class Event extends Card {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, quantity) { //duration
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity);

        this.rarity = rarity;
        //this.duration = duration;

    }

    //getEventDuration() {
        //return this.duration;
    //}
}