import Card from "./Card";

export default class Event extends Card {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity) { //duration
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu);

        this.rarity = rarity;
        //this.duration = duration;

    }

    //getEventDuration() {
        //return this.duration;
    //}
}