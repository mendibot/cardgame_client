import { CellStates } from "./Constants.js";

export default class Cell{
    constructor(id,card,xPos,yPos,xSize,ySize,player){

        this.card   = card;
        this.id     = id;
        this.xPos   = xPos;
        this.yPos   = yPos;
        this.xSize  = xSize;
        this.ySize  = ySize;
        this.state  = 0;
        this.collisioned = false; //collision with mouse?
        this.player = player;

    }

    static create(id,card,xPos,yPos,xSize,ySize,player){
        return new Cell(id,card,xPos,yPos,xSize,ySize,player);
    }


    update()
    {
        switch(state)
        {
            case CellStates.NOT_SELECTED:  

            case CellStates.HOVER:

            case CellStates.SELECTED:

            case CellStates.OCCUPIED:
        }
    }


    anyCellSelected(grid) //si hay, me da cuantos hay
    {
        let isSelected = false;
        for(let i = 0;i < grid.length ;i++){  ///de antes hay que mirar si hay selecciondo algun otra carta de antes y si es asi, los de antes pasan a no selected
            
            for(let j = 0;j < grid[0].length;j++){

                if (grid[i][j].state === CellStates.SELECTED)
                {
                    isSelected = true; //si hay alguna carta seleccionada en el grid, el counter dara cuantas 
                }
            }
        }

        return isSelected;

    }


    giveSelectedCellPos(grid)
    {
        let xPos;
        for(let i = 0;i < grid.length ;i++){  ///de antes hay que mirar si hay selecciondo algun otra carta de antes y si es asi, los de antes pasan a no selected
            
            for(let j = 0;j < grid[0].length;j++){

                if (grid[i][j].state === CellStates.SELECTED)
                {
                    xPos = grid[i][j].xPos; //si hay alguna carta seleccionada en el grid, el counter dara cuantas 
                }
            }
        }

        return xPos;
    }

    checkIfCardInCell(grid, deck) //suponemos que el deck como arguemnto es le deck que queremos y asi nos ahorramos un monton de for
    {
        let isCellOccupied = false

        for (let i = 0; i < deck.length; i++) //take each card and check every each cell one by one if has same position of them
        {
            for (let j = 0; j < grid.lenght; i++)
            {
                for (let k = 0; k < grid[0].length; k++)

                if (deck[i].xPos === grid[j][k].xPos && deck[i].yPos === grid[j][k].yPos)
                {
                    isCellOccupied = true;
                }
            }
        }

        return isCellOccupied
    }

    updateCellState(x,y,rigthButtomPressed,leftButtomPressed){
        //console.log(x);
        if( this.xPos <= x && this.xPos + this.xSize > x && this.yPos <= y && this.yPos + this.ySize >  y ){
        
            this.state = CellStates.HOVER;
            console.log("colision");
           // console.log(leftButtomPressed);
            if(leftButtomPressed){
                this.state = CellStates.SELECTED;
                
            }
           // console.log(cell);
    }
    else{
        this.state = CellStates.NOT_SELECTED;
    }
    }
}