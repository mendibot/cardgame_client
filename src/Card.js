import { CardStates } from "./Constants.js";
export default class Card{
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity, smallImg, bigImg){ 
        
        this.cardId                 = cardId;
        this.nameEn                 = nameEn;
        this.nameEu                 = nameEu;
        this.category               = category;
        this.cardDescriptionEn      = cardDescriptionEn;
        this.cardDescriptionEu      = cardDescriptionEu;
        this.quantity               = quantity;
        this.smallImg               = smallImg;
        this.smallBorder            = 0;
        this.bigImg                 = bigImg;
        this.xSize;
        this.ySize;
        this.xPos;
        this.yPos;  
        this.state;
        this.id;
                    

    }

    update(){
        switch (this.state) {
            case CardStates.NOT_SELECTED:
                
                break;
            case CardStates.HOVER:
                
                break;
            case CardStates.SELECTED:
                
                break;
            case CardStates.BACK:
                
                break;
            default:
                break;
        } 
    }



    verifyIfOderCardIsSelected(decks){

        for(let i = 0; i < decks.length;i++){
            for (let j = 0; j < decks[0].length; j++) {
                if(decks[i][j].state === CardStates.SELECTED){
                    return true;
                }
                
            }
        }

    }

    setPos(x,y){
        this.xPos = x;
        this.yPos = y;
    }

}