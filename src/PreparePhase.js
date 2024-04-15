import Phase from "./Phase.js";
import MessagePhases from "./MessagePhases.js";
import { CardStates, CellStates } from "./Constants.js";

export default class PreparePhase extends Phase {
    constructor(name, /*actionsAllowed,*/ deckHands, preparationDeck, gridEvent, messages){//, gridPrepareEvent) {
        super(name, /*actionsAllowed*/);
        this.deckHands = deckHands; //hazlo como dijo oskar saber que player es desde turno ya.
        this.preparationDeck = preparationDeck;
        this.gridEvent = gridEvent;
        //this.gridHand = gridHand;
        //this.gridPrepareEvent = gridPrepareEvent;
        //this.minions = minions;
        this.deckPrepareEvent = [];
        this.timeForUse_modifies = false;
        this.messages = messages;
        this.countdownTexts = -1;
        
        ///calculate collsiion mouse
        ///
    }

    //collsionmouse 

    execute() {

        console.log(this.countdownTexts);

        if (this.countdownTexts === -1) ///primero elimina todos los textos anteriores
        {
            this.messages.splice(0);
            this.countdownTexts ++;
        }

        console.log(this.countdownTexts);

        if (this.countdownTexts === 0) ///creamos los mensajes y cada mensaje tendra en orden numero ascendente
        {
            console.log("ejecutado");
            let texto = MessagePhases.create("Select a card from your hand and place it in preparation spot"); ////hay que hacer un split en x word

            texto.cutInHalf(35); ///si el texto es muy largo corta por la mitad

            this.messages.push(texto);

            console.log(this.messages);

            this.countdownTexts ++; 
     
        }
       
        let selectedCard;
        let cell;
        

        console.log("prepare");

        if (this.deckHands.isAnyCardSelected())
        {
            selectedCard = this.deckHands.getCardSelected();

        if (this.gridEvent.isAnyCellSelected())
        {
            cell = this.gridEvent.getCellSelected();
            //if (cell.id >= 48 && cell.id <=51)

            console.log(selectedCard);
            

                    selectedCard.xPos = cell.xPos;
                    selectedCard.yPos = cell.yPos;
                    selectedCard.xSize = cell.xSize;
                    selectedCard.ySize = cell.ySize;
                    console.log("no hay nada");
                    //this.deckPrepareEvent.push(selectedCard);
                    //this..setDeck(card,this.deckPrepareEvent); //pasa la carta a la nueva deck de raiz
                    //parentDeck de la carta original para hacer splice y luego la nueva baraja actual para hacerle el push
                   
                        //selectedCard.setParentDeck(this.preparationDeck);
                        this.setParentDeck(selectedCard, this.preparationDeck);
                        //console.log(selectedCard.parentDeck);
                        
                    
                        this.preparationDeck.deck.push(selectedCard);
                        
                        let index = this.deckHands.deck.indexOf(selectedCard);
                        this.deckHands.deck.splice(index,1);
                       
                        // index = this.preparationDeck[0].deck.indexOf(selectedCard)

                        console.log(selectedCard.state);

                        //selectedCard.state = CardStates.PREPARING;

                        console.log(selectedCard.state);
                        
                        // this.preparationDeck[1].deck.splice(index,1);

                        //splice(0,countdown) (cada vez que creas añades el countdown a más)
                        console.log(this.preparationDeck);
                        console.log(this.deckHands.deck)

                        console.log(this.countdownTexts);

                        //this.messages.mode = "OFF";

                        //this.messages.splice(0,this.countdownTexts);
                        console.log(this.messages);

                       // this.messagesCreated = true;
                       this.countdownTexts = -1; ///al terminar fase , reinicia el countDown de textos
  

                    return true;
            }
 

        }

    //     this.messages.splice(0,this.countdownTexts);
    //     console.log(this.messages);

    //    // this.messagesCreated = true;
    //    this.countdownTexts = 0; ///al terminar fase , reinicia el countDown de textos

        //console.log(this.deckHands);
        this.countdownTexts = -1; ///////MUY IMPORTANTE PONER EL -1 AQUI

        return false;

    }


}





        //if (deckHands.isAnyCardSelected())

        /*
        // Implementar ejecución de eventos

        this.takeOutTurnForUse() // quita turn for use lo primero de todo al
        
        this.isCollisionBetweenGridAndMouse() //no argumento, utiliza this.gridHand // primero calcula si hay collision que llamara desde clase mouse

        this.gridStatesIfCollision() // cambia el grid a selected si se cumple condicion

        this.passToPrepareEvents() //una vez seleccionado, haz click en el grid de prepared events y pasalo a ese grid en el hueco que haya libre automaticamente

        let cardModified = this.giveSelectedCard();

        this.setDecks(this.deckHand, this.deckPreparedEvents, cardModified);

        this.setGrids(this.gridHand, gridPreparedEvents, cardModified)
        
        
        ////accede a weapon ??? como update??????

        

        this.timeForUse_modifies = false; //al terminar la fase pasa a false para que la siguiente ronda al princiopio de fase quita turn of use al weapon

        

        //una vez que el weapon este dentro del grid de prepared events, este se modifica weapon: update() tipo weapon.isPreparing = true y se empieza a bajar turno de uso para al final poder equiparlo

        //Despues de todo esto, se actualiza grid de preapred and hand y lo mismo con deck

    }

    healMinions() { //si no matas en el anterior turno, al empezar next turno y phase 1, se cura antes que nada????
        
        // Implementar curación de esbirros
    }

    setDecks(deckHand, deckPreparedEvents, cardModified) { ///modifica el this.decks cada vez que se mueva carta //se llama

        const index = deckHand.indexOf(cardModified);

        deckHand.splice(index, 1); //se saca del deckHand

        deckPreparedEvents.push(cardModified); //se mete en el deckPreparedEvents
    }

    setGrids(gridHand, gridPreparedEvents, cardModified) { //modifica el grid cada vez que mueva carta

        ///cardModified sacas de la funcion giveSelectedCard()

        const index = gridHand.indexOf(cardModified);

        gridHand.splice(index, 1); //se saca del deckHand

        gridPreparedEvents.push(cardModified); //se mete en el deckPreparedEvents

    }

    isCollisionBetweenGridAndMouse() //// grid = gridHands[currentplayer] y el gridhands = this.board.grids.Grid[2] y ..... [3]
    {

        for(let i = 0;i < this.gridHand.length ;i++){ //length del gridHand en total (tiene sus arrays dentro)
            
            for(let j = 0;j < this.gridHand[0].length;j++){ //todos los grids tienen mismo length, asi que se coje el 0 por ejemplo

                    

                //state 0 es sin pasar el raton ni si quiera
                //state 1 es pasado el raton (hover)
                //state 2 es haciendo click (seleccionado)

                //console.log(grid[j][u]);
                //console.log( grid[j][u].xPos >= globals.mouse.x && (grid[j][u].xPos + grid[j][u].xSize) < globals.mouse.x && grid[j][u].yPos >= globals.mouse.y && (grid[j][u].yPos + grid[j][u].ySize) < globals.mouse.y);
                //Colision raton y celdas
                if( grid[i][j].xPos <= globals.mouse.x && this.gridHand[i][j].xPos + grid[i][j].xSize > globals.mouse.x && grid[i][j].yPos <= globals.mouse.y && grid[i][j].yPos + grid[i][j].ySize >  globals.mouse.y /*&& grid[i][j].state != 2 ){*/

                    //grid[i][j].collisioned = true; //esto descomenta

            
           /*         
                    //console.log(grid[j][u].id);
                    grid[i][j].state = 1;
                    console.log("position mouse: " + globals.mouse.x);
                if(globals.action.mousePressed){
                    grid[j][u].state = 2;
                }
                }
                else if( grid[j][u].state != 2){
                grid[j][u].state = 0;
                }

                else if(grid[j][u].state === 2 && globals.action.mousePressed){

                grid[j][u].state = 0;

                } */

                /*
                
                 }

                 else {

                    grid[i][j].collisioned=false;

                 }

            }         
        }

    }



    gridStatesIfCollision(grid)
    {
        let counter = anyCellSelected(grid);

        for(let i = 0;i < grid.length ;i++){  ///de antes hay que mirar si hay selecciondo algun otra carta de antes y si es asi, los de antes pasan a no selected
            
            for(let j = 0;j < grid[0].length;j++){

              
                if (grid[i][j].collisioned === true && grid[i][j].state != 2)
                    
                    grid[i][j].state = 1; //HOVER 

                    if (globals.action.mousePressed)
                    {
                        if (counter === 0)
                        {
                            grid[i][j].state = 2;
                        }

                        if (counter != 0) //si hay alguna carta seleccionada de antes,
                        {
                            takeOutSelectedCells(grid);

                            grid[i][j].state = 2;
                        } 
                    }
                    

                    

               


            }
        }
    }

    //// is there any cell selected before , I mean, count = 0 porque condicion de grid[i][j].selectd NO se da

    anyCellSelected(grid) //si hay, me da cuantos hay
    {
        let counter = 0;
        for(let i = 0;i < grid.length ;i++){  ///de antes hay que mirar si hay selecciondo algun otra carta de antes y si es asi, los de antes pasan a no selected
            
            for(let j = 0;j < grid[0].length;j++){

                if (grid[i][j].state === 2)
                {
                    counter ++; //si hay alguna carta seleccionada en el grid, el counter dara cuantas 
                }
            }
        }

        return counter;

    }

    takeOutSelectedCells(grid)
    {
        for(let i = 0;i < grid.length ;i++){  
            
            for(let j = 0;j < grid[0].length;j++){

                if (grid[i][j].state === 2)
                {
                    grid[i][j].state = 0; //si hay alguna carta seleccionada en el grid, lo pasaremos a no seleccionado
                }
            }
        }

    }










        /*if (gridHand[currentTurn]) ///hay colision (gridHand[0]= this.board.grids.Grid[2] seria del player 1)
        {
            grindHand[currentTurn][i][j].id //este el id que demuestra en ese momento
        }

    }*/


/*

    giveSelectedCard()
    {
        let cardSelected;

        for(let i = 0;i < grid.length ;i++){  
            
            for(let j = 0;j < grid[0].length;j++){

                if (grid[i][j].state === 2)
                {
                    cardSelected = grid[i][j].card;
                }
            }
        }

        return cardSelected;




    }

    passToPrepareEvents()
    {
        let cardSelected = this.giveSelectedCard(); //del deckHand
        let emptyCell = this.giveEmptyPreparedEventsCell(); //decEvents

        if (this.isCollisionBetweenGridAndMouse(this.gridPrepareEvent) && globals.action.mousePressed)
            {
               
                    cardSelected.card.xPos = emptyCell.xPos; //a cualquier cell del grid prepared xPos; //para eso accede al weapon y mira si hay alguno con mismo xPos de alguno de estos grid
                    cardSelected.card.yPos = emptyCell.yPos; //a cualquier cell del grid prepared yPos;
                    
            }

        cardSelected.preparing = true; ///aqui alguna funcion para que baje de turn of use por cada ronda
        
        //cardSelected.update();

    }

    giveEmptyPreparedEventsCell()
    {
        let emptyCell;

        for (let i = 0; i < deckPreparedEvents.length; ++i)

        {
            for(let j = 0;j < grid.length ;j++){
            
                for(let k = 0;k < grid[0].length;k++){


                    if (deckPreparedEvents[i].xPos != grid[j][k].x)
                    {
                        emptyCell = grid[j][k];
                    }

                }

            }

            //else No hay empty cells
        }

        return emptyCell;
    }

*/
