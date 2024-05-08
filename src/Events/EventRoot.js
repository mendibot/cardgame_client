import Events from "./Events.js";
import { CardStates } from "../Constants.js";

export default class EventRoot extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents) 
    {
    super (name);

    
        this.selectedEvent  = selectedEvent;
        this.selectedMinion = selectedMinion;
        this.deckEvents     = deckEvents;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;

        
    }


    execute ()
    {
        // this.selectedEvent.state = CardStates.EVENT_USED;
        // this.selectedEvent.zoomState = CardStates.NOT_SELECTED;

        return true;

    }

}