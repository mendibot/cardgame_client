import Events from "./Events.js";
import { CardStates, MessageCategory, Battlefield, State } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";
import globals from "../globals.js";

export default class EventSummon_character extends Events
{
    constructor(name, selectedEvent, currentBoardDeck, foeBoardDeck, currentCharacterDeck, starterDeckCurrent, starterDeckFoe, messages)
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
        this.messages = messages;
    }

    execute() {
        let decksToApply = [];
        switch (this.currentCharacterDeck.name[0]) {
            case "X.G":
                globals.battelfield = Battlefield.CHARACTER_XG;
                globals.gameState = State.BATTLEFIELD;
                decksToApply = [this.currentBoardDeck, this.starterDeckCurrent];
                console.log(decksToApply);   
                for (let i = 0; i < decksToApply.length; ++i) {
                    for (let j = 0; j < decksToApply[i].deck.length; ++j){
                        decksToApply[i].deck[j].modifiedBaseHp += 3;
                        decksToApply[i].deck[j].hp             += 3;
                        this.messages.temporalText.push(TemporalMessage.create("+5",decksToApply[i].deck[j].xPos + decksToApply[i].deck[j].xSize / 2,  decksToApply[i].deck[j].yPos, 40, 2, "green", MessageCategory.DAMAGE));
                    }
                }
                break;
            case "Angelo di Mortis":
                globals.battelfield = Battlefield.CHARACTER_ANGELO;
                globals.gameState = State.BATTLEFIELD;
                decksToApply = [this.foeBoardDeck, this.starterDeckFoe];
                console.log(decksToApply);   
                for (let i = 0; i < decksToApply.length; ++i) {
                    for (let j = 0; j < decksToApply[i].deck.length; ++j){
                        decksToApply[i].deck[j].modifiedBaseHp -= 3;
                        decksToApply[i].deck[j].hp             -= 3;
                        if (decksToApply[i].deck[j].hp <= 0) {
                            decksToApply[i].deck[j].hp = 1;
                        }
                        this.messages.temporalText.push(TemporalMessage.create("-3",decksToApply[i].deck[j].xPos + decksToApply[i].deck[j].xSize / 2,  decksToApply[i].deck[j].yPos, 40, 2, "red", MessageCategory.DAMAGE));
                    }
                }
                break;
            case "The Decrepit Trone":
                globals.battelfield = Battlefield.CHARACTER_CHAIR;
                globals.gameState = State.BATTLEFIELD;
                decksToApply = [this.foeBoardDeck, this.starterDeckFoe];
                console.log(decksToApply);  
                for (let i = 0; i < decksToApply.length; ++i) {
                    for (let j = 0; j < decksToApply[i].deck.length; ++j){
                        decksToApply[i].deck[j].defense -= 3;
                        this.messages.temporalText.push(TemporalMessage.create("def -3",decksToApply[i].deck[j].xPos + decksToApply[i].deck[j].xSize / 2,  decksToApply[i].deck[j].yPos, 40, 2, "red", MessageCategory.DAMAGE));
                    }
                }
                break;
            case "Lucretia":
                globals.battelfield = Battlefield.CHARACTER_LUKRETIA;
                globals.gameState = State.BATTLEFIELD;
                decksToApply = [this.currentBoardDeck, this.starterDeckCurrent];
                console.log(decksToApply);   
                for (let i = 0; i < decksToApply.length; ++i) {
                    for (let j = 0; j < decksToApply[i].deck.length; ++j){
                        if (decksToApply[i].deck[j].cardId != 11) {
                                decksToApply[i].deck[j].attack += 3;
                                this.messages.temporalText.push(TemporalMessage.create("atk +3",decksToApply[i].deck[j].xPos + decksToApply[i].deck[j].xSize / 2,  decksToApply[i].deck[j].yPos, 40, 2, "green", MessageCategory.DAMAGE));
                            }
                        if (decksToApply[i].deck[j].cardId === 11){
                            decksToApply[i].deck[j].attack += 5;
                            this.messages.temporalText.push(TemporalMessage.create("LOVE atk +10",decksToApply[i].deck[j].xPos + decksToApply[i].deck[j].xSize / 2,  decksToApply[i].deck[j].yPos, 40, 2, "green", MessageCategory.DAMAGE));
                            }
                    }
                }
                break;
            default:
                break;
        }
        let index = this.selectedEvent.parentDeck.deck.indexOf(this.selectedEvent);
        this.selectedEvent.parentDeck.deck.splice(index, 1); // Elimina el evento de la baraja padre
        return true;
    }
    

}