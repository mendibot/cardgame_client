import Events from "./Events.js";
import { GraseBarrelStates } from "./Constants.js";

export default class GraseBarrel extends Events {
    
    constructor(name, boardGrid) {
        super(name)
        this.card
        this.boardGrid = boardGrid;
        this.cell;
        this.state;
        
    }

    execute(card){
        this.card = card;
        switch (this.state) {

            case GraseBarrelStates.CELL_HOVER:
                this.boardGrid.setAllCellNormal();
                this.cell = this.boardGrid.getCellHover();

                if(this.cell != undefined){
                if(this.isPosibleToMove(this.card,this.cell)){
                    this.cell.setCellPosible();

                    }
                
                else{
                    this.cell.setCellNotPosible();
                   
                }
                
                }
                if(this.boardGrid.isAnyCellSelected() === true ){
                    this.state = GraseBarrelStates.CELL_SELECTION;
                }

                break;

                case GraseBarrelStates.CELL_SELECTION:
                      
                   
                        this.cell = this.boardGrid.getCellSelected();

                        if(this.isPosibleToMove(this.card, this.cell)){
                           
                            this.state = GraseBarrelStates.MOVE;
                        }
                        else{

                            this.card = undefined;
                            this.cell.setCellNotSelected();
                            this.cell = undefined;
                            this.state = GraseBarrelStates.CARD_SELECTION;

                        }
                        
                    
                    break;

                case GraseBarrelStates.MOVE:
                

                this.card.xPos = this.cell.xPos;
                this.card.yPos = this.cell.yPos;
                this.card.xSize = this.cell.xSize;
                this.card.ySize = this.cell.ySize;

                this.card = undefined;
                this.cell = undefined;
                this.state = GraseBarrelStates.CARD_SELECTION;

                 return true;
                
                
            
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

        getCard(){
            this.card = this.startMinionDeck.getCardSelected(); 
                
            if(this.card === undefined){
            
                this.card = this.boardMinionDeck.getCardSelected();
            }
            }
    }


