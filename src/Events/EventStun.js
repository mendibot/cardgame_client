import Events from "./Events.js";
import { CardStates,MessageCategory, EffectId } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventStun extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents,messages) 
    {
    super (name,messages);

    
        this.selectedEvent      = selectedEvent;
        this.selectedMinion     = selectedMinion;
        this.deckEvents         = deckEvents;
        this.parentEventCard    = selectedEvent;
        this.duration           = selectedEvent.duration;
        this.messages           = messages;

        
    }


    execute ()
    {
        console.log("stun");
        console.log(this.selectedEvent);
        this.selectedMinion.events.push(this.selectedEvent);
        this.selectedEvent.state = CardStates.EVENT_USED;
        this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
        this.messages.temporalText.push(TemporalMessage.create("Stuned" ,this.selectedMinion.xPos + 20, this.selectedMinion.yPos, 25, 2, "grey", MessageCategory.DAMAGE));
        return true;
    }

}