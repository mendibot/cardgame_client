export default class Card{
    constructor(cardsId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity, smallImg, smallBorder, bigImg){ 
        
        this.cardsId                = cardsId;
        this.nameEn                 = nameEn;
        this.nameEu                 = nameEu;
        this.category               = category;
        this.cardDescriptionEn      = cardDescriptionEn;
        this.cardDescriptionEu      = cardDescriptionEu;
        this.quantity               = quantity;
        this.smallImg               = smallImg;
        this.smallBorder            = smallBorder
        this.bigImg                 = bigImg;
        this.cellId;
        this.xSize;
        this.ySize;
        this.xPos;
        this.yPos;  
        this.state;
                    

    }

    update(){

        
    }

}