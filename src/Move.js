import Phase from "./Phase.js";
import { CardStates } from "./Constants.js";
import MessagePhases from "./MessagePhases.js";
export default class Move extends Phase {
    constructor(name, boardGrid, startMinionDeck, boardMinionDeck, messages) {
        super(name);
        this.boardGrid = boardGrid;
        this.startMinionDeck = startMinionDeck;
        this.boardMinionDeck = boardMinionDeck;
        this.messages = messages;
        this.countdownTexts = -1;

    }


    execute() {


        let card;
      
     
        if(this.startMinionDeck.isAnyCardSelected() || this.boardMinionDeck.isAnyCardSelected()){

           
            if (this.boardGrid.isAnyCellSelected()) {
                card = this.startMinionDeck.getCardSelected(); 
            
                if(card === undefined){
                   
                    card = this.boardMinionDeck.getCardSelected();
                }
                let cell = this.boardGrid.getCellSelected();

                if(this.isPosibleToMove(card,cell)){
                
                    card.xPos = cell.xPos;
                    card.yPos = cell.yPos;
                    card.xSize = cell.xSize;
                    card.ySize = cell.ySize;

               


                   
                    if(card.parentDeck === this.startMinionDeck){
                        this.boardMinionDeck.deck.push(card);
                        this.boardMinionDeck.setDeck(card,this.boardMinionDeck); //pasa la carta a la nueva deck de raiz
                  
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

            return true;

        }
        else{
           
            return false;
        }
    }

}