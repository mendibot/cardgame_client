import Events from "./Events.js";
import { GraseBarrelStates,MessageCategory, CardStates, EffectId } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class GraseBarrel extends Events {
    
    constructor(name, boardGrid,card,messages, selectedEvent) {
        super(name,messages)
        this.card            = card;
        this.boardGrid       = boardGrid;
        this.state           = GraseBarrelStates.CELL_SELECTION;
        this.messages        = messages;
        this.cell;
        this.state           = GraseBarrelStates.CELL_SELECTION;
        this.parentEventCard = selectedEvent;
        this.duration        = selectedEvent.duration;
        this.selectedEvent   = selectedEvent;
    }

    execute() {    
        this.cell = this.boardGrid.getRandomEmptyCell();
        console.log(this.card);
        this.card.xPos = this.cell.xPos;
        this.card.yPos = this.cell.yPos;
        this.card.xSize = this.cell.xSize;
        this.card.ySize = this.cell.ySize;
        this.card = undefined;
        this.cell = undefined;

        this.messages.temporalText.push(TemporalMessage.create("Minion Slips" ,this.selectedMinion.xPos + 20, this.selectedMinion.yPos, 25, 2, "ligthblue", MessageCategory.DAMAGE));
        
    
        return true;
    }
    


    isPosibleToMove(card, cell) {
        let distancex = (card.xPos + card.xSize) - (cell.xPos + cell.xSize); 
        let distancey = (card.yPos + card.ySize) - (cell.yPos + cell.ySize); 
        return (distancex < 100 && distancex > -100 && distancey < 200 && distancey > -200);
    }
    

    getCard() {
        this.card = this.startMinionDeck.getCardSelected(); 
        if (this.card === undefined) {
            this.card = this.boardMinionDeck.getCardSelected();
        }
    }
    
    }


