export default class Card{
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu){ 
        
        this.cardsId              = cardsId;
        this.nameEn               = nameEn;
        this.nameEu               = nameEu;
        this.category             = category;
        this.cardDescriptionEn    = cardDescriptionEn;
        this.CardDescriptionEu    = cardDescriptionEu;
        
        this.cellId;
        this.xSize;
        this.ySize;              

    }

    update(){
        
    }

}