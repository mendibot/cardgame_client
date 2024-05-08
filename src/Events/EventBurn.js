import Events from "./Events.js";
import { CardStates, EffectId } from "../Constants.js";

export default class EventBurn extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents, eventPreparation) 
    {
    super (name);

    
        this.selectedEvent      = selectedEvent;
        this.selectedMinion     = selectedMinion;
        this.deckEvents         = deckEvents;
        this.eventPreparation   = eventPreparation;
        this.parentEventCard    = selectedEvent;
        this.duration           = selectedEvent.duration;
    }


    execute() {        
        let oiled = false;
        let id;
    
        for (let i = 0; i < this.selectedMinion.events.length; i++) {
            if (this.selectedMinion.events[i].effects[0].value === EffectId.OILED) {
                id = this.selectedMinion.events[i].id;
                this.selectedMinion.events.splice(i, 1);
                oiled = true;
                break;
            }
        }
    
        for (let i = 0; i < this.eventPreparation.deck.length; i++) {
            if (this.eventPreparation.deck[i].id === id) {
                this.eventPreparation.deck.splice(i, 1);
            }    
        }
    
        if (oiled) {
            this.selectedMinion.modifiedBaseHp -= 1;
    
            if (this.selectedMinion.modifiedBaseHp < Math.ceil(this.selectedMinion.baseHp / 2)) {
                this.selectedMinion.modifiedBaseHp += 1;
            }
    
            this.selectedMinion.hp -= 3;
    
            if (this.selectedMinion.hp <= 0) {
                this.selectedMinion.hp = 1;
            }
    
            this.selectedMinion.events.push(this.selectedEvent);
            this.selectedEvent.state = CardStates.EVENT_USED;
            this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
        } else {
            this.selectedMinion.hp -= 3;
    
            if (this.selectedMinion.hp <= 0) {
                this.selectedMinion.hp = 1;
            }
    
            id = this.selectedEvent.id;
    
            this.selectedEvent.state = CardStates.NOT_SELECTED;
            this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
            this.selectedEvent.xPos = -500;
            this.selectedEvent.yPos = -500;
            this.deckEvents.deck.push(this.selectedEvent);
    
            for (let i = 0; i < this.eventPreparation.deck.length; i++) {
                if (this.eventPreparation.deck[i].id === id) {
                    this.eventPreparation.deck.splice(i, 1);
                }    
            }
        }
        
        return true;
    }
    
}