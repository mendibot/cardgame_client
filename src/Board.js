import Grid from "./Grid.js";
export default class Board{
    constructor(grids,dynamicCombatText,currentPlayer,turns,img){
        this.grids                  = grids;
        this.dynamicCombatText      = dynamicCombatText;
        this.currentPlayer          = currentPlayer;
        this.turns                  = turns;
        this.img                    = img;

    }

    updateDynamicCombatText(){
        
    }
    static create(){ ////crear objeto board 
        const allGrids = Grid.createAllGrids();
        

        const tableMinion1 =  new Grid (allGrids[0]); ////Objeto Grid creara ////////////////////////////////
        const tableMinion2 =  new Grid (allGrids[1]);
        const tableMinions = [tableMinion1, tableMinion2];

        const startMinions1 = new Grid (allGrids[4]);
        const startMinions2 = new Grid (allGrids[5]);
        const startMinions = [startMinions1, startMinions2];

        const eventCells1 =    new Grid (allGrids[2]);
        const eventCells2 =   new Grid (allGrids[3]);
        const eventCells = [eventCells1, eventCells2];

        const handPlayer1 =   new Grid (allGrids[6]);
        const handPlayer2 =   new Grid (allGrids[7]);
        const handPlayers = [handPlayer1, handPlayer2];

        const characterOne =  new Grid (allGrids[8]);
        const characterTwo =  new Grid (allGrids[9]);
        const characters = [characterOne, characterTwo];

        const joseph1 = new Grid (allGrids[10]);
        const joseph2 = new Grid (allGrids[10]); ///es lo mismo, porque es una referencia
        const joseph = [joseph1, joseph2];



        const arrayObjetGrids = [tableMinions, startMinions, eventCells, handPlayers, characters, joseph];
        console.log(arrayObjetGrids);


        const grids = arrayObjetGrids;//this.getAllGrids; //array de objetos grids ///CUIDADO !!!! Ahora seria grids[0].grid ????no funciona
        const dynamicCombatText = "aaa";
        const currentPlayer = 0;
        const turns = 4;

        return new Board(grids,dynamicCombatText,currentPlayer,turns);
    }


    /////////////7NO ME VA ESTA FUNNCION //////////////////////////////////////////////////////7

    // getAllGridss() /////////COMO UTILIZAR ESTA FUNCION?????????

    // {
    //     const allGrids = Grid.createAllGrids();
        

    //     const tableMinion1 =  new Grid (allGrids[0]); ////Objeto Grid creara ////////////////////////////////
    //     const tableMinion2 =  new Grid (allGrids[1]);
    //     const startMinions1 = new Grid (allGrids[2]);
    //     const startMinions2 = new Grid (allGrids[3]);
    //     const eventCells =    new Grid (allGrids[4]);
    //     const eventCells2 =   new Grid (allGrids[5]);
    //     const handPlayer1 =   new Grid (allGrids[6]);
    //     const handPlayer2 =   new Grid (allGrids[7]);
    //     const characterOne =  new Grid (allGrids[8]);
    //     const characterTwo =  new Grid (allGrids[9 ]);



    //     const arrayObjetGrids = [tableMinion1, tableMinion2, startMinions1, startMinions2, eventCells, eventCells2, handPlayer1, handPlayer2, characterOne, characterTwo];

    //     return arrayObjetGrids;
    // }

    isAnyCellOcupated(decks){
        for (let index = 0; index < this.grids.length; index++) {
           for (let i = 0; i < this.grids[index].length; i++) {
           
            this.grids[index][i].isAnyCellocupated(decks);
           } 
            
            
        }
    }


}