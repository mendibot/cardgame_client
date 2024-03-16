import { Phases } from "./Constants.js";
import Move from "./Move.js";
class Turn{
    constructor(currentTurn,phase){
        this.currentTurn        = currentTurn;
        this.phase              = phase;
        this.hand               = hand;
        this.grids              = grids;

    }
    nextPhase(){

    }
    updateTurn(){

        switch(phase){
            case MOVE:

                
                

                break; 
        }

    }
    changeTurn(){

    }
    getTurnHand() {
        return this.hand;
    }

    getTurnMinions() {
        return this.minions;
    }

    
}