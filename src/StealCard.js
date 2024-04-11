import Phase from "./Phase.js"
import { StealStates } from "./Constants.js";
class StealCard extends Phase {
    constructor(name, actionsAllowed, commonDeck, playerHand,gridHand) {
        super(name, actionsAllowed);
        this.commonDeck = commonDeck;
        this.playerHand = playerHand;
        this.gridHand   = gridHand;
        this.state      = -1;
    }

    execute() {

switch (this.state) {
    case StealStates.COMPROBATION:
        
        let needToSteal = this.playerHand.isNecesariToSteal();

        if(needToSteal){
            this.state = StealStates.STEAL_CARD;
        }
        else{
            this.state = StealStates.FINISH;
        }

        break;
    case StealStates.STEAL_CARD:
        
        let cardsToSteal = this.playerHand.howMuchCardsNeeded();

        for(let i = 0;i < cardsToSteal;i++){
            stealOneCard();
        }
        this.state = StealStates.FINISH;
        break;
    case StealStates.FINISH:
        
        break;
}
        
    }

    stealOneCard(){
    let card = this.commonDeck.deck.getRandomCard();
        this.playerHand.deck.push(card);

        const index = this.commonDeck.deck.indexOf(card);
        this.commonDeck.deck.splice(index,1);

    }
}

