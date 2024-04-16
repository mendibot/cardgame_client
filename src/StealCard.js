import Phase from "./Phase.js"
import { CellStates, StealStates } from "./Constants.js";
export default class StealCard extends Phase {
    constructor(name, commonDeck, playerHand,gridHand) {
        super(name);
        this.commonDeck = commonDeck;
        this.playerHand = playerHand;
        this.gridHand   = gridHand;
        this.state      = -1;
    }

    execute() {
//console.log("state al entrar: " + this.state);

switch (this.state) {
    case StealStates.COMPROBATION:
        //console.log("comprobando");
        let needToSteal = this.playerHand.isNecesariToSteal();
        //console.log(this.playerHand);
        if(needToSteal){
            this.state = StealStates.STEAL_CARD;
            //console.log("need");
        }
        else{
            //console.log("no need");
           return true;
        }

        break;
    case StealStates.STEAL_CARD:
        //console.log("robando");
        let cardsToSteal = this.playerHand.howMuchCardsNeeded();

        for(let i = 0;i < cardsToSteal;i++){
            this.stealOneCard();
            //console.log("robada 1");
        }
        if(this.playerHand.length >= 5){
            this.state = StealStates.FINISH;
        }
        else{
            this.state = StealStates.COMPROBATION;
        }
        
        break;
    case StealStates.FINISH:
        //console.log("terminado");
        //console.log(this.playerHand);
        this.state = StealStates.COMPROBATION;
        return true;
        
}
        
    }

    stealOneCard() {
        //console.log(this.commonDeck[0].deck);
        let card = this.commonDeck[0].getRandomCard();
         // Llamando al método getRandomCard() de commonDeck directamente
        this.playerHand.deck.push(card);
    
        const index = this.commonDeck[0].deck.indexOf(card);
        this.commonDeck[0].deck.splice(index, 1);
        //console.log("common", this.commonDeck); // Imprimiendo el objeto commonDeck separadamente
        //console.log("playerhand", this.playerHand); // Imprimiendo el objeto playerHand separadamente

        let cell = this.gridHand.getEmptyCell();

        card.xPos = cell.xPos;
        card.yPos = cell.yPos;
        card.xSize = cell.xSize;
        card.ySize = cell.ySize;

        cell.state = CellStates.OCCUPIED;
    }
}

