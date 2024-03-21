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
        this.state                  = CardStates.NOT_SELECTED;
        this.isCollidingWithMouse   = false;
        this.isPressedLeft          = false;
        this.isPressedRight         = false;
        this.xSize;
        this.ySize;
        this.xPos;
        this.yPos;  
        this.id;
        this.originDeck;        //De que deck proviene
                    

    }

    update(){
        //console.log("update");
        switch (this.state) {  
            case CardStates.NOT_SELECTED:
                
                    if (this.isCollidingWithMouse) {
                        this.state = CardStates.HOVER
    
                    }
                
                break;
            case CardStates.HOVER:

                    if(this.isPressedLeft ){
                        this.state = CardStates.SELECTED;
                    }
                    else if(this.isPressedRight){
                        this.state = CardStates.ZOOM;
                    }
                    else if(!this.isCollidingWithMouse){
                        
                        this.state = CardStates.NOT_SELECTED;
                    }
                
                break;
            case CardStates.SELECTED:

                    if(this.isPressedLeft && this.isCollidingWithMouse){
                        this.state = CardStates.NOT_SELECTED;
                    }
                    else if(this.isPressedRight && this.isCollidingWithMouse){
                        this.state = CardStates.ZOOM;
                    }
                break;
            case CardStates.BACK:

                    if(this.isPressedLeft){
                        this.state = CardStates.NOT_SELECTED;
                    }
                    else if(this.isPressedRight){
                        this.state = CardStates.ZOOM;
                    }

                break;
            case CardStates.ZOOM:
                
                    if(this.isPressedLeft){
                        this.state = CardStates.NOT_SELECTED;
                    }
                    else if(this.isPressedRight){
                        this.state = CardStates.BACK;
                    }
            case CardStates.HIDDEN:
                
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


    updateCardState(x,y,rigthButtomPressed,leftButtomPressed,decks){
        if( this.xPos <= x && this.xPos + this.xSize > x && this.yPos <= y && this.yPos + this.ySize >  y && this.state != CardStates.ZOOM && this.state != CardStates.SELECTED){
        
            this.state = CardStates.HOVER;
            console.log("colisionCard");
           // console.log(leftButtomPressed);
            if(leftButtomPressed){
                let othercardselected = this.verifyIfOderCardIsSelected(decks);
                if(!othercardselected){
                    this.state = CardStates.SELECTED;
                }
                
                
            }
            else if(rigthButtomPressed){
                this.state = CardStates.ZOOM;
            }
           // console.log(cell);
    }
    else if(this.state != CardStates.ZOOM && this.state != CardStates.SELECTED ){
        this.state = CardStates.NOT_SELECTED;
    }
    else if(this.state === CardStates.ZOOM && leftButtomPressed){
        this.state = CardStates.NOT_SELECTED;

    }
    }
}

