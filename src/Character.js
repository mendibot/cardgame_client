import Card from "./Card.js";

export default class Character extends Card {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg) { 
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg);

    }

}