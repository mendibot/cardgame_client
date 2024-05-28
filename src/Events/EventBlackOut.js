import Events from "./Events.js";
import { CardStates,MessageCategory } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventConfusion extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents,messages) 
    {
    super (name,messages);
        this.selectedEvent      = selectedEvent;
        this.selectedMinion     = selectedMinion;
        this.deckEvents         = deckEvents; 
        this.messages           = messages;
        this.parentEventCard    = selectedEvent;
        this.duration           = selectedEvent.duration;
    }


    execute() {
        
        this.messages.temporalText.push(TemporalMessage.create("Confused" ,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "red", MessageCategory.DAMAGE));
        return true;
        
        
    }
    


    
}