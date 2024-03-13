import Cell from "./Cell.js";
export default class Grid{
    constructor(Grid){
        this.Grid = Grid;
    }
    getBlankCell(){

    }

    updateCardPosition(){
        
    }
    static create(){
        
        let arraycells= []; 
        let id = 0;
        for(let i = 0;i < 3;i++){
            arraycells[i] = []; // Initialize as empty array
            for(let j = 0; j < 7;j++){
           
                arraycells[i][j] = Cell.create(id,null,(j + 6.75)*97,(i+ 4.9)*120,70,100);
        
                id++;
            }
        }

        let arraycells2= []; 
        for(let i = 0;i < 3;i++){
            arraycells2[i] = []; // Initialize as empty array
            for(let j = 0; j < 7;j++){
           
                arraycells2[i][j] = Cell.create(id,null,(j + 6.75)*97,(i+ 1.1)*120,70,100);
        
                id++;
            }
        }

        let array3cells= [];
    for(let i = 0;i< 1;i++){
        array3cells[i] = []; // Initialize as empty array
        for(let j = 0; j < 3;j++){
            array3cells[i][j] = Cell.create(id,null,(j + 8.7)*97,960,70,100);
            id++;
        }
    } 

    let array3cells2= [];
    for(let i = 0;i< 1;i++){
        array3cells2[i] = []; // Initialize as empty array
        for(let j = 0; j < 3;j++){
            array3cells2[i][j] = Cell.create(id,null,(j + 8.7)*97,5,70,100);
            id++;
        }
    } 


        
      

        let eventcells= []; 
        for(let i = 0;i < 2;i++){
            eventcells[i] = []; // Initialize as empty array
            for(let j = 0; j < 2;j++){
                eventcells[i][j] = Cell.create(id,null,(i + 2.2)*105,(j + 4.35)*160,100,150);
                id++;
            }
        }

        let eventcells2= []; 
        for(let i = 0;i < 2;i++){
            eventcells2[i] = []; // Initialize as empty array
            for(let j = 0; j < 2;j++){
                eventcells2[i][j] = Cell.create(id,null,(i + 14.5)*105,(j + 4.35)*160,100,150);
                id++;
            }
        }

        let hand1= []; 
        for(let i = 0;i < 1;i++){
            hand1[i] = []; // Initialize as empty array
            for(let j = 0; j < 5;j++){
                hand1[i][j] = Cell.create(id,null,(i + 45),(j + 0.1)*170,100,165);
                id++;
            }
        }


        let hand2= []; 
        for(let i = 0;i < 1;i++){
            hand2[i] = []; // Initialize as empty array
            for(let j = 0; j < 5;j++){
                hand2[i][j] = Cell.create(id,null,(i + 1780),(j + 0.1)*170,100,165);
                id++;
            }
        }

        let character1 = []; 
        for(let i = 0;i < 1;i++){
            character1[i] = []; // Initialize as empty array
            for(let j = 0; j < 1;j++){
                character1[i][j] = Cell.create(id,null,(i + 35.25),(j +865.15),130,200);
                id++;
            }
        }

        let character2 = []; 
        for(let i = 0;i < 1;i++){
            character2[i] = []; // Initialize as empty array
            for(let j = 0; j < 1;j++){
                character2[i][j] = Cell.create(id,null,(i + 1755),(j + 865.15),130,200);
                id++;
            }
        }


    //     let josephGrid = Cell.create(id,false,20,20,30,30);
        
        return new Grid([arraycells,array3cells,eventcells,eventcells2,arraycells2,array3cells2,hand1,hand2,character1,character2]);
    }


}