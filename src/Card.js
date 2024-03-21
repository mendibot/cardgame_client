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

                    if(isAnyCellSellected()){
                        moveCard();
                        this.state = CardStates.MOVED;
                    }
                    else if(isAnyEnemyMinionSellected()){
                        //ejecutar ataque
                    }

                    else if(isAnyEventCellSellected()){
                        this.state = CardStates.PREPARING;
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
            case CardStates.HIDDEN:
                
                break;

            case CardStates.PREPARING:
                if(this.isPressedRight){
                    this.state = CardStates.ZOOM;
                }
                break;

            case CardStates.MOVED:
                
                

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

                    if(this.isPressedLeft ){
                        this.zoomState = CardStates.SELECTED;
                    }
                    else if(this.isPressedRight){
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

    
    setParentDeck(objectDeck)
    {
        this.parentDeck = objectDeck;                                            
    }

   
}

