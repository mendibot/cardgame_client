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
        let index;
        let random = 0;

        this.selectedMinion.hp -= 4;
        if (this.selectedMinion.hp <= 0) {
            this.selectedMinion.hp = 1;
        }

        if (random === 0)
            {
                for (let i = 0; i < this.selectedEvent.events.length; ++i)
                    {
                        if (this.selectedEvent.events[i].value != EffectId.STUN)
                            {
                                index = this.selectedEvent.events.indexOf(this.selectedEvent.events[i])
                                this.selectedEvent.events.splice(index, 1);
                                i = i -1;
                            }
                    }
            }

        if (random === 1)
            {
                for (let i = 0; i < this.selectedEvent.events.length; ++i)
                    {
                        if (this.selectedEvent.events[i].value != EffectId.CONFUSION)
                            {
                                index = this.selectedEvent.events.indexOf(this.selectedEvent.events[i])
                                this.selectedEvent.events.splice(index, 1);
                                i = i -1;
                            }
                    }
            }

        if (random === 2)
            {
                for (let i = 0; i < this.selectedEvent.events.length; ++i)
                    {
                        if (this.selectedEvent.events[i].value != EffectId.BURN)
                            {
                                index = this.selectedEvent.events.indexOf(this.selectedEvent.events[i])
                                this.selectedEvent.events.splice(index, 1);
                                i = i -1;
                            }
                    }
            }

            
        return true;
    }
    

}