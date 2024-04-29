import Cell from "./Cell.js";
import globals from "./globals.js";
import { Grids,CardStates,Players,CellStates } from "./Constants.js";
export default class Grid{
    constructor(grid){
        this.grid   = grid;
       
    }
    getBlankCell(){

    }

      


    updatecardstate(card){
        if(card != undefined){
        //Colision raton y celdas
       if( card.xPos <= globals.mouse.x && card.xPos + card.xSize > globals.mouse.x && card.yPos <= globals.mouse.y && card.yPos + card.ySize >  globals.mouse.y && card.state != CardStates.ZOOM){
        
        card.state = CardStates.HOVER;
        
        if(globals.action.mousePressed){
            card.state = CardStates.ZOOM;
        }
       }
       else if( card.state != CardStates.ZOOM ){
        card.state = CardStates.NOT_SELECTED;
       }

       else if(card.state === CardStates.ZOOM && globals.action.mousePressed){

        card.state = CardStates.NOT_SELECTED;
            }
        }
    }

    isAnyCellSelected() 
        {
        let isCellSelected = false;

        for(let i = 0;i < this.grid.length ;i++){  
            for (let index = 0; index < this.grid[i].length; index++) {

                if (this.grid[i][index].state === CellStates.SELECTED)
                {
                    isCellSelected = true;
                    
                }
                }
                
                
            }
           
            
        

        return isCellSelected; 
    }
    isAnyCellocupated(decks) 
        {
       

        for(let i = 0;i < this.grid.length ;i++){  
            for (let index = 0; index < this.grid[i].length; index++) {

              this.grid[i][index].isOccupied(decks);
  
                }
                
                
            }
           
            
        

    
    }

    getCellSelected() ///los decks serian deckMiononFoe, deckMinionCurrent.....
    {

        let cellSelected;

        for(let i = 0;i < this.grid.length ;i++){  
            for (let index = 0; index < this.grid[i].length; index++) {
                    
                  
                if (this.grid[i][index].state === CellStates.SELECTED)
                {
                    cellSelected = this.grid[i][index];
                    
                }
                }
                
                
            }
           
            
        

        return cellSelected; 

    
    }

    getCellHover() ///los decks serian deckMiononFoe, deckMinionCurrent.....
    {

        let cell;

        for(let i = 0;i < this.grid.length ;i++){  
            for (let index = 0; index < this.grid[i].length; index++) {
                    
                  
                if (this.grid[i][index].state === CellStates.HOVER)
                {
                    cell = this.grid[i][index];
                    
                }
                }
                
                
            }

        return cell; 

    
    }

    getEmptyCell(){
        let cellSelected;

        for(let i = 0;i < this.grid.length ;i++){  
            for (let index = 0; index < this.grid[i].length; index++) {

                if (this.grid[i][index].state === CellStates.NOT_SELECTED)
                {
                    cellSelected = this.grid[i][index];
                    
                }
                }
                
                
            }
           
            
        

        return cellSelected; 
    }

    setAllCellNormal(){
        for(let i = 0;i < this.grid.length ;i++){  
            for (let index = 0; index < this.grid[i].length; index++) {

             
                    this.grid[i][index].setCellNormal();
                    
                
                }
                
                
            }
    }


    getNearbyEmptyCell(selectedMinion, selectedEvent)
    {
        let  change = -1;
        let  emptyCell;

        for (let i = 0; i < this.grid.length; ++i) 
        {
            for (let j = 0; j < this.grid[i].length; ++j)
            {
                if (this.grid[i][j].xPos === selectedMinion.xPos && this.grid[i][j].yPos === selectedMinion.yPos)
                {
                    this.grid[i][j].state = CellStates.NOT_SELECTED; ///vacialo el cell en le que estaba el minion

                    if (i != 0)
                    {
                        i = i - selectedEvent.positionModifier;
                    
                        while (this.grid[i][j].state === CellStates.OCCUPIED)
                        {
                        j = j - change

                            if (j != 0 && change === -1)
                            {
                            change = +1;
                            }

                            else if (j < foeBoardGrid[i].length && change === +1)
                            {
                            change = -1;
                            }
                        }


                    emptyCell = foeBoardGrid[i][j];

                    }
                    
                }
            }
        }

        return emptyCell;

    }



    

    static createAllGrids(){ //returns an array of object grids

        
        let arraycells= []; 
        let id = 0;
        for(let i = 0;i < 3;i++){
            arraycells[i] = []; // Initialize as empty array
            for(let j = 0; j < 7;j++){
           
                arraycells[i][j] = Cell.create(id,null,(j + 6.75)*97,(i+ 4.9)*120,63,100,Players.PLAYER1,Grids.BATTLE_GRID1);
        
                id++;
            }
        }


        let arraycells2= []; 
        for(let i = 0;i < 3;i++){
            arraycells2[i] = []; // Initialize as empty array
            for(let j = 0; j < 7;j++){
           
                arraycells2[i][j] = Cell.create(id,null,(j + 6.75)*97,(i+ 1.1)*120,63,100,Players.PLAYER2,Grids.BATTLE_GRID2);
        
                id++;
            }
        }


        let array3cells= [];
    for(let i = 0;i< 1;i++){
        array3cells[i] = []; // Initialize as empty array
        for(let j = 0; j < 3;j++){
            array3cells[i][j] = Cell.create(id,null,(j + 8.7)*97.5,960,63,100,Players.PLAYER1,Grids.BATTLE_GRID1);
            id++;
        }
    } 


    let array3cells2= [];
    for(let i = 0;i< 1;i++){
        array3cells2[i] = []; // Initialize as empty array
        for(let j = 0; j < 3;j++){
            array3cells2[i][j] = Cell.create(id,null,(j + 8.7)*97.5,5,63,100,Players.PLAYER2,Grids.BATTLE_GRID2);
            id++;
        }
    } 
     

        let eventcells= []; 
        for(let i = 0;i < 2;i++){
            eventcells[i] = []; // Initialize as empty array
            for(let j = 0; j < 2;j++){
                eventcells[i][j] = Cell.create(id,null,(i + 2.2)*105,(j + 5.30)*140,63,100,Players.PLAYER1,Grids.EVENT_GRID1);
                id++;
            }
        }


        let eventcells2= []; 
        for(let i = 0;i < 2;i++){
            eventcells2[i] = []; // Initialize as empty array
            for(let j = 0; j < 2;j++){
                eventcells2[i][j] = Cell.create(id,null,(i + 14.83)*105,(j + 5.30)*140,63,100,Players.PLAYER2,Grids.EVENT_GRID2);
                id++;
            }
        }


        let hand1= []; 
        for(let i = 0;i < 1;i++){
            hand1[i] = []; // Initialize as empty array
            for(let j = 0; j < 5;j++){
                hand1[i][j] = Cell.create(id,null,(i + 45),(j + 0.10)*169,63,100,Players.PLAYER1,Grids.PLAYER_GRID1);
                id++;
            }
        }



        let hand2= []; 
        for(let i = 0;i < 1;i++){
            hand2[i] = []; // Initialize as empty array
            for(let j = 0; j < 5;j++){
                hand2[i][j] = Cell.create(id,null,(i + 1820),(j + 0.10)*169,63,100,Players.PLAYER2,Grids.PLAYER_GRID2);
                id++;
            }
        }


        let character1 = []; 
        for(let i = 0;i < 1;i++){
            character1[i] = []; // Initialize as empty array
            for(let j = 0; j < 1;j++){
                character1[i][j] = Cell.create(id,null,(i + 35.25),(j +865.15),130,200,Players.PLAYER1,Grids.PLAYER_CHARACTER1);
                id++;
            }
        }


        let character2 = []; 
        for(let i = 0;i < 1;i++){
            character2[i] = []; // Initialize as empty array
            for(let j = 0; j < 1;j++){
                character2[i][j] = Cell.create(id,null,(i + 1755),(j + 865.15),130,200,Players.PLAYER2,Grids.PLAYER_CHARACTER2);
                id++;
            }
        }

        let joseph = []; 
        for(let i = 0;i < 1;i++){
            joseph[i] = []; // Initialize as empty array
            for(let j = 0; j < 1;j++){
                joseph[i][j] = Cell.create(id,null, 430, 430,130,200,null,Grids.JOSEPH);
                id++;
            }
        }

        



    //     let josephGrid = Cell.create(id,false,20,20,30,30);
        
        const allGrids = [arraycells,arraycells2,eventcells,eventcells2,array3cells,array3cells2,hand1,hand2,character1,character2, joseph];

        return allGrids;
        
        //return new Grid([arraycells,array3cells,eventcells,eventcells2,arraycells2,array3cells2,hand1,hand2,character1,character2]);
    }

    


}