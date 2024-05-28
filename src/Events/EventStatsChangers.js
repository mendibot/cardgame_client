import Events from "./Events.js";
import { CardStates, MessageCategory } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventStatsChanger extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents, messages) 
    {
    super (name);

        this.selectedEvent  = selectedEvent;
        this.selectedMinion = selectedMinion;
        console.log(this.selectedMinion);

        this.deckEvents = deckEvents;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;

        this.messages = messages;

        
    }

    execute ()
    {
            if (this.selectedEvent.state != CardStates.EVENT_USED)
            { 
                if (this.selectedEvent.type === "buff" && this.selectedEvent.getAtk() > 0)
                    {
                        this.messages.temporalText.push(TemporalMessage.create("atk +" +  this.selectedEvent.getAtk(),this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "green", MessageCategory.DAMAGE));
                    }
                if (this.selectedEvent.type === "debuff" && this.selectedEvent.getAtk() < 0)
                    {
                        this.messages.temporalText.push(TemporalMessage.create("atk " +  this.selectedEvent.getAtk(),this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "red", MessageCategory.DAMAGE));
                    }
                if (this.selectedEvent.type === "buff" && this.selectedEvent.getDef() > 0)
                    {
                        this.messages.temporalText.push(TemporalMessage.create("def +" +  this.selectedEvent.getDef(),this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "green", MessageCategory.DAMAGE));
                    }
                if (this.selectedEvent.type === "debuff" && this.selectedEvent.getDef() < 0)
                    {
                        this.messages.temporalText.push(TemporalMessage.create("def " +  this.selectedEvent.getDef(),this.selectedMinion.xPos + this.selectedMinion.xSize / 2, this.selectedMinion.yPos, 40, 2, "red", MessageCategory.DAMAGE));
                    }
                this.selectedMinion.attack = this.selectedMinion.attack + this.selectedEvent.getAtk();    
                this.selectedMinion.defense = this.selectedMinion.defense + this.selectedEvent.getDef();    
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
