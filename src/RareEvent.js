import Card from "./Card.js";

export default class RareEvents extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, type, smallImg, bigImg, rarity, duration, baseDuration, effects) { //duration
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.rarity = rarity;
        this.type = type;
        this.effects = effects;
        this.duration = duration;
        this.baseDuration = baseDuration;

    }

    //getEventDuration() {
        //return this.duration;
    //}
}