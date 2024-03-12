import Card from "./Card.js";

export default class Event extends Card {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, smallImg, bigImg, rarity) { //duration
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, smallImg, bigImg);

        this.rarity = rarity;
        //this.duration = duration;

    }

    //getEventDuration() {
        //return this.duration;
    //}
}