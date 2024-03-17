export class Turn{
    constructor(currentTurn,phases,hands,grids){
        this.currentTurn        = currentTurn;
        this.phases             = phases;
        this.hands              = hands;
        this.grids              = grids;

    }
    static create(phases,hand,grids){
        return new Turn(0,phases,hand,grids);
    }
    nextPhase(){

    }
    updateTurn(phase){

        switch(phase){
            case Phases.MOVE:


                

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