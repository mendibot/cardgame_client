import Phase from "./Phase.js"
class PreparePhase extends Phase {
    constructor(name, actionsAllowed, events, minions) {
        super(name, actionsAllowed);
        this.events = events;
        this.minions = minions;
        this.deckPrepareEvent;
        this.deckHand;
        this.gridPrepareEvents;
        this.gridHand;
    }

    executeEvents() {
        // Implementar ejecución de eventos
    }

    healMinions() { //si no matas en el anterior turno, al empezar next turno y phase 1, se cura antes que nada????
        // Implementar curación de esbirros
    }

    setDecks(Deck[]) {

    }

    setGrids(Grid[]) {

    }
}