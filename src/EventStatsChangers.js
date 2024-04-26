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
        console.log("se ejecuta el evento");

        console.log(this.selectedMinion);
            if (this.selectedEvent.state != CardStates.EVENT_USED)
            {
                this.selectedMinion.eventId.push(this.selectedEvent.id);
                console.log(this.selectedMinion.eventId);

                this.selectedMinion.attack = this.selectedMinion.attack + this.selectedEvent.attack
                console.log(this.selectedEvent.attack);
                this.selectedMinion.defense = this.selectedMinion.defense + this.selectedEvent.defense
    
                this.selectedEvent.state = CardStates.EVENT_USED;
                this.selectedEvent.zoomState = CardStates.NOT_SELECTED;

                // if (this.selectedEvent.duration > 0)
                // {
                //     this.selectedEvent.duration --;
                //     this.selectedEvent.state = CardStates.PREPARED; /////
                // }
                // if (this.selectedEvent.duration === 0)
                // {
                //     this.selectedEvent.duration = this.selectedEvent.baseDuration;
                //     this.deckEvents.push(selectedEvent);

                //     console.log(this.selectedEvent.parentDeck);

                //     let index = this.selectedEvent.parentDeck.deck.indexOf(selectedEvent);
                //     console.log(index);
                //     this.selectedEvent.parentDeck.deck.splice(index,1); ///splice con la parentDeck que termina al ultimo                 
                // }
                return true;
                

            }
            
            return false;

            // if (this.selectedEvent.positionModifier > 0) ////Esto quitalo porque seleccionas que sitio poner el minion y no simplemente -1 posoition
            // {
            //     this.applyPositionModifier(this.selectedEvent.positionModifier, this.selectedMinion);
            // }
           

    }


    applyPositionModifier(positionModify, selectedCard)
    {

        ///por ahora lo hago a pelo y malamente . CORREGIR URGENTE LUEGO

        selectedCard.yPos = selectedCard.yPos + positionModify*(20); ///que baje o suba la otro grid sin coprobar si esta libre, a pelo


        ////////////////////////////////////////////////


        ///getGridPos of the card with card posit itself because is same as grid and apply the positionModify 
        //positionModify will carry you one line of arrays ahead or behind
        //check the empty cell of that arry starting with position of gridOFCardSselected on last array and can try -1 or +1 if not n++ until you find empty
        
    }




}
