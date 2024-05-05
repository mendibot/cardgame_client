import Phase from "./Phase.js";
import MessagePhases from "../Messages/MessagePhases.js";
export default class DiscardPhase extends Phase {
    constructor(name, hand, eventDeck, messages) {
        super(name);

        this.hand       = hand;
        this.eventDeck  = eventDeck;
        this.messages   = messages;
        this.countdownTexts = -1;
    }

    execute(){
        let selectedCard;

        if(this.hand.deck.length <= 4){
            return true;
        }
        else if (this.hand.isAnyCardSelected()){
            selectedCard = this.hand.getCardSelected();
            selectedCard.xPos = -500;
            selectedCard.yPos = -500;
            this.eventDeck[0].deck.push(selectedCard);

            let index = this.hand.deck.indexOf(selectedCard);

            this.hand.deck.splice(index, 1);

            return true;

        }

        //this.countdownTexts = -1;

        return false;
    }

}