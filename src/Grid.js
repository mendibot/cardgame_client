import Cell from "./Cell.js";
import globals from "./globals.js";
export default class Grid{
    constructor(Grid){
        this.Grid = Grid;
    }
    getBlankCell(){

    }

    getMousePositionOnCell(){
        
        for(let i = 0;i < this.Grid.length ;i++){
            this.cells(this.Grid[i])
            
        }
    }
    cells(grid){
    for(let j = 0;j < grid.length ;j++){
        
        for(let u = 0;u < grid[0].length;u++){
             

            //console.log(grid[j][u]);
            //console.log( grid[j][u].xPos >= globals.mouse.x && (grid[j][u].xPos + grid[j][u].xSize) < globals.mouse.x && grid[j][u].yPos >= globals.mouse.y && (grid[j][u].yPos + grid[j][u].ySize) < globals.mouse.y);
            //Colision raton y celdas
           if( grid[j][u].xPos <= globals.mouse.x && grid[j][u].xPos + grid[j][u].xSize > globals.mouse.x && grid[j][u].yPos <= globals.mouse.y && grid[j][u].yPos + grid[j][u].ySize >  globals.mouse.y && grid[j][u].state != 2 ){
            console.log(grid[j][u].id);
            grid[j][u].state = 1;
            if(globals.action.mousePressed){
                grid[j][u].state = 2;
            }
           }
           else if( grid[j][u].state != 2){
            grid[j][u].state = 0;
           }

           else if(grid[j][u].state === 2 && globals.action.mousePressed){

            grid[j][u].state = 0;

           }
           
        }

    }         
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