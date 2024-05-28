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
        this.messages.temporalText.push(TemporalMessage.create("Stuned" ,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "grey", MessageCategory.DAMAGE));
        return true;
    }

}