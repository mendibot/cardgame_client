import { CardStates } from "./Constants.js";
import Events from "./Events.js";

export default class EventDuration extends Events
{
    constructor(name, deckEvents, preparedDeck, currentBoardMinions, foeBoardMinions) 
    {
    super (name);

    
        this.deckEvents = deckEvents;
        this.preparedDeck = preparedDeck;
        this.currentBoardMinions = currentBoardMinions;
        this.foeBoardMinions = foeBoardMinions;
    }


    execute()
    {

        let selectedEvent;
        let affectedBoard;
        let affectedMinion;

        console.log(this.preparedDeck)
        console.log(this.preparedDeck.isAnyEventUsed())
        if (this.preparedDeck.isAnyEventUsed())
    {
        selectedEvent = this.preparedDeck.getEventUsed();

        console.log(selectedEvent);

        if (selectedEvent.duration > 0)
        {
            selectedEvent.duration --;
            //selectedEvent.state = CardStates.PREPARED; /////
            console.log(selectedEvent);

            if (selectedEvent.duration === 0)
        {
            console.log("is in zero");

            if (selectedEvent.type === "buff")
            {
                affectedBoard = this.currentBoardMinions;
            }

            if (selectedEvent.type === "debuff")
            {
                console.log(this.foeBoardMinions);
                affectedBoard = this.foeBoardMinions;
            }


            affectedMinion = affectedBoard.findSelectedEventInMinion(selectedEvent);
            
            affectedMinion.attack = affectedMinion.attack - selectedEvent.attack;
            affectedMinion.defense = affectedMinion.defense - selectedEvent.defense;
            
            selectedEvent.duration = selectedEvent.baseDuration;
            this.deckEvents.deck.push(selectedEvent);

            console.log(this.deckEvents.deck);
            console.log(selectedEvent); 

            console.log(selectedEvent.parentDeck);

            let index = selectedEvent.parentDeck.deck.indexOf(selectedEvent);
            console.log(index);
            selectedEvent.parentDeck.deck.splice(index,1); ///splice con la parentDeck que termina al ultimo
            
            selectedEvent.xPos = -500;
            selectedEvent.yPos = -500;
        }
   
        }

            
    }
 

    }    
   

}

    