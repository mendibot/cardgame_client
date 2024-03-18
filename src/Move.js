import Phase from "./Phase.js";
export default class Move extends Phase {
    constructor(name, grid, minion) {
        super(name);
        this.grid = grid;
        this.minion = minion;
    }


    static create(grid,minion){
        return new Move(grid,minion);
    }
    moveMinion() {
       
    }
}