export default class Cell{
    constructor(id,card,xPos,yPos,xSize,ySize){

        this.card   = card;
        this.id     = id;
        this.xPos   = xPos;
        this.yPos   = yPos;
        this.xSize  = xSize;
        this.ySize  = ySize;
        this.state  = 0;
        this.collisioned = false; //collision with mouse?

    }

    static create(id,card,xPos,yPos,xSize,ySize){
        return new Cell(id,card,xPos,yPos,xSize,ySize);
    }
}