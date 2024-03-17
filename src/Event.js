import Card from "./Card.js";

export default class Event extends Card {
    constructor(cardId, cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, quantity,smallImg,bigImg) { //duration
        super(cardId, cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.rarity = rarity;
        //this.duration = duration;

    }

    //getEventDuration() {
        //return this.duration;
    //}
}