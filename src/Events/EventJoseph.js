
import Events from "./Events.js";
import { CardStates, MessageCategory } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class EventJoseph extends Events
{
    constructor(name, eventPreparation, eventPreparationFoe, boardDeckCurrent, boardDeckFoe, deckEvents, starterCurrent, starterFoe, messages) 
    {
    super (name);
        this.eventPreparation    = eventPreparation;
        this.eventPreparationFoe = eventPreparationFoe;

        this.boardDeckCurrent = boardDeckCurrent;
        this.boardDeckFoe = boardDeckFoe;

        this.starterCurrent = starterCurrent;
        this.starterFoe = starterFoe;

        this.deckEvents = deckEvents;

        this.messages = messages;
       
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
            if (this.eventPreparation.deck[i].category === "event"){this.eventPreparation.deck[i].setToBaseDuration();}
            if (this.eventPreparation.deck[i].category === "weapon"){this.eventPreparation.deck[i].setToBaseTurnOfUse();}
            this.eventPreparation.deck[i].state = CardStates.NOT_SELECTED;
            this.eventPreparation.deck[i].xPos = -500;
            this.eventPreparation.deck[i].yPos = -500;
            this.deckEvents.deck.push(this.eventPreparation.deck[i]);
        }

        for (let i = 0; i < this.eventPreparationFoe.deck.length; ++i){
            if (this.eventPreparationFoe.deck[i].category === "event"){this.eventPreparationFoe.deck[i].setToBaseDuration();}
            if (this.eventPreparationFoe.deck[i].category === "weapon"){this.eventPreparationFoe.deck[i].setToBaseTurnOfUse();}
            this.eventPreparationFoe.deck[i].state = CardStates.NOT_SELECTED;
            this.eventPreparationFoe.deck[i].xPos = -500;
            this.eventPreparationFoe.deck[i].yPos = -500;
            this.deckEvents.deck.push(this.eventPreparationFoe.deck[i]);
        }

        this.eventPreparation.deck.splice(0);
        this.eventPreparationFoe.deck.splice(0);

        const decksToApply = [this.boardDeckCurrent.deck, this.boardDeckFoe.deck, this.starterCurrent.deck, this.starterFoe.deck];
        let damage;

        for (let i = 0; i < decksToApply.length; ++i)
            {
                for (let j = 0; j < decksToApply[i].length; ++j) {
                    if (decksToApply[i][j].events != "joseph") {
                        decksToApply[i][j].weapon = undefined;
                        damage = 2 - decksToApply[i][j].hp;
                        decksToApply[i][j].hp = 2;
                        this.messages.temporalText.push(TemporalMessage.create(damage,decksToApply[i][j].xPos + 75, decksToApply[i][j].yPos + 20, 40, 2, "yellow", MessageCategory.DAMAGE));
                        decksToApply[i][j].events = "joseph"
                    }
                }
            }
    }
    

}