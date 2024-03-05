class Player {
    constructor(name, hand, minions, score) {
        this.name = name;
        this.hand = hand;
        this.minions = minions;
        this.score = score;
    }

    getPlayerName() {
        return this.name;
    }

    getPlayerHand() {
        return this.hand;
    }

    getPlayerMinions() {
        return this.minions;
    }
}