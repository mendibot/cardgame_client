import Events from "./Events.js";
import { CardStates } from "../Constants.js";

export default class EventStatsChanger extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents) 
    {
    super (name);

        this.selectedEvent  = selectedEvent;
        this.selectedMinion = selectedMinion;
        this.deckEvents     = deckEvents;
    }

    execute() {
        if (this.selectedEvent.state != CardStates.EVENT_USED) {
            console.log("enetro");
            console.log(this.selectedMinion);
            this.selectedMinion.events.push(this.selectedEvent);
            this.selectedMinion.attack += this.selectedEvent.getAtk();
            this.selectedMinion.defense += this.selectedEvent.getDef();
            this.selectedEvent.state = CardStates.EVENT_USED;
            this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
            console.log("aplicado buff");
            return true;
        }
        return false;
    }
    




}
