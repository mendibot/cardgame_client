import Events from "./Events.js";
import { CardStates, MessageCategory } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventWaterBucket extends Events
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
        let effectEnemyMinion;
        let eventEnemyMinion;
        let index;
    
        for (let i = 0; i < this.selectedMinion.events.length; ++i) {
            effectEnemyMinion = this.selectedMinion.events[i];
            eventEnemyMinion = effectEnemyMinion.parentEventCard;
            if ((eventEnemyMinion.cardId != 34 ) && (effectEnemyMinion.parentEventCard.type === "offensive" || effectEnemyMinion.parentEventCard.type === "debuff")) {
                
                eventEnemyMinion.setToBaseDuration();
                eventEnemyMinion.state = CardStates.NOT_SELECTED;
                this.deckEvents.deck.push(eventEnemyMinion);
                index = eventEnemyMinion.parentDeck.deck.indexOf(eventEnemyMinion);
                eventEnemyMinion.parentDeck.deck.splice(index, 1); // Elimina el evento de la baraja padre
                eventEnemyMinion.xPos = -500;
                eventEnemyMinion.yPos = -500;

               if (effectEnemyMinion.parentEventCard.type === "debuff")
                {
                    this.selectedMinion.attack = this.selectedMinion.attack - eventEnemyMinion.getAtk();
                    this.selectedMinion.defense = this.selectedMinion.defense - eventEnemyMinion.getDef(); 
                }
               
                index = this.selectedMinion.events.indexOf(effectEnemyMinion);
                this.selectedMinion.events.splice(index,1);

                i = i -1;

            }
        }

        this.messages.temporalText.push(TemporalMessage.create("bad effects gone" ,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "green", MessageCategory.DAMAGE));
        return true;
    }
}

