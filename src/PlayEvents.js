import Phase from "./Phase.js"
class PlayEvent extends Phase {
    constructor(name, actionsAllowed, grid, eventGrid, minions, playerHand, event) {
        super(name, actionsAllowed);
        this.grid = grid;
        this.eventGrid = eventGrid;
        this.minions = minions;
        this.playerHand = playerHand;
        this.event = event;
    }

    execute() {
        // Implementar ejecución del evento de juego
    }
}