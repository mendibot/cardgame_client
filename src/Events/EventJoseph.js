
import Events from "./Events.js";

export default class EventJoseph extends Events
{
    constructor(name, eventPreparation, eventPreparationFoe, boardDeckCurrent, boardDeckFoe, deckEvents, starterCurrent, starterFoe) 
    {
    super (name);
        this.eventPreparation    = eventPreparation;
        this.eventPreparationFoe = eventPreparationFoe;

        this.boardDeckCurrent = boardDeckCurrent;
        this.boardDeckFoe = boardDeckFoe;

        this.starterCurrent = starterCurrent;
        this.starterFoe = starterFoe;

        this.deckEvents = deckEvents;
       
    }


    execute() {
        for (let i = 0; i < this.eventPreparation.deck; ++i)
            {
                this.deckEvents.push(this.eventPreparation.deck[i]);
            }
        for (let i = 0; i < this.eventPreparationFoe.deck; ++i)
            {
                this.deckEvents.push(this.eventPreparationFoe.deck[i]);
            }
            ////////////////////////////////////////////////////
        let selectedEvent = [];
        let affectedMinion;
        let preparationDecks = [this.eventPreparation, this.eventPreparationFoe];
        let boardDecks = [this.boardDeckCurrent, this.boardDeckFoe];

        for (let j = 0; j < preparationDecks.length; ++j)
            {
                if (preparationDecks[j].isAnyEventUsed())
                    {
                        selectedEvent = preparationDecks[j].getEventUsed();
                        for (let i = 0; i < selectedEvent.length; i++) {
                            if (["buff", "debuff"].includes(selectedEvent[i].type))
                                {
                                    for (let z = 0; z < boardDecks.length; ++z)
                                        {
                                            if (boardDecks[z].isAnySelectedEventInMinion(selectedEvent[i]))
                                                {
                                                    affectedMinion = boardDecks[z].findSelectedEventInMinion(selectedEvent[i]);
                                                    affectedMinion.attack = affectedMinion.attack - selectedEvent[i].getAtk();
                                                    affectedMinion.defense = affectedMinion.defense - selectedEvent[i].getDef();
                                                }
                                        }
                                }
                        }
                    }
                }        
            //////////////////////////////////////////////////////
        
        for (let i = 0; i < this.eventPreparation.deck.length; ++i){
            this.eventPreparation.deck[i].setToBaseDuration();
            this.eventPreparation.deck[i].state = CardStates.NOT_SELECTED;
            this.deckEvents.deck.push(this.eventPreparation.deck[i]);
        }

        for (let i = 0; i < this.eventPreparationFoe.deck.length; ++i){
            this.eventPreparationFoe.deck[i].setToBaseDuration();
            this.eventPreparationFoe.deck[i].state = CardStates.NOT_SELECTED;
            this.deckEvents.deck.push(this.eventPreparationFoe.deck[i]);
        }

        this.eventPreparation.deck.splice(0);
        this.eventPreparationFoe.deck.splice(0);

        const decksToApply = [this.boardDeckCurrent.deck, this.boardDeckFoe.deck, this.starterCurrent.deck, this.starterFoe.deck]

        for (let i = 0; i < decksToApply.length; ++i)
            {
                for (let j = 0; j < decksToApply[i].length; ++j) {
                    decksToApply[i][j].weapon = undefined;
                    decksToApply[i][j].hp = 2;
                    if (decksToApply[i][j].events.length > 0) {
                        decksToApply[i][j].events.splice(0);
                    }
                }
            }

        ///elimina joseph de su grid o de su different deck????
    }
    

}