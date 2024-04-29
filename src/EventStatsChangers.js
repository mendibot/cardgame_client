import Events from "./Events.js";
import { CardStates, CellStates } from "./Constants.js";

export default class EventStatsChanger extends Events
{
    constructor(name, selectedEvent, selectedMinion, deckEvents, foeBoardGrid) 
    {
    super (name);

    
        this.selectedEvent = selectedEvent;

        this.selectedMinion = selectedMinion;

        this.deckEvents = deckEvents;

        this.foeBoardGrid = foeBoardGrid;

        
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


                //////////////////////POSITION MODIFIER/////////////////////////////////

                let emptyCell;

                if (this.selectedEvent.positionModifier > 0)
                console.log(this.selectedEvent.positionModifier);
                {
                    emptyCell = this.foeBoardGrid.getNearbyEmptyCell(this.selectedMinion, this.selectedEvent);

                    if (emptyCell != undefined)
                    {
                        this.selectedMinion.xPos = emptyCell.xPos;
                        this.selectedMinion.yPos = emptyCell.xPos;
                        emptyCell.state = CellStates.OCCUPIED;

                    }
                    

                }

                ///////////////////////////////////////////////////////////////////////////////////

                
                return true; ///caundo es return true
                

            }
            
            return false;

           
           

    }


    findEmptyCell(i, j, positionModifier)
    {

    }

   



}
