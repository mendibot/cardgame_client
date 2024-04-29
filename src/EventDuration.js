import { CardStates, EventEffects } from "./Constants.js";
import Events from "./Events.js";

export default class EventDuration extends Events
{
    constructor(name, deckEvents, preparedDeck, currentBoardMinions, foeBoardMinions) 
    {
    super (name);

    
        this.deckEvents = deckEvents;
        this.preparedDeck = preparedDeck;
        this.currentBoardMinions = currentBoardMinions;
        this.foeBoardMinions = foeBoardMinions;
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

        if (selectedEvent.duration > 0)
        {
            selectedEvent.duration --;
            //selectedEvent.state = CardStates.PREPARED; /////
            console.log(selectedEvent);


            /////////////////EVENTS USED A ZERO DURATION///////////////////////

            if (selectedEvent.duration === 0)
            {
                console.log("is in zero");

                if (selectedEvent.type === "buff")
                {
                    affectedBoard = this.currentBoardMinions;
                }

                if (selectedEvent.type === "debuff")
                {
                    console.log(this.foeBoardMinions);
                    affectedBoard = this.foeBoardMinions;
                }


                affectedMinion = affectedBoard.findSelectedEventInMinion(selectedEvent); ///encuentra los eventos que se le ha aplicado al minion

                for (let i = 0; i < selectedEvent.effect.length; ++i)
                {
                    switch (selectedEvent.effect[i])
                    {
                    case EventEffects.STATS_CHANGER:
                        affectedMinion.attack = affectedMinion.attack - selectedEvent.attack;
                        affectedMinion.defense = affectedMinion.defense - selectedEvent.defense;
                        break;
                    
                    case EventEffects.OILED:
                        affectedMinion.state = CardStates.NOT_SELECTED;
                        break;

                    case EventEffects.BURN:
                        affectedMinion.hp = affectedMinion.baseHp;
                        break;

                    case EventEffects.ROOT:
                        affectedMinion.state = CardStates.NOT_SELECTED;
                        break;

                    case EventEffects.STUN:
                        affectedMinion.state = CardStates.NOT_SELECTED;
                        break;

                    default:
                        break;


                    }

                }
                
                
               
                
                selectedEvent.duration = selectedEvent.baseDuration;
                this.deckEvents.deck.push(selectedEvent);

                console.log(this.deckEvents.deck);
                console.log(selectedEvent); 

                console.log(selectedEvent.parentDeck);

                let index = selectedEvent.parentDeck.deck.indexOf(selectedEvent);
                console.log(index);
                selectedEvent.parentDeck.deck.splice(index,1); ///splice con la parentDeck que termina al ultimo
                
                selectedEvent.xPos = -500;
                selectedEvent.yPos = -500;
            }
   
        }

            
    }
 

    }    
   

}

    