export default class Card{
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, smallBorder, bigBorder, smallImg, bigImg){ 
        
        this.cardsId                = cardsId;
        this.nameEn                 = nameEn;
        this.nameEu                 = nameEu;
        this.category               = category;
        this.cardDescriptionEn      = cardDescriptionEn;
        this.cardDescriptionEu      = cardDescriptionEu;
        this.smallBorder            = smallBorder;
        this.bigBorder              = bigBorder;
        this.smallImg               = smallImg;
        this.bigImg                 = bigImg;
        this.cellId;
        this.xSize;
        this.ySize;              

    }

    update(){
        
    }

}