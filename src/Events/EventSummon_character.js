import Events from "./Events.js";
import { CardStates } from "../Constants.js";

export default class EventSummon_character extends Events
{
    constructor(name, selectedEvent, foeBoardDeck, currentBoardDeck, currentCharacterDeck, starterDeckCurrent, starterDeckFoe)
    {
    super (name);

    
        this.selectedEvent = selectedEvent;

        this.currentBoardDeck = currentBoardDeck;

        this.foeBoardDeck = foeBoardDeck;

        this.currentCharacterDeck = currentCharacterDeck;

        this.starterDeckCurrent = starterDeckCurrent;

        this.starterDeckFoe = starterDeckFoe;

        this.parentEventCard = selectedEvent;

        this.duration = selectedEvent.duration;
    }

    execute ()
    {
        switch (this.currentCharacterDeck.nameEn)
        {
            case "X.G":

                for (let i = 0; i < this.foeBoardDeck.deck.length; ++i)
                {
                    this.foeBoardDeck.deck[i].modifiedBaseHp += 5;
                    this.foeBoardDeck.deck[i].hp += 5;
                    this.foeBoardDeck.deck[i].events.push(this.selectedEvent)
                }


                for (let i = 0; i < this.starterDeckCurrent.deck.length; ++i)
                {
                    this.starterDeckCurrent.deck[i].modifiedBaseHp += 5;
                    this.starterDeckCurrent.deck[i].hp += 5;
                    this.starterDeckCurrent.deck[i].events.push(this.selectedEvent)
                }


                break;

            case "Angelo di Mortis":

                for (let i = 0; i < this.currentBoardDeck.deck.length; ++i)
                {
                    this.currentBoardDeck.deck[i].modifiedBaseHp -= 3;
                    this.currentBoardDeck.deck[i].hp -= 3;
                    this.currentBoardDeck.deck[i].events.push(this.selectedEvent)
                }


                for (let i = 0; i < this.starterDeckFoe.deck.length; ++i)
                {
                    this.starterDeckFoe.deck[i].modifiedBaseHp -= 3;
                    this.starterDeckFoe.deck[i].hp -= 3;
                    this.starterDeckFoe.deck[i].events.push(this.selectedEvent)
                }

                break;

                
            case "The Decrepit Trone":

                for (let i = 0; i < this.currentBoardDeck.deck.length; ++i)
                {
                    this.currentBoardDeck.deck[i].defense -= 2;
                    this.currentBoardDeck.deck[i].events.push(this.selectedEvent)
                }


                for (let i = 0; i < this.starterDeckFoe.deck.length; ++i)
                {
                    this.starterDeckFoe.deck[i].defense -= 2;
                    this.starterDeckFoe.deck[i].events.push(this.selectedEvent)
                    
                }

                break;

            case "Lucretia":

                for (let i = 0; i < this.foeBoardDeck.deck.length; ++i)
                {
                    this.foeBoardDeck.deck[i].attack += 2;
                    this.foeBoardDeck.deck[i].events.push(this.selectedEvent)
                }


                for (let i = 0; i < this.starterDeckCurrent.deck.length; ++i)
                {
                    this.starterDeckCurrent.deck[i].attack += 2;
                    this.starterDeckCurrent.deck[i].events.push(this.selectedEvent)
                }

                break;

            default:
            break;



        }
        
        console.log("stun");
        console.log(this.selectedEvent);

        let index = this.selectedEvent.parentDeck.deck.indexOf(this.selectedEvent);

        this.selectedEvent.parentDeck.deck.splice(index,1); ///splice con la parentDeck que termina al ultimo

        return true;

    }

}