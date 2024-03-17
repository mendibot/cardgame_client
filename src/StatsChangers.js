import Event from "./Event";

class StatsChanger extends Event {
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, quantity, smallImg, bigImg, attack, defense, duration ) {//cellID, xSize, ySize, duration, armor, life, attack, minionID) {
        super(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, rarity, quantity,smallImg,bigImg);
        //this.armor = armor;
        //this.life = life;
        this.attack = attack;
        this.defense = defense;
        this.duration = duration;
        //this.minionID = minionID;
    }

    calculateNewStats() {
       
    }
}

