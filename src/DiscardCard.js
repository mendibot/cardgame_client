import Phase from "./Phase.js"
class DiscardCard extends Phase {
    constructor(name, actionsAllowed, discardDeck, playerHand) {
        super(name, actionsAllowed);
        this.discardDeck = discardDeck;
        this.playerHand = playerHand;
    }

    discardCard() {
        // Implementar descarte de carta
    }
}