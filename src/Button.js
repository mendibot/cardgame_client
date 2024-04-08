import { ButtonStates } from "./Constants.js";


ButtonStates

export default class Button{
    constructor(xPos,yPos,xSize,ySize){
        this.xPos                 = xPos;
        this.yPos                 = yPos;
        this.xSize                = xSize;
        this.ySize                = ySize;
        this.text                 = "SKIP"
        this.isCollidingWithMouse = false;
        this.isPressed            = false;
        this.state                = ButtonStates.NOT_SELECTED;
    }

    static create(xPos,yPos,xSize,ySize){
        console.log("button created");
        return new Button(xPos,yPos,xSize,ySize);
    }


    update(){
        switch (this.state) {  

            case ButtonStates.NOT_SELECTED:
                
                    if (this.isCollidingWithMouse) {
                        this.state = ButtonStates.HOVER
                        console.log("hover");
    
                    }
                
                break;
            case ButtonStates.HOVER:
                    
                    if(this.isPressed){
                        
                        this.state = ButtonStates.SELECTED;
                    }
                    else if(!this.isCollidingWithMouse){
                        
                        this.state = ButtonStates.NOT_SELECTED;
                    }
                
                break;
            case ButtonStates.SELECTED:


                    if(!this.isCollidingWithMouse){
                                
                        this.state = ButtonStates.NOT_SELECTED;
                    }


                break;

            default:
                break;
        } 
    }
}