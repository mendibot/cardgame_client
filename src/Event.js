import Card from "./Card.js";

export default class Event extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, type, smallImg, bigImg, rarity, duration, baseDuration) { //duration
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.rarity = rarity;
        this.type = type;
        this.duration = duration;
        this.baseDuration = baseDuration;

    }

    //getEventDuration() {
        //return this.duration;
    //}
}