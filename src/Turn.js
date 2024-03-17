export class Turn{
    constructor(currentTurn,phases,hands,grids,player){
        this.currentTurn        = currentTurn;
        this.phases             = phases;
        this.hands              = hands;
        this.grids              = grids;
        this.player             = player;

    }
    static create(phases,hand,grids,player){
        return new Turn(0,phases,hand,grids,player);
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