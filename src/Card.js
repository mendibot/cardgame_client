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
                    console.log(this.parentDeck.isAnyCardSelected());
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

                    // if(isAnyCellSellected()){
                    //     moveCard();
                    //     this.state = CardStates.MOVED;
                    // }
                    // else if(isAnyEnemyMinionSellected()){
                    //     //ejecutar ataque
                    // }

                    // else if(isAnyEventCellSellected()){
                    //     this.state = CardStates.PREPARING;
                    // }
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
                        this.zoomState = CardStates.BACK;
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

    setDeck(card, newDeck)
    {
        console.log("splice");

        const index = this.parentDeck.deck.indexOf(card);
        
        this.parentDeck.deck.splice(index,1);
        
        this.parentDeck = newDeck;
        this.parentDeck.deck.push(card);
        console.log("parentDeck changed");
        console.log(this.parentDeck);
    }

   
}

