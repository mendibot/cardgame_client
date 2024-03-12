export default class Card{
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, smallImg, bigImg){ 
        
        this.cardsId              = cardsId;
        this.nameEn               = nameEn;
        this.nameEu               = nameEu;
        this.category             = category;
        this.cardDescriptionEn    = cardDescriptionEn;
        this.CardDescriptionEu    = cardDescriptionEu;
        this.smallImg             = smallImg;
        this.bigImg               = bigImg;
        this.cellId;
        this.xSize;
        this.ySize;
        this.xPos;
        this.yPos;  
                    

    }

    update(){
        
    }

}