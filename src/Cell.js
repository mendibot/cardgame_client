import { CellStates } from "./Constants.js";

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

    setParentGrid(objectGrid)
    {
        this.parentGrid = objectGrid;                                            
    }

}