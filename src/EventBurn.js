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
        if (this.selectedMinion.state === CardStates.OILED)
        {
            
            
            this.hpReductionWithoutKilling();

            this.selectedMinion.state = CardStates.NOT_SELECTED;
            this.selectedEvent.state = CardStates.EVENT_USED;
            this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
        }
       

    }

    hpReductionWithoutKilling() //mejora codigo
    {
        if (this.selectedMinion.hp > 3)
        {
            this.selectedMinion.hp = this.selectedMinion.hp - 3;
        }

        if (this.selectedMinion.hp > 2)
        {
            this.selectedMinion.hp = this.selectedMinion.hp - 2;
        }

        if (this.selectedMinion.hp > 1)
        {
            this.selectedMinion.hp = this.selectedMinion.hp - 1;
        }   

    }

}