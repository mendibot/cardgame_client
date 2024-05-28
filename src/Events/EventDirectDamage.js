import Events from "./Events.js";
import TemporalMessage from "../Messages/TemporalMessages.js";
import { MessageCategory } from "../Constants.js";

export default class EventDirectDamage extends Events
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
        let damage;
        let life_original = this.selectedMinion.hp;
        this.selectedMinion.hp -= 4;
        damage = 4;
        if (this.selectedMinion.hp <= 0) {
            this.selectedMinion.hp = 1;
            damage = life_original -1;
        }
        this.messages.temporalText.push(TemporalMessage.create("-" +  damage,this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "red", MessageCategory.DAMAGE));
        return true;
    }
    

}