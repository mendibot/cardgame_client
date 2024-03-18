import Card from "./Card.js";

export default class Event extends Card {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, quantity,smallImg,bigImg, cardId) { //duration
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg, cardId);

        this.rarity = rarity;
        //this.duration = duration;

    }

    //getEventDuration() {
        //return this.duration;
    //}
}