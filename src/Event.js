import Card from "./Card.js";

export default class Event extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, type, smallImg, bigImg, rarity, attack, defense, duration, baseDuration, positionModifier) { //duration
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.rarity = rarity;
        this.type = type;
        this.attack = attack;
        this.defense = defense;
        this.positionModifier = positionModifier;
        this.directDamage = directDamage;
        this.duration = duration;
        this.baseDuration = baseDuration;
        this.effects = effects; ///array names of effects that has the event card
       

    }

    //getEventDuration() {
        //return this.duration;
    //}
}