import { CardStates } from "../Constants.js";
import Events from "./Events.js";

export default class EventDuration extends Events
{
    constructor(name, deckEvents, preparedDeck, currentBoardMinions, foeBoardMinions, phase) 
    {
    super (name);
        this.deckEvents             = deckEvents;
        this.preparedDeck           = preparedDeck;
        this.currentBoardMinions    = currentBoardMinions;
        this.foeBoardMinions        = foeBoardMinions;
        this.phase                  = phase;
    }


    execute() {
        let selectedEvent;
        let affectedBoard;
        let affectedMinion;
        let index;

        if (this.preparedDeck.isAnyEventUsed())
        {
            selectedEvent = this.preparedDeck.getEventUsed();
            console.log(selectedEvent);
            for (let i = 0; i < selectedEvent.length; i++) {
                
                if (selectedEvent[i].getDuration() > 0 && this.phase === 0)
                    {
                    selectedEvent[i].reduceDuration();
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

                            affectedMinion.deleteDesiredEffect(selectedEvent[i]);

                            /////PARA HACER:si es joseph o alguna carta de solo aparecer una vez, no se devuelve a la baraja deckEvents
                            selectedEvent[i].setToBaseDuration();
                            this.deckEvents.deck.push(selectedEvent[i]);

                            index = selectedEvent[i].parentDeck.deck.indexOf(selectedEvent[i]);
                            selectedEvent[i].parentDeck.deck.splice(index,1); 
                            selectedEvent[i].xPos = -500;
                            selectedEvent[i].yPos = -500;

                   }
            }      
        }
    }       
}

    