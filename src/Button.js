import { ButtonStates } from "./Constants.js";

ButtonStates

export default class Button{
    constructor(xPos,yPos,xSize,ySize){
        this.xPos                 = xPos;
        this.yPos                 = yPos;
        this.xSize                = xSize;
        this.ySize                = ySize;
        this.isCollidingWithMouse = false;
    }

    static create(xPos,yPos,xSize,ySize){
        return new Cell(xPos,yPos,xSize,ySize);
    }

    update(){
        switch (this.state) {  

            case CellStates.NOT_SELECTED:
                
                    if (this.isCollidingWithMouse) {
                        this.state = ButtonStates.HOVER
                        console.log("hover");
    
                    }
                
                break;
            case CellStates.HOVER:
                    
                    if(this.isPressedLeft){
                        this.state = ButtonStates.SELECTED;
                    }
                    else if(!this.isCollidingWithMouse){
                        
                        this.state = ButtonStates.NOT_SELECTED;
                    }
                
                break;
            case CellStates.SELECTED:

                    if(!this.isCollidingWithMouse){
                                
                        this.state = ButtonStates.NOT_SELECTED;
                    }


                break;

            default:
                break;
        } 
    }
}