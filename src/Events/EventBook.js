import Events from "./Events.js";
import { CardStates } from "../Constants.js";

export default class EventBook extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents) 
    {
    super (name);
        this.selectedEvent  = selectedEvent;
        this.selectedMinion = selectedMinion;
        this.deckEvents = deckEvents;
        this.parentEventCard = selectedEvent;
        this.duration = selectedEvent.duration;

        
    }


    execute() {
        let random = Math.floor(Math.random(1, 100));
        if(random < 60)
            {
                this.selectedMinion.attack += 2;
            }
        if(random > 60)
            {
                this.selectedMinion.attack -= 1;
            }
        return true;
    }
    

}