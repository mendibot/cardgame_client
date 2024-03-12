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
           
                arraycells[i][j] = Cell.create(id,null,(j + 6.85)*400,(i+ 4.8)*515,280,390);
        
                id++;
            }
        }

        let arraycells2= []; 
        for(let i = 0;i < 3;i++){
            arraycells2[i] = []; // Initialize as empty array
            for(let j = 0; j < 7;j++){
           
                arraycells2[i][j] = Cell.create(id,null,(j + 6.85)*400,(i+ 1.1)*515,280,390);
        
                id++;
            }
        }

        let array3cells= [];
    for(let i = 0;i< 1;i++){
        array3cells[i] = []; // Initialize as empty array
        for(let j = 0; j < 3;j++){
            array3cells[i][j] = Cell.create(id,null,(j + 8.85)*400,4050,280,390);
            id++;
        }
    } 

    let array3cells2= [];
    for(let i = 0;i< 1;i++){
        array3cells2[i] = []; // Initialize as empty array
        for(let j = 0; j < 3;j++){
            array3cells2[i][j] = Cell.create(id,null,(j + 8.85)*400,50,280,390);
            id++;
        }
    } 


        
      

        let eventcells= []; 
        for(let i = 0;i < 2;i++){
            eventcells[i] = []; // Initialize as empty array
            for(let j = 0; j < 2;j++){
                eventcells[i][j] = Cell.create(id,null,(i + 2)*480,(j + 5.2)*580,380,510);
                id++;
            }
        }

        let eventcells2= []; 
        for(let i = 0;i < 2;i++){
            eventcells2[i] = []; // Initialize as empty array
            for(let j = 0; j < 2;j++){
                eventcells2[i][j] = Cell.create(id,null,(i + 13.2)*480,(j + 5.2)*580,380,510);
                id++;
            }
        }

        let hand1= []; 
        for(let i = 0;i < 1;i++){
            hand1[i] = []; // Initialize as empty array
            for(let j = 0; j < 5;j++){
                hand1[i][j] = Cell.create(id,null,(i + 0.3)*650,(j +0.05)* 720,420,700);
                id++;
            }
        }


        let hand2= []; 
        for(let i = 0;i < 1;i++){
            hand2[i] = []; // Initialize as empty array
            for(let j = 0; j < 5;j++){
                hand2[i][j] = Cell.create(id,null,(i + 11.4)*650,(j +0.05)* 720,420,700);
                id++;
            }
        }

        let character1 = []; 
        for(let i = 0;i < 1;i++){
            character1[i] = []; // Initialize as empty array
            for(let j = 0; j < 1;j++){
                character1[i][j] = Cell.create(id,null,(i + 0.25)*650,(j +5.15)* 720,450,750);
                id++;
            }
        }

        let character2 = []; 
        for(let i = 0;i < 1;i++){
            character2[i] = []; // Initialize as empty array
            for(let j = 0; j < 1;j++){
                character2[i][j] = Cell.create(id,null,(i + 11.38)*650,(j +5.15)* 720,450,750);
                id++;
            }
        }


    //     let josephGrid = Cell.create(id,false,20,20,30,30);
        
        return new Grid([arraycells,array3cells,eventcells,eventcells2,arraycells2,array3cells2,hand1,hand2,character1,character2]);
    }


}