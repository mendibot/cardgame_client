import Events from "./Events.js";
import { CardStates } from "./Constants.js";

export default class EventStatsChanger extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents) 
    {
    super (name);

    
        this.selectedEvent = selectedEvent;

        this.selectedMinion = selectedMinion;

        this.deckEvents = deckEvents;

        
    }


    execute ()
    {
        let randomNumber = Math.random();

        //to get 50% chance 
        let number = Math.floor(randomNumber + 0.5);

        if (number === 0)
        {
            this.selectedMinion.state = CardStates.CONFUSED;
        }

        if (number === 1)
        {
            this.selectedMinion.state = CardStates.NOT_SELECTED;

        }


        this.selectedEvent.state = CardStates.EVENT_USED;
        this.selectedEvent.zoomState = CardStates.NOT_SELECTED;

    }

}