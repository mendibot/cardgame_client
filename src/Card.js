import Timer from "./Timer.js";
import { CardStates,CardRange } from "./Constants.js";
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
        //console.log("update");
        switch (this.state) {  
            case CardStates.NOT_SELECTED:
                
                    if (this.isCollidingWithMouse) {
                        this.state = CardStates.HOVER
                        this.timer.value = 1;
                    }
                
                break;
            case CardStates.HOVER:

                    this.timer.update();

                    if(this.isPressedLeft && !this.parentDeck.isAnyCardSelected()){
                        this.state = CardStates.SELECTED;
                        //console.log(this.parentDeck.isAnyCardSelected());
                    }
                    else if(!this.isCollidingWithMouse){
                        
                        this.state = CardStates.NOT_SELECTED;
                    }
                
                break;
            case CardStates.SELECTED:

                    if(this.isPressedLeft && this.isCollidingWithMouse){
                        this.state = CardStates.NOT_SELECTED;
                    }

                break;
            case CardStates.BACK:

                    if(this.isPressedLeft){
                        this.state = CardStates.NOT_SELECTED;
                    }

                break;
            case CardStates.HIDDEN:
                
                break;

            case CardStates.PREPARING:

                break;

            case CardStates.MOVED:

            break;

            case CardStates.INACTIVE:

            break;

            case CardStates.PREPARED:
                if(this.isCollidingWithMouse && this.isPressedLeft && !this.parentDeck.isAnyCardEquipping() && this.category === "weapon")
                {
                    this.state = CardStates.EQUIPPING;
                }

                if (this.isCollidingWithMouse && this.isPressedLeft && !this.parentDeck.isAnyCardEquipping() && this.category === "event")
                {
                    this.state = CardStates.EVENT_USING;
                }

                if (this.isCollidingWithMouse && this.isPressedLeft && !this.parentDeck.isAnyCardEquipping() && this.category === "rare event")
                {
                    this.state = CardStates.EVENT_RARE_USING;
                }

            break;

            case CardStates.EQUIPPING:
                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.state = CardStates.PREPARED;
                }
                break;


            case CardStates.EVENT_USING:
                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.state = CardStates.PREPARED;
                }
                break;

            case CardStates.EVENT_USED:
                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.state = CardStates.EVENT_USED;
                }
                else if(this.isPressedRight && this.isCollidingWithMouse){
                    this.state = CardStates.EVENT_USED;
                }

            
            default:
                break;
        } 
    }

    updateZoom(){
        //console.log("update");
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
                //console.log(this.parentDeck.isAnyCardSelected());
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

            case CardStates.EVENT_USED:

                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.zoomState = CardStates.NOT_SELECTED;
                }
                else if(this.isPressedRight && this.isCollidingWithMouse){
                    this.zoomState = CardStates.NOT_SELECTED;
                }

                break;

               
            default:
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

