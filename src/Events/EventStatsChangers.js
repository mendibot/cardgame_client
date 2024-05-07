import Events from "./Events.js";
import { CardStates } from "../Constants.js";

export default class EventStatsChanger extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents) 
    {
    super (name);

    
        this.selectedEvent = selectedEvent;

        this.selectedMinion = selectedMinion;
        console.log(this.selectedMinion);

        this.deckEvents = deckEvents;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;

        
    }


    execute ()
    {


            if (this.selectedEvent.state != CardStates.EVENT_USED)
            {console.log("enetro"); 
                console.log(this.selectedMinion);

                this.selectedMinion.attack = this.selectedMinion.attack + this.selectedEvent.getAtk()
    
                this.selectedMinion.defense = this.selectedMinion.defense + this.selectedEvent.getDef()
    
                this.selectedEvent.state = CardStates.EVENT_USED;
                this.selectedEvent.zoomState = CardStates.NOT_SELECTED;

                console.log("aplicado buff");

                return true;
                

            }
            
            return false;

          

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
