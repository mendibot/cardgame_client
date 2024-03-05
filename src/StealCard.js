import Phase from "./Phase.js"
class StealCard extends Phase {
    constructor(name, actionsAllowed, commonDeck, playerHand) {
        super(name, actionsAllowed);
        this.commonDeck = commonDeck;
        this.playerHand = playerHand;
    }

    getCard() {
        // Implementar obtención de carta
    }
}