import Card from "./Card.js";

export default class Character extends Card {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, smallImg, bigImg) { 
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, smallImg, bigImg);

    }

}