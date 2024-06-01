import { CardStates } from "../Constants.js";
import Events from "./Events.js";

export default class EventDuration extends Events
{
    constructor(name, deckEvents, preparedDeck, currentBoardMinions, foeBoardMinions, phase, starterDeckCurrent, starterDeckFoe, josephDeck) 
    {
    super (name);
        this.deckEvents             = deckEvents;
        this.preparedDeck           = preparedDeck;
        this.currentBoardMinions    = currentBoardMinions;
        this.foeBoardMinions        = foeBoardMinions;
        this.phase                  = phase;
        this.starterDeckCurrent     =starterDeckCurrent;
        this.starterDeckFoe         = starterDeckFoe;
        this.josephDeck             = josephDeck;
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
                            if (selectedEvent[i].cardId != 34)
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
        
                                    affectedMinion.deleteDesiredEffect(selectedEvent[i]);

                                }

                            ///////////////////////////////////////////////////////////////////////////////

                            if (selectedEvent[i].cardId === 34)
                                {
                                    for (let j = 0; j < this.foeBoardMinions.deck.length; ++j)
                                        {
                                            affectedMinion = this.foeBoardMinions.findSelectedEventInMinion(selectedEvent[i]);

                                            affectedMinion.deleteDesiredEffect(selectedEvent[i]);
                                        }

                                    for (let k = 0; k < this.starterDeckFoe.deck.length; ++k)
                                        {
                                            affectedMinion = this.starterDeckFoe.findSelectedEventInMinion(selectedEvent[i]);

                                            affectedMinion.deleteDesiredEffect(selectedEvent[i]);

                                        } 

                                }

                            ///////////////////////////////////////////////////////////////////////////////
                            
                            if (selectedEvent[i].type === "buff" || selectedEvent[i].type === "debuff")
                                {
                                    affectedMinion.attack = affectedMinion.attack - selectedEvent[i].getAtk();
                                    affectedMinion.defense = affectedMinion.defense - selectedEvent[i].getDef();
                                }

                            // affectedMinion.deleteDesiredEffect(selectedEvent[i]);

                            /////PARA HACER:si es joseph o alguna carta de solo aparecer una vez, no se devuelve a la baraja deckEvents
                            selectedEvent[i].setToBaseDuration();
                            selectedEvent[i].state = CardStates.NOT_SELECTED;
                            this.deckEvents.deck.push(selectedEvent[i]);

                            index = selectedEvent[i].parentDeck.deck.indexOf(selectedEvent[i]);
                            selectedEvent[i].parentDeck.deck.splice(index,1); 
                            selectedEvent[i].xPos = -500;
                            selectedEvent[i].yPos = -500;

                   }
            }      
        }

        if (this.josephDeck.deck.length > 0){
            if (this.josephDeck.deck[0].duration > 0 && this.phase === 0)
                {
                    this.josephDeck.deck[0].duration -= 1;
                }
            if (this.josephDeck.deck[0].duration === 0 && this.phase === 1)
                {
                    this.josephDeck.deck.splice(0);

                    const decks = [this.currentBoardMinions, this.foeBoardMinions, this.starterDeckCurrent, this.starterDeckFoe]
                    for (let i = 0; i < decks.length; ++i)
                        {
                            for (let j = 0; j < decks[i].deck.length; ++j)
                                {
                                    decks[i].deck[j].hp = 10;
                                    decks[i].deck[j].events = [];
                                }
                        }
                }
        }
    }       
}

    