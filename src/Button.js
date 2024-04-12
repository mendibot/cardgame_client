import { ButtonStates } from "./Constants.js";
export default class Button{
    constructor(xPos,yPos,xSize,ySize,text){
        this.xPos                 = xPos;
        this.yPos                 = yPos;
        this.xSize                = xSize;
        this.ySize                = ySize;
        this.text                 = text;
        this.isCollidingWithMouse = false;
        this.isPressed            = false;
        this.state                = ButtonStates.NOT_SELECTED;

        this.buttonContainer;
    }

    static create(xPos,yPos,xSize,ySize, text){
        console.log("button created");
        return new Button(xPos,yPos,xSize,ySize,text);
    }

    update(){
        switch (this.state) {  

            case ButtonStates.NOT_SELECTED:
                
                    if (this.isCollidingWithMouse) {
                        this.state = ButtonStates.HOVER
                        
    
                    }
                
                break;
            case ButtonStates.HOVER:
                console.log(this.buttonContainer);        

                    if(this.isPressed && this.buttonContainer.arrayButtons.isAnyButtonSelected()){
                        
                        this.state = ButtonStates.SELECTED;
                    }
                    else if(!this.isCollidingWithMouse){
                        
                        this.state = ButtonStates.NOT_SELECTED;
                    }
                
                break;
            case ButtonStates.SELECTED:


                    if(this.isPressed){
                                
                        this.state = ButtonStates.NOT_SELECTED;

                    }


                break;

            default:
                break;
        } 
    }

    setButtonContainer(buttonContainer){
        this.buttonContainer = buttonContainer;
    }

    
    
}