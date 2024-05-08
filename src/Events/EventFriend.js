import Events from "./Events.js";
import { CardStates, CellStates,MessageCategory } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventFriend extends Events
{
    constructor(name, selectedEvent, selectedMinion, startingDeckCurrent, minionsdeck, starterMinionGrid,messages) 
    {
    super (name,messages);
        this.selectedEvent          = selectedEvent;
        this.selectedMinion         = selectedMinion;
        this.startingDeckCurrent    = startingDeckCurrent;
        this.minionsdeck            = minionsdeck;
        this.starterMinionGrid      = starterMinionGrid;  
        this.messages               = messages;
    }


    execute() {
        if (this.startingDeckCurrent.deck.length < 3) {
            let cell = this.starterMinionGrid.getEmptyCell();
            let card;
    
            if (this.minionsdeck.deck.length > 0) {
                card = this.minionsdeck.getRandomCard();
                this.startingDeckCurrent.deck.push(card);
                let index = this.minionsdeck.deck.indexOf(card);
                this.minionsdeck.deck.splice(index, 1);
                this.setParentDeck(card, this.startingDeckCurrent);
                card.xPos = cell.xPos;
                card.yPos = cell.yPos;
                card.xSize = cell.xSize;
                card.ySize = cell.ySize;
                cell.state = CellStates.OCCUPIED;
                this.messages.temporalText.push(TemporalMessage.create("+1 Minion" ,this.card.xPos + 20, card.yPos, 25, 2, "green", MessageCategory.DAMAGE));
                
            }
    
            this.selectedMinion.events.push(this.selectedEvent);
            this.selectedEvent.state = CardStates.EVENT_USED;
            this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
    
            return true;
        }
    
        return false;
    }
    
    setParentDeck(card,objectDeck)
    {
    card.parentDeck = objectDeck; 
                                               
    }

}