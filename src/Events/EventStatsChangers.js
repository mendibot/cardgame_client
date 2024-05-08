import Events from "./Events.js";
import { CardStates } from "../Constants.js";

export default class EventStatsChanger extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents) 
    {
    super (name);

        this.selectedEvent  = selectedEvent;
        this.selectedMinion = selectedMinion;
        console.log(this.selectedMinion);

        this.deckEvents = deckEvents;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;

        
    }

    execute ()
    {
            if (this.selectedEvent.state != CardStates.EVENT_USED)
            { 
                this.selectedMinion.attack = this.selectedMinion.attack + this.selectedEvent.getAtk()    
                this.selectedMinion.defense = this.selectedMinion.defense + this.selectedEvent.getDef()    
                this.selectedEvent.state = CardStates.EVENT_USED;
                this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
                return true;
            }
            return false;
    }

    applyPositionModifier(positionModify, selectedCard)
    {
        ///por ahora lo hago a pelo y malamente . CORREGIR URGENTE LUEGO
        selectedCard.yPos = selectedCard.yPos + positionModify*(20); ///que baje o suba la otro grid sin coprobar si esta libre, a pelo
    }
}
