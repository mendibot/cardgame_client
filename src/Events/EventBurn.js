import Events from "./Events.js";
import { CardStates, EffectId,MessageCategory } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventBurn extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents, eventPreparation, messages) 
    {
    super (name,messages);

    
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
            if (this.selectedMinion.events[i].name === EffectId.OILED) {
                id = this.selectedMinion.events[i].parentEventCard.id;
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
            else{
                this.messages.temporalText.push(TemporalMessage.create("-" + 1 + " MaxHP",this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos + 40, 25, 2, "red", MessageCategory.DAMAGE));
            }
    
            this.selectedMinion.hp -= 3;
            
            this.messages.temporalText.push(TemporalMessage.create("-" + 3,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos + 20, 25, 2, "red", MessageCategory.DAMAGE));
            this.messages.temporalText.push(TemporalMessage.create("Burned" ,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 25, 2, "red", MessageCategory.DAMAGE));

            if (this.selectedMinion.hp <= 0) {
                this.selectedMinion.hp = 1;
            }
    
        } else {

            this.selectedMinion.hp -= 3;
            this.messages.temporalText.push(TemporalMessage.create("-" + 3,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos + 20, 40, 2, "red", MessageCategory.DAMAGE));
            if (this.selectedMinion.hp <= 0) {
                this.selectedMinion.hp = 1;
            }
            
            for (let i = 0; i < this.selectedMinion.events.length; i++) {
                console.log(this.selectedMinion.events);
                if (this.selectedMinion.events[i].name === 2){
                    this.selectedMinion.events.splice(i, 1);
                }
                
            }
            
            id = this.selectedEvent.id;
    
    
            for (let i = 0; i < this.eventPreparation.deck.length; i++) {
                if (this.eventPreparation.deck[i].id === id) {
                    this.eventPreparation.deck.splice(i, 1);
                }    
            }
        }
        
        return true;
    }
    
}