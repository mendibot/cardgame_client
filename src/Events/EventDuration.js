import { CardStates } from "../Constants.js";
import Events from "./Events.js";

export default class EventDuration extends Events
{
    constructor(name, deckEvents, preparedDeck, currentBoardMinions, foeBoardMinions, phase) 
    {
    super (name);

    
        this.deckEvents = deckEvents;
        this.preparedDeck = preparedDeck;
        this.currentBoardMinions = currentBoardMinions;
        this.foeBoardMinions = foeBoardMinions;
        this.phase = phase;
    }


    execute()
    {

        let selectedEvent;
        let affectedBoard;
        let affectedMinion;

        if (this.preparedDeck.isAnyEventUsed())
        {
            selectedEvent = this.preparedDeck.getEventUsed();
           console.log(selectedEvent);
            for (let i = 0; i < selectedEvent.length; i++) {
                
                if (selectedEvent[i].getDuration() > 0 && this.phase === 0)
                {
                    selectedEvent[i].reduceDuration();
                    //selectedEvent[i].state = CardStates.PREPARED; /////
                    
        
                }
                if (selectedEvent[i].getDuration() === 0 && this.phase === 1)
                    {
                        

                        if (selectedEvent[i].type === "buff" || selectedEvent[i].type === "defensive")
                        {
                            affectedBoard = this.currentBoardMinions;
                        }

                        if (selectedEvent[i].type === "debuff" || selectedEvent[i].type === "offensive")
                        {
                          
                            affectedBoard = this.foeBoardMinions;
                        }


                        affectedMinion = affectedBoard.findSelectedEventInMinion(selectedEvent[i]);

                        if (selectedEvent[i].type === "buff" || selectedEvent[i].type === "debuff")
                        {
                            affectedMinion.attack = affectedMinion.attack - selectedEvent[i].getAtk();
                            affectedMinion.defense = affectedMinion.defense - selectedEvent[i].getDef();
                        }
                        
                        affectedMinion.events.splice(0);
                        
                        selectedEvent[i].setToBaseDuration();
                        this.deckEvents.deck.push(selectedEvent[i]);

                        let index = selectedEvent[i].parentDeck.deck.indexOf(selectedEvent[i]);

                        selectedEvent[i].parentDeck.deck.splice(index,1); ///splice con la parentDeck que termina al ultimo
                        
                        selectedEvent[i].xPos = -500;
                        selectedEvent[i].yPos = -500;
                    }
        
        }

            

                
        }
    

    }    
   

}

    