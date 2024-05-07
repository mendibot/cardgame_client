import Events from "./Events.js";
import { CardStates, CellStates } from "../Constants.js";

export default class EventFriend extends Events
{
    constructor(name, selectedEvent, selectedMinion, startingDeckCurrent, minionsdeck, starterMinionGrid) 
    {
    super (name);

    
        this.selectedEvent = selectedEvent;
        this.selectedMinion = selectedMinion;
        this.startingDeckCurrent = startingDeckCurrent;
        this.minionsdeck = minionsdeck;
        this.starterMinionGrid = starterMinionGrid;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;

        
    }


    execute ()
    {
       
        console.log("se ejecuta")
    
            if(this.startingDeckCurrent.deck.length < 3){
    
                let cell = this.starterMinionGrid.getEmptyCell();
                let card;
               
                if(this.minionsdeck.deck.length > 0){
                     
                card = this.minionsdeck.getRandomCard();
                
                this.startingDeckCurrent.deck.push(card);
    
                let index = this.minionsdeck.deck.indexOf(card);
                this.minionsdeck.deck.splice(index,1);
             
                
                this.setParentDeck(card, this.startingDeckCurrent);
    
                card.xPos = cell.xPos;
                card.yPos = cell.yPos;
                card.xSize = cell.xSize;
                card.ySize = cell.ySize;
                cell.state = CellStates.OCCUPIED;
                }

                //this.selectedMinion.events.push(this.selectedEvent);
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