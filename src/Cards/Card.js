import Timer from "../Time/Timer.js";
import { CardStates,CardRange } from "../Constants.js";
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
        this.zoomState              = CardStates.NOT_SELECTED;
        this.isCollidingWithMouse   = false;
        this.isPressedLeft          = false;
        this.isPressedRight         = false;
        this.xSize;
        this.ySize;
        this.xPos;
        this.yPos;  
        this.id;
        this.parentDeck;        //De que deck proviene
        this.timer                  = new Timer (1,0.5);;
        this.posibleToAttack        = CardRange.NORMAL;                    

    }

    update(){
    }

    updateZoom(){
        
        switch (this.zoomState) {  
            case CardStates.NOT_SELECTED:
                
                    if (this.isCollidingWithMouse) {
                        this.zoomState = CardStates.HOVER
    
                    }
                
                break;
            case CardStates.SELECTED:

                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.zoomState = CardStates.NOT_SELECTED;
                }
                else if(this.isPressedRight && this.isCollidingWithMouse){
                    this.zoomState = CardStates.ZOOM;
                }


               break;
            case CardStates.HOVER:
               
                    if(this.isPressedLeft  && !this.parentDeck.isAnyCardSelected()){
                        this.zoomState = CardStates.SELECTED;
                        
                    }
                    else if(this.isPressedRight && !this.parentDeck.isAnyCardZoom()){
                        this.zoomState = CardStates.ZOOM;
                    }
                    else if(!this.isCollidingWithMouse){
                        
                        this.zoomState = CardStates.NOT_SELECTED;
                    }
                
                break;
            case CardStates.BACK:

                    if(this.isPressedLeft){
                        this.zoomState = CardStates.NOT_SELECTED;
                    }
                    else if(this.isPressedRight){
                        this.zoomState = CardStates.ZOOM;
                    }

                break;
            case CardStates.ZOOM:
                
                    if(this.isPressedLeft){
                        this.zoomState = CardStates.NOT_SELECTED;
                    }
                    else if(this.isPressedRight){
                        this.zoomState = CardStates.NOT_SELECTED;
                    }
    
                break;

        } 
    }


    setPos(x,y){
        this.xPos = x;
        this.yPos = y;
    }

    
    setParentDeck(objectDeck)
    {
        this.parentDeck = objectDeck;                                            
    }

    setCardPosible(){
        this.posibleToAttack = CardRange.POSIBLE;
    }
    setCardNotPosible(){
        this.posibleToAttack = CardRange.NOT_POSIBLE;
    }
    setCardNormal(){
        this.posibleToAttack = CardRange.NORMAL;
    }




   
}

