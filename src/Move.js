import Phase from "./Phase.js";
import { CardStates } from "./Constants.js";
export default class Move extends Phase {
    constructor(name, boardGrid, startMinionDeck, boardMinionDeck) {
        super(name);
        this.boardGrid = boardGrid;
        this.startMinionDeck = startMinionDeck;
        this.boardMinionDeck = boardMinionDeck;
        console.log(this.boardMinionDeck.deck)
        // this.currentTurn = currentTurn;
    }


    //static create(grid,minion){
        
        //return new Move("Move",grid,minion);
    //}
    execute() {

        let card;
      
       // console.log(this.boardMinionDeck);
        if(this.startMinionDeck.isAnyCardSelected() || this.boardMinionDeck.isAnyCardSelected()){
            console.log("Select cell");

            //console.log(this.boardGrid.isAnyCellSelected());
            //console.log(this.grid.isAnyCardSelected());
           
            if (this.boardGrid.isAnyCellSelected()) {
                card = this.startMinionDeck.getCardSelected(); 
                console.log(card);
                if(card === undefined){
                    console.log("baordminiondeck");
                    card = this.boardMinionDeck.getCardSelected();
                }
                let cell = this.boardGrid.getCellSelected();

                if(this.isPosibleToMove(card,cell)){
                    console.log("moving");
                    card.xPos = cell.xPos;
                    card.yPos = cell.yPos;
                    card.xSize = cell.xSize;
                    card.ySize = cell.ySize;

                   // card.state = CardStates.NOT_SELECTED;


                   
                    if(card.parentDeck === this.startMinionDeck){
                        this.boardMinionDeck.deck.push(card);
                        this.boardMinionDeck.setDeck(card,this.boardMinionDeck); //pasa la carta a la nueva deck de raiz
                       //console.log(card);
                        const index = this.startMinionDeck.deck.indexOf(card);
                        this.startMinionDeck.deck.splice(index,1);
                        this.setParentDeck(card,this.boardMinionDeck);
                    }

                    
                   return true;
                }
            }
        } 
    return false;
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

    

   // setGrids(cell)

    //con esta funcion modifica el grid de antes la propiedad de si tiene carta o si esta ocupada o lo que sea. Es neesario?????? //cuando pasamos los cells a state.OCCUPIED??
}