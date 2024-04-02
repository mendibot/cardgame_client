import Phase from "./Phase.js";
export default class Move extends Phase {
    constructor(name, grid, minionDeck) {
        super(name);
        this.grid = grid;
        this.minionDeck = minionDeck;
        // this.currentTurn = currentTurn;
    }


    //static create(grid,minion){
        
        //return new Move("Move",grid,minion);
    //}
    execute() {
      
        console.log("Select card");
        if(this.minionDeck[1].isAnyCardSelected()){
            console.log("Select cell");
           
            if (this.grid.isAnyCellSelected()) {
                let card = this.minionDeck[1].getCardSelected();
                let cell = this.grid.getCellSelected();
                if(this.isPosibleToMove(card,cell)){
                    console.log("moving");
                    card.xPos = cell.xPos;
                    card.yPos = cell.yPos;
                    card.xSize = cell.xSize;
                    card.ySize = cell.ySize;
                    
                }
            }
        } 
    }

    isPosibleToMove(card,cell){

        let distancex = (card.xPos + card.xSize) - (cell.xPos + cell.xSize); 
        let distancey = (card.yPos + card.ySize) - (cell.yPos + cell.ySize); 
        if(distancex < 100 && distancex > - 100 && distancey < 200 && distancey > - 200 ){
            console.log("posible");
            return true;

        }
        else{
            console.log("distance x" + distancex);
            console.log("distance y" + distancey);
            console.log("not posible");
            return false;
        }
    }
}