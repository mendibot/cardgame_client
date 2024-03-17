import Card from "./Card.js";

export default class Character extends Card {
    constructor(cardId, cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg) { 
        super(cardId, cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

    }

}