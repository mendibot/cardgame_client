import { CellRange, CellStates } from "../Constants.js";

export default class Cell{
    constructor(id,card,xPos,yPos,xSize,ySize,player){

        this.card                 = card;
        this.id                   = id;
        this.xPos                 = xPos;
        this.yPos                 = yPos;
        this.xSize                = xSize;
        this.ySize                = ySize;
        this.state                = 0;
        this.collisioned          = false; 
        this.player               = player;
        this.isCollidingWithMouse = false;
        this.isPressedLeft        = false;
        this.isPressedRight       = false;
        this.parentGrid           = undefined;
        this.posibleToMove         = CellRange.NORMAL;

    }

    static create(id,card,xPos,yPos,xSize,ySize,player,parentGrid){
        return new Cell(id,card,xPos,yPos,xSize,ySize,player,parentGrid);
    }
    update(){

        switch (this.state) {  
            case CellStates.NOT_SELECTED:
                
                    if (this.isCollidingWithMouse) {
                        this.state = CellStates.HOVER
                        
    
                    }
                
                break;

            case CellStates.HOVER:
                    
                    if(this.isPressedLeft){
                        this.state = CellStates.SELECTED;
                    }
                    else if(!this.isCollidingWithMouse){
                        
                        this.state = CellStates.NOT_SELECTED;
                    }
                
                break;

            case CellStates.SELECTED:

            if(!this.isCollidingWithMouse){
                        
                this.state = CellStates.NOT_SELECTED;
            }


                break;

            case CellStates.OCCUPIED:

            
            {

            } ///si alguna carta tiene la misma pos que alguna celda, esta ocupda
            default:
                break;
        } 
    }
    isOccupied(decksArray){
        for(let j = 0;j < decksArray.length ;j++){

              
            for(let u = 0;u < decksArray[j].length;u++){

               
                for (let index = 0; index <decksArray[j][u].deck.length; index++) {
                    
                    if( decksArray[j][u].deck[index].xPos === this.xPos && decksArray[j][u].deck[index].yPos === this.yPos){
                        
                        this.state = CellStates.OCCUPIED;
                       
                       return;
                       }
                       else if (this.state != CellStates.HOVER && this.state != CellStates.SELECTED){
                        this.state = CellStates.NOT_SELECTED;
                       }
  


                }
            }         
           
    }


    }

    setParentGrid(objectGrid)
    {
        this.parentGrid = objectGrid;                                            
    }
    setCellPosible(){
        this.posibleToMove = CellRange.POSIBLE;
    }
    setCellNotPosible(){
        this.posibleToMove = CellRange.NOT_POSIBLE;
    }
    setCellNormal(){
        this.posibleToMove = CellRange.NORMAL;
    }
    setCellNotSelected(){
        this.state = CellStates.NOT_SELECTED;
    }

}