import { CellStates } from "./Constants.js";
export default class Cell{
    constructor(id,card,xPos,yPos,xSize,ySize,player){

        this.card   = card;
        this.id     = id;
        this.xPos   = xPos;
        this.yPos   = yPos;
        this.xSize  = xSize;
        this.ySize  = ySize;
        this.state  = 0;
        this.collisioned = false; //collision with mouse?
        this.player = player;

    }

    static create(id,card,xPos,yPos,xSize,ySize,player){
        return new Cell(id,card,xPos,yPos,xSize,ySize,player);
    }


    updateCellState(x,y,rigthButtomPressed,leftButtomPressed){
        //console.log(x);
        if( this.xPos <= x && this.xPos + this.xSize > x && this.yPos <= y && this.yPos + this.ySize >  y ){
        
            this.state = CellStates.HOVER;
            //console.log("colision");
           // console.log(leftButtomPressed);
            if(leftButtomPressed){
                this.state = CellStates.SELECTED;
                
            }
           // console.log(cell);
    }
    else{
        this.state = CellStates.NOT_SELECTED;
    }
    }
}