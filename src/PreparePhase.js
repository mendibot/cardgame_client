import Phase from "./Phase.js"
class PreparePhase extends Phase {
    constructor(name, actionsAllowed, events, minions) {
        super(name, actionsAllowed);
        this.events = events;
        this.minions = minions;
    }

    executeEvents() {
        // Implementar ejecución de eventos
    }

    healMinions() {
        // Implementar curación de esbirros
    }
}