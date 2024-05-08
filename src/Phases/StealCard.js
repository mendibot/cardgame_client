import Phase from "./Phase.js"
import { CellStates, StealStates } from "../Constants.js";
export default class StealCard extends Phase {
    constructor(name, commonDeck, playerHand,gridHand) {
        super(name);
        this.commonDeck = commonDeck;
        this.playerHand = playerHand;
        this.gridHand   = gridHand;
        this.state      = -1;
    }
    execute() {
        switch (this.state) {
            case StealStates.COMPROBATION:
                let needToSteal = this.playerHand.isNecesariToSteal();
                if (needToSteal) {
                    this.state = StealStates.STEAL_CARD;
                } else {
                    return true;
                }
                break;
            case StealStates.STEAL_CARD:
                let cardsToSteal = this.playerHand.howMuchCardsNeeded();
                for (let i = 0; i < cardsToSteal; i++) {
                    this.stealOneCard();
                }
                if (this.playerHand.length >= 5) {
                    this.state = StealStates.FINISH;
                } else {
                    this.state = StealStates.COMPROBATION;
                }
                break;
            case StealStates.FINISH:
                this.state = StealStates.COMPROBATION;
                return true;
        }
    }
    

    stealOneCard() {
      
        let card = this.commonDeck[0].getRandomCard();
         // Llamando al método getRandomCard() de commonDeck directamente
        this.playerHand.deck.push(card);
    
        const index = this.commonDeck[0].deck.indexOf(card);
        this.commonDeck[0].deck.splice(index, 1);
        
        let cell = this.gridHand.getEmptyCell();

        card.xPos = cell.xPos;
        card.yPos = cell.yPos;
        card.xSize = cell.xSize;
        card.ySize = cell.ySize;

        cell.state = CellStates.OCCUPIED;
    }
}

