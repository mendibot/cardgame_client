import Events from "./Events.js";

export default class EventStatsChanger extends Events
{
    constructor(name, selectedEvent, selectedMinion) 
    {
    super (name);

    
        this.selectedEvent = selectedEvent;

        this.selectedMinion = selectedMinion;

        
    }


    execute ()
    {
       
            this.selectedMinion.attack = this.selectedMinion.attack + this.selectedEvent.attack
            this.selectedMinion.defense = this.selectedMinion.defense + this.selectedEvent.defense
            

            if (this.selectedEvent.positionModifier > 0)
            {
                this.applyPositionModifier(this.selectedEvent.positionModifier, this.selectedMinion);
            }
           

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
