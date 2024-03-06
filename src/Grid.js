import Cell from "./Cell";
export default class Grid{
    constructor(Grid){
        this.Grid = Grid;
    }
    getBlankCell(){

    }

    updateCardPosition(){
        
    }
    create(){
        let arraycells= [[]]; 
        let id = 0;
        for(let i = 0;i < 3;i++){
            for(let j = 0; j < 7;j++){
                arraycells[i][j] = Cell.create(id,false,i*10,j*10,30,30);
                id++;
            }
        }

        let eventcells= [[]]; 
        for(let i = 0;i < 2;i++){
            for(let j = 0; j < 2;j++){
                eventcells[i][j] = Cell.create(id,false,(i + 60)*10,j*10,30,30);
                id++;
            }
        }

        let array3cells= []; 
       for(let j = 0; j < 3;j++){
                array3cells[i] = Cell.create(id,false,(i + 60)*10,j*10,30,30);
                id++;
            }

        let josephGrid = Cell.create(id,false,20,20,30,30);
        
        return new Grid([arraycells,eventcells,array3cells,josephGrid]);
    }
}