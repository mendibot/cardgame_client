import Events from "./Events.js";
import { CardStates } from "../Constants.js";

export default class EventWaterBucket extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents) 
    {
    super (name);

    
        this.selectedEvent = selectedEvent;

        this.selectedMinion = selectedMinion;

        this.deckEvents = deckEvents;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;

        
    }


    execute ()
    {
        let eventEnemyMinion;
        let index;
    
        for (let i = 0; i < this.selectedMinion.events.length; ++i)
        {
            eventEnemyMinion = this.selectedMinion.events[i];
            if (eventEnemyMinion.type === "offensive")
            {
                eventEnemyMinion.setToBaseDuration();
                this.deckEvents.deck.push(eventEnemyMinion);
        
                index = eventEnemyMinion.parentDeck.deck.indexOf(eventEnemyMinion);
        
                eventEnemyMinion.parentDeck.deck.splice(index,1); ///splice con la parentDeck que termina al ultimo
                
                eventEnemyMinion.xPos = -500;
                eventEnemyMinion.yPos = -500;

                this.selectedMinion.deleteDesiredEffect(eventEnemyMinion); //elimina el efecto al minion

            }
        }
       
        this.selectedEvent.state = CardStates.EVENT_USED;
        this.selectedEvent.zoomState = CardStates.NOT_SELECTED;

        return true;

    }

}