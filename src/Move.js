class Move extends Phase {
    constructor(name, actionsAllowed, grid, minion) {
        super(name, actionsAllowed);
        this.grid = grid;
        this.minion = minion;
    }

    moveMinion() {
        // Implementar movimiento de esbirro
    }
}