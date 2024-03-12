import Phase from "./Phase.js"
class SelectionPhase extends Phase {
    constructor(name, actionsAllowed, selectedGrid) {
        super(name, actionsAllowed);
        
        this.selectedGrid = selectedGrid;
    }

    zoomCard() {
        
        
    }
}