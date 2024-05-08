import Events from "./Events.js";
import { CardStates,MessageCategory } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventRoot extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents,messages) 
    {
    super (name,messages);

    
        this.selectedEvent   = selectedEvent;
        this.selectedMinion  = selectedMinion;
        this.deckEvents      = deckEvents;
        this.messages        = messages;
        this.parentEventCard = selectedEvent;
        this.duration        = selectedEvent.duration;

        
    }


    execute ()
    {
        this.selectedMinion.events.push(this.selectedEvent);
        this.selectedEvent.state = CardStates.EVENT_USED;
        this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
        this.messages.temporalText.push(TemporalMessage.create("Rooted" ,this.selectedMinion.xPos + 20, this.selectedMinion.yPos, 25, 2, "ligthblue", MessageCategory.DAMAGE));
        return true;

    }

}