import Card from "./Card.js";

export default class Joseph extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg, duration, baseDuration) { 
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.duration = duration;
        this.baseDuration = baseDuration;
    }

}