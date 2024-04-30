import { CardStates, EventEffects } from "./Constants.js";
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

        console.log(this.preparedDeck)
        console.log(this.preparedDeck.isAnyEventUsed());


        ////////SACA LOS EVENTS USED///////////////////////////
        if (this.preparedDeck.isAnyEventUsed())
        {
            selectedEvent = this.preparedDeck.getEventUsed();
            console.log(selectedEvent);
            for (let i = 0; i < selectedEvent.length; i++) {
                console.log(this.phase);
                if (selectedEvent[i].duration > 0 && this.phase === 0)
                {
                    selectedEvent[i].duration --;
                    //selectedEvent[i].state = CardStates.PREPARED; /////
                    console.log(selectedEvent);
        
                }
                if (selectedEvent[i].duration === 0 && this.phase === 1)
                {
                        console.log("is in zero");


            /////////////////EVENTS USED A ZERO DURATION///////////////////////

                        if (selectedEvent[i].type === "buff")
                        {
                            affectedBoard = this.currentBoardMinions;
                        }

                        if (selectedEvent[i].type === "debuff")
                        {
                            console.log(this.foeBoardMinions);
                            affectedBoard = this.foeBoardMinions;
                        }


                        affectedMinion = affectedBoard.findSelectedEventInMinion(selectedEvent[i]);
                        
                        affectedMinion.attack = affectedMinion.attack - selectedEvent[i].attack;
                        affectedMinion.defense = affectedMinion.defense - selectedEvent[i].defense;
                        
                        selectedEvent[i].duration = selectedEvent[i].baseDuration;
                        this.deckEvents.deck.push(selectedEvent[i]);

                        let index = selectedEvent[i].parentDeck.deck.indexOf(selectedEvent[i]);

                        selectedEvent[i].parentDeck.deck.splice(index,1); ///splice con la parentDeck que termina al ultimo
                        
                        selectedEvent[i].xPos = -500;
                        selectedEvent[i].yPos = -500;

                }


                // for (let i = 0; i < selectedEvent.effect.length; ++i)
                // {
                //     switch (selectedEvent.effect[i])
                //     {
                //     case EventEffects.STATS_CHANGER:
                //         affectedMinion.attack = affectedMinion.attack - selectedEvent.attack;
                //         affectedMinion.defense = affectedMinion.defense - selectedEvent.defense;
                //         break;
                    
                //     case EventEffects.OILED:
                //         affectedMinion.state = CardStates.NOT_SELECTED;
                //         break;

                //     case EventEffects.BURN:
                //         affectedMinion.hp = affectedMinion.baseHp;
                //         break;

                //     case EventEffects.ROOT:
                //         affectedMinion.state = CardStates.NOT_SELECTED;
                //         break;

                //     case EventEffects.STUN:
                //         affectedMinion.state = CardStates.NOT_SELECTED;
                //         break;

                //     default:
                //         break;


                //     }

                // }
                
                
            }               

        }    
    }

}

    