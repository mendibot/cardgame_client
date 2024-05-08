import Events from "./Events.js";
import { CardStates } from "../Constants.js";

export default class EventStun extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents) 
    {
    super (name);

    
        this.selectedEvent      = selectedEvent;
        this.selectedMinion     = selectedMinion;
        this.deckEvents         = deckEvents;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;

        
    }


    execute ()
    {
        console.log("stun");
        console.log(this.selectedEvent);
       
        this.selectedEvent.state = CardStates.EVENT_USED;
        this.selectedEvent.zoomState = CardStates.NOT_SELECTED;

        console.log(this.selectedMinion.events);

        return true;

    }

}