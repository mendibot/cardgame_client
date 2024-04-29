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

        ///////current phase 50% gets done 
        this.selectedMinion.state = CardStates.CONFUSED; //// IN EVERY PHASE , PUT A CONDITION THAT IF MINION CONFUSED, 50% CHANCE THAT PHASE DONE

        this.selectedEvent.state = CardStates.EVENT_USED;
        this.selectedEvent.zoomState = CardStates.NOT_SELECTED;

    }

}