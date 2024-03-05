import Phase from "./Phase.js"
class SelectionPhase extends Phase {
    constructor(name, actionsAllowed, phases) {
        super(name, actionsAllowed);
        this.phases = phases;
    }

    selectPhase() {
        // Implementar selección de fase
    }
}