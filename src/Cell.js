export default class Cell{
    constructor(id,state,xPos,yPos,xSize,ySize){

        this.state  = state;
        this.id     = id;
        this.xPos   = xPos;
        this.yPos   = yPos;
        this.xSize  = xSize;
        this.ySize  = ySize;

    }

    static create(id,state,xPos,yPos,xSize,ySize){
        return new Cell(id,state,xPos,yPos,xSize,ySize);
    }
}