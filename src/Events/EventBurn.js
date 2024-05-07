import Events from "./Events.js";
import { CardStates, EffectId } from "../Constants.js";

export default class EventBurn extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents, eventPreparation) 
    {
    super (name);

    
        this.selectedEvent = selectedEvent;

        this.selectedMinion = selectedMinion;

        this.deckEvents = deckEvents;

        this.eventPreparation = eventPreparation;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;
    }


    execute ()
    {        

        let oiled = false;
        for (let i = 0; i < this.selectedMinion.events.length; i++) {
            console.log(this.selectedMinion.events[i].effects[0].value);
            if (this.selectedMinion.events[i].effects[0].value === EffectId.OILED){
                console.log(this.selectedMinion.events[i].effects);
                this.selectedMinion.events.splice(i, 1);
                oiled = true;
                break;
            }
        }

        if (oiled === true){

            this.selectedMinion.modifiedBaseHp -= 1;
            if (this.selectedMinion.modifiedBaseHp < Math.ceil(this.selectedMinion.baseHp / 2)){
                this.selectedMinion.modifiedBaseHp += 1
            }
            this.selectedMinion.hp -= 3;

            console.log("asdasd");

            this.selectedMinion.events.push(this.selectedEvent);
            this.selectedEvent.state = CardStates.EVENT_USED;
            this.selectedEvent.zoomState = CardStates.NOT_SELECTED;
            
        }
        else{
            this.selectedMinion.hp -= 3;
            console.log("LOLKLKLK");
        }
        return true;
    }
}