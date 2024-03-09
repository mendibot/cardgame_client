import Grid from "./Grid.js";
export default class Board{
    constructor(grids,dynamicCombatText,currentPlayer,turns,img){
        this.grids                  = grids;
        this.dynamicCombatText      = dynamicCombatText;
        this.currentPlayer          = currentPlayer;
        this.turns                  = turns;
        // this.img                    = img;

    }

    updateDynamicCombatText(){
        
    }
    static create(){
        const grids = Grid.create();
        const dynamicCombatText = "aaa";
        const currentPlayer = 0;
        const turns = 4;

        return new Board(grids,dynamicCombatText,currentPlayer,turns);
    }
}