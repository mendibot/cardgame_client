import Events from "./Events.js";
import { GraseBarrelStates } from "../Constants.js";

export default class GraseBarrel extends Events {
    
    constructor(name, boardGrid,card) {
        super(name)
        this.card = card;
        this.boardGrid = boardGrid;
        this.cell;
        this.state = GraseBarrelStates.CELL_SELECTION;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;
        
    }

    execute(){
        
        console.log("GRASELBARREL");

             
    
                   
             this.cell = this.boardGrid.getRandomEmptyCell();

                        
                           console.log(this.card);
                this.card.xPos = this.cell.xPos;
                this.card.yPos = this.cell.yPos;
                this.card.xSize = this.cell.xSize;
                this.card.ySize = this.cell.ySize;

                this.card = undefined;
                this.cell = undefined;
                            
                    

                 return true;
                
                
  
        
       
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

        getCard(){
            this.card = this.startMinionDeck.getCardSelected(); 
                
            if(this.card === undefined){
            
                this.card = this.boardMinionDeck.getCardSelected();
            }
            }
    }


