import Grid from "./Grid";
export default class Board{
    constructor(grids,dynamicCombatText,currentPlayer,turns,img){
        this.grids                   = grids;
        this.dynamicCombatText      = dynamicCombatText;
        this.currentPlayer          = currentPlayer;
        this.turns                  = turns;
        this.img                    = img;

    }

    updateDynamicCombatText(){
        
    }
    static create(grids,dynamicCombatText,eventsPreparationGrid,currentPlayer,turns,img){
        const grids = Grid.create();
        return new Board(grids,dynamicCombatText,eventsPreparationGrid,currentPlayer,turns,img);
    }
}