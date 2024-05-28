import Events from "./Events.js";
import { CardStates, MessageCategory } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventBook extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents, messages) 
    {
    super (name);
        this.selectedEvent  = selectedEvent;
        this.selectedMinion = selectedMinion;
        this.deckEvents = deckEvents;
        this.parentEventCard = selectedEvent;
        this.duration = selectedEvent.duration;
        this.messages = messages;

        
    }


    execute() {
        let random = Math.floor(Math.random(1, 100));
        if(random < 60)
            {
                this.selectedMinion.attack += 2;
                this.messages.temporalText.push(TemporalMessage.create("atk +2" ,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "green", MessageCategory.DAMAGE));
            }
        if(random > 60)
            {
                this.selectedMinion.attack -= 1;
                this.messages.temporalText.push(TemporalMessage.create("atk -1" ,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "red", MessageCategory.DAMAGE));
            }
        return true;
    }
    

}