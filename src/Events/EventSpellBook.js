import Events from "./Events.js";
import { CardStates, EffectId } from "../Constants.js";

export default class EventSpellBook extends Events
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


    execute() { ////PRIMERO de todo ejecuta efecto spell book para elegir que efectos se aplican //pero primero se ejecuta el 1 en orden

        this.selectedMinion.hp -= 4;
        if (this.selectedMinion.hp <= 0) {
            this.selectedMinion.hp = 1;
        }

            
        return true;
    }
    

}