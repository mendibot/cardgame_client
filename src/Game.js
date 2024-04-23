import { ButtonStates, CellStates, State } from "./Constants.js";
import globals from "./globals.js";
import Board from "./Board.js";
//import { cardData1 } from "../fakeDataBase/cardData.js";
//import { cardData } from "./client.js";
import DeckContainer from "./DeckContainer.js";
import Assets from "./Assets.js";
import { CardStates } from "./Constants.js";
import Turn  from "./Turn.js";
import { Players } from "./Constants.js";
import ImputMouse from "./ImputMouse.js";
import TimerContainer from "./TimerContainer.js";
import ButtonContainer from "./ButtonContainer.js";
import MessageContainer from "./MessageContainer.js";



export default class Game {
    constructor(canvas,context, cardData,contrincant,playername){ //data
        this.turns       = [];
        this.currentTurn = {};
        this.canvas      = canvas;
        this.context     = context;
        this.board       = {};
        this.decksArray  = [];
        this.assets      = {};
        this.mouse       = {};
        this.cardData    = cardData; //data
        this.turnCounter = 0;
        this.messages    = []; 
        this.temporalMessages = []; // temporal messages like attack damage
        this.timers      = [];
        this.buttons     = [];
        this.contrincant = contrincant;
        this.playername  = playername;    
    }

    static create(canvas, context, cardData,contrincant,playername){ //data
       
        
        return new Game(canvas,context, cardData,contrincant,playername); //data
    }

    initGame(){ ////static que lo coge en game.js
        //console.log(cardData);
        
        this.assets = new Assets(this.cardData);  ////dataa
        //console.log(this.assets);

        this.assets.loadassets();

        this.mouse = new ImputMouse(this.canvas);
        
        this.mouse.attachListeners();
        

        
        this.board = Board.create();
        //console.log(this.board.grids[4][0]);  
        //console.log(this.board.grids.Grid[9]);
        this.decksArray = DeckContainer.createDecks(this.cardData); ///create an array of objects deck

        this.timers = TimerContainer.createTimers();
        this.buttons = ButtonContainer.createButtons();

        this.messages = MessageContainer.createTextPhases(); ////es un objeto MessageContainer. Para acceder al array de textos --->  this.messages.textos 
        console.log(this.messages);
        // console.log(this.timers);

        // console.log(this.decksArray[0][0].deck[0]);

       // console.log(this.decksArray[1].getCardSelected());

        // console.log(this.decksArray);
        

        //let hands = [this.decksArray[3][0],this.decksArray[3][1]]
        //console.log(hands[0]);

        let currentTurnPlayer1 = 0;
        let currentTurnPlayer2 = 1;

        //console.log(this.messages);

        let jugadores = [this.playername, this.contrincant];
    

        this.turns[0] = Turn.create(currentTurnPlayer1, this.decksArray, this.board.grids, Players.PLAYER1, this.messages, this.temporalMessages, this.timers, this.buttons.arrayButtons, jugadores);
        this.turns[1] = Turn.create(currentTurnPlayer2, this.decksArray ,this.board.grids,Players.PLAYER2, this.messages, this.temporalMessages, this.timers, this.buttons.arrayButtons, jugadores);
        this.currentTurn = this.turns[0];
        

        
        //console.log("deck:" + this.decksArray[0][0].nameEu);
        this.asingCards();
        // console.log(this.currentTurn);
        // console.log(this.currentTurn.player);
       
    }
    updateGame(){
        switch(globals.gameState){

            case State.LOADING:
                loading();
                break;
    
            case State.PLAYING:

                this.currentTurn.updateTurn(); ///para ejecutar las fases de cada turno

                
                

                this.mouse.getMousePositionOnCell(this.currentTurn,this.board.grids);
                this.mouse.getMousePositionOnCard(this.decksArray);
                
                for (let index = 0; index < this.buttons.arrayButtons.length; index++) {
                    for (let index2 = 0; index2 < this.buttons.arrayButtons[index].length; index2++) {
                        this.buttons.arrayButtons[index][index2].update();
                        this.buttons.arrayButtons[index][index2].setButtonContainer(this.buttons);
                        this.mouse.collisionButton(this.buttons.arrayButtons[index][index2]);
                    }
                    
                }                
                
                //this.currentTurn.deleteTextInStandBy(); ///elimina textos en off 
               
                this.updateCards();
                this.updateCells();
                this.mouse.update();
                this.board.isAnyCellOcupated(this.decksArray);
                
                this.updateTurn();
                this.updateTimers();

                this.messages.offRestIds(this.currentTurn.phase);
                this.updateTemporalTexts();

                //this.deleteTexts(); //elimina textos acorde a la fase

                //console.log(this.decksArray);
                //console.log(this.decksArray[2][0].deck[0].isCollidingWithMouse);
                break;
            case State.LOADING_MENU:
                loadingmenu();
                    break;
            case State.LOADING_PLAY:
                    loadPlaying();
                    break;
            case State.LOADING_HIGHSCORE:
                loadhighscore();     
                    break; 
    
            case State.NEWGAME:
                    newgame();
              
                    break;
            case State.HISTORIA:
                 playhistori();
                 
                  break;
            case State.HIGHSCORE:
                     highScore();
                   
                     break; 
            case State.CONTROLS:
                    controls();
                break;

            case State.LOADING_GAMEOVER:
                loadingGameOver();
                break;

            case State.GAMEOVER:
                this.TGame();
                break;
        
    
            default:
                console.error("Error: Game State invalid");
        }
       

    }
    renderGame(){

        switch(globals.gameState){

            case State.LOADING:
                
                break;
    
            case State.PLAYING:
                this.context.drawImage(this.assets.boardimg, 0, 0, this.canvas.width, this.canvas.height);

                this.drawgrids()
               
                
                this.renderDamageNumber();
                this.rendernames();
                this.RenderCardsGrid();
                this.renderTextos();
                this.renderTemporalTextos();
                this.renderPhaseCounter();
                this.renderSkipButton();
                this.RenderCardsZoomedGrid();
               // console.log(this.decksArray[1][0]);
                break;

            case State.GAMEOVER:

                this.context.drawImage(this.assets.boardimg, 0, 0, this.canvas.width, this.canvas.height);
                this.context.font = '60 Enchanted_Lands';
                this.context.fillStyle = 'white';
                this.context.fillText("GAME OVER ", 800, 500);  
                this.context.fillText(this.decksArray[1][this.currentTurn.currentTurn].deck[0].nameEn + " WINS", 760, 550);
                
                break;

            default:
                console.error("Error: Game State invalid");

        }


    }
    rendernames(){
        this.context.save();
        this.context.font = '30px Enchanted_Lands';
        this.context.fillStyle = 'white';
        let lifeplayer1 = this.decksArray[3][0].getlifeplayer();
        let lifeplayer2 = this.decksArray[3][1].getlifeplayer();

        lifeplayer1 += this.decksArray[4][0].getlifeplayer();
        lifeplayer2 += this.decksArray[4][1].getlifeplayer();

        lifeplayer1 += this.decksArray[6][0].getlifeplayer();
        lifeplayer2 += this.decksArray[6][1].getlifeplayer();

        //player1
        this.context.fillText(lifeplayer1, 250, 1020);
        this.context.fillText(this.playername, 200, 1020);
        this.context.drawImage(this.assets.healthbar,200,1030,300,40);
        this.context.fillStyle = "green"
        this.context.fillRect(200,1042,lifeplayer1*2.95,20);
        this.context.fillStyle = "white"           

        //player2
        this.context.fillText(this.contrincant, 1600,  1020);
        this.context.fillText(lifeplayer2, 1680,  1020);
        // Calcular la posición x de la barra de vida
        let barraX = 1420 + (300 - lifeplayer2 * 2.95);

        // Dibujar la barra de vida
        this.context.fillStyle = "green";
        this.context.drawImage(this.assets.healthbar,1420,1030,300,40);
        this.context.fillRect(barraX, 1042, lifeplayer2 * 2.95, 20);


        this.context.restore();
    }
    renderPhaseCounter(){
        this.context.font = '30px Enchanted_Lands';
        this.context.fillStyle = 'white';
        this.context.fillText("Actions left: "+this.currentTurn.phaseCounter, 1500,  600);
    }
    

    renderDamageNumber(){

        let card;

        if (this.decksArray[6][this.currentTurn.getOtherTurn()].getCardSelected() === undefined){
            card = undefined;
        }
        else{
            card = this.decksArray[6][this.currentTurn.getOtherTurn()].getCardSelected()
        }

        // damage = this.currentTurn.phases[3].getDamageDealed();

        // this.context.fillText("waza", card.xPos, card.yPos);
    }


    renderTextos(){

        for (let i = 0; i < this.messages.textos.length; ++i)
        {
            
            
                let add = 20;
                
                if (this.messages.textos[i].mode === "ON")
                {
                    this.context.font = '40px Enchanted_Lands';
                    this.context.fillStyle = "rgba(0,0,0,0.40)";
                    //this.context.fillRect(this.messages[i].xPos - 20, this.messages[i].yPos , this.messages[i].texto.width , 100);
                    this.context.fillStyle = 'white';
                    // this.context.fillText(this.messages[i].texto, this.messages[i].xPos, this.messages[i].yPos);
                    // console.log(this.messages[0].texto[0]);
                   
                        for (let j = 0; j < this.messages.textos[i].texto.length; ++j){
                            add = add + 30;
                            // console.log(add);
                            // (this.messages[i].xPos);
                            this.context.fillText(this.messages.textos[i].texto[j], this.messages.textos[i].xPos, this.messages.textos[i].yPos + add);
                        }

                }
            
                       
            
        }
        
    }


    renderTemporalTextos(){
        for (let i = 0; i < this.temporalMessages.length; ++i)
        {
                
                
                    this.context.font = '50px Enchanted_Lands';
                    this.context.fillStyle = "rgba(0,0,0,0.40)";
                    //this.context.fillRect(this.messages.textos[i].xPos - 20, this.messages.textos[i].yPos , this.messages.textos[i].texto.width , 100);
                    this.context.fillStyle = 'red';
                    // this.context.fillText(this.messages[i].texto, this.messages[i].xPos, this.messages[i].yPos);
                    // console.log(this.messages[0].texto[0]);
                   
                       
                        
                    this.context.fillText(this.temporalMessages[i].texto, this.temporalMessages[i].xPos, this.temporalMessages[i].yPos + 50);
                        

                    
            
            
                        //this.context.fillText("hoila \n hola", 500, 500 );
                

                        ///card.messageOrigin.texto /// igual un for de todas las cartas y solo coge los de atributo textEquipped = true;

            
        }
        
    }

    

    drawgrids(){
        for(let i = 0;i < this.board.grids.length ;i++){
            for(let j = 0; j < this.board.grids[i].length; j++)
            {
                this.drawgrid(this.board.grids[i][j].grid)
            }
            
        }
    }

    drawgrid(grid){
        for(let j = 0;j < grid.length ;j++){
            
            for(let u = 0;u < grid[0].length;u++){
                //console.log("i " + i +"j "+ j);
            
                // console.log(grid[j][u]);
                const x1 = grid[j][u].xPos - 20;
                const y1 = grid[j][u].yPos;
                const w1 = grid[j][u].xSize * 1.6;
                const h1 = grid[j][u].ySize;

                this.context.drawImage(this.assets.cellsImg, x1, y1, w1, h1);

                if(grid[j][u].state === CellStates.HOVER){
                    this.context.drawImage(this.assets.cellsHoverImg, x1, y1, w1, h1);
                   
                  
                }

                if(grid[j][u].state === CellStates.SELECTED){
                    this.context.drawImage(this.assets.cellsSelectedImg, x1, y1, w1, h1);
                }
                if(grid[j][u].state === CellStates.NOT_SELECTED){
                    
                }
                if(grid[j][u].state === CellStates.OCCUPIED){
  
                }
            }


        }         


    }
    RenderCardsZoomedGrid(){
        for(let j = 0;j < this.decksArray.length ;j++){

              
                for(let u = 0;u < this.decksArray[j].length;u++){

                   
                    for (let index = 0; index < this.decksArray[j][u].deck.length; index++) {
                        
                        if( this.decksArray[j][u].deck[index] != undefined ){
                            
                            this.renderCardZoomed(this.decksArray[j][u].deck[index]);
                            //console.log(this.decksArray[4][0].deck[0].xPos);
                           }

                    }
                }         //( this.decksArray[j][u]); 
        }
    }

    RenderCardsGrid(){
        for(let j = 0;j < this.decksArray.length ;j++){

              
                for(let u = 0;u < this.decksArray[j].length;u++){

                   
                    for (let index = 0; index < this.decksArray[j][u].deck.length; index++) {
                        
                        if( this.decksArray[j][u].deck[index] != undefined ){
                            
                            this.renderCard(this.decksArray[j][u].deck[index]);
                            //console.log(this.decksArray[4][0].deck[0].xPos);
                           }

                    }
                }         //( this.decksArray[j][u]); 
        }
    }

    renderCardZoomed(card){

        let bigImgXSize = 54;
        let bigImgYSize = 39;

        switch(card.zoomState){
            case CardStates.ZOOM:
               // console.log(card);
                this.context.drawImage(this.assets.ImageBigArray[card.cardId - 1], this.canvas.width/3 + 60, this.canvas.height/6  + 70,  bigImgXSize * 9, bigImgYSize * 9);
                this.context.drawImage(this.assets.borderImgBigArray[card.cardId - 1], this.canvas.width/3 + 40, this.canvas.height/12 , 63 * 9, 100 * 9);
                if (card.category === "minion" || card.category === "weapon"){
                    this.context.drawImage(this.assets.icons[0], 700, 940, 100, 100);
                    this.context.drawImage(this.assets.icons[0], 915, 940, 100, 100);
                    this.context.drawImage(this.assets.icons[0], 1130, 940, 100, 100);
                }
                if (card.category === "event" || card.category === "weapon"){
                    this.context.drawImage(this.assets.icons[0], 1210, 540, 100, 100);
                    this.context.drawImage(this.assets.icons[0], 610, 540, 100, 100);
                }

                this.context.save();
                this.context.font = '35px Enchanted_Lands';
                this.context.fillStyle = "black";
                this.printText(card);
                this.context.restore();

                switch (card.category) {
                    case "minion":
                        this.context.font = '80px Enchanted_Lands';
                        this.context.fillStyle = 'black';
                        this.context.fillText(card.baseAttack, 737, 1015);

                        this.context.fillStyle = 'darkblue';
                        this.context.fillText(card.baseDefense, 952, 1015);

                        this.context.fillStyle = 'crimson';
                        this.context.fillText(card.baseHp, 1158, 1015);
                        break;
                    
                    case "weapon":
                        this.context.font = '80px Enchanted_Lands';

                        this.context.fillStyle = 'blue';
                        this.context.fillText(card.baseBlock, 950, 1015);

                        this.context.fillStyle = 'red';
                        this.context.fillText(card.baseDurability, 1158, 1015);

                        this.context.fillStyle = 'violet';
                        this.context.fillText(card.baseTurnForUse, 1250, 610);

                        if (card.type === "range"){
                            this.context.drawImage(this.assets.icons[2], 625, 555, 70, 70);
                            this.context.fillStyle = 'green';
                            this.context.fillText(card.baseAttack, 728, 1015);
                        }
                        else{
                            this.context.drawImage(this.assets.icons[1], 625, 555, 70, 70);
                            this.context.fillStyle = 'darkorange';
                            this.context.fillText(card.baseAttack, 728, 1015);
                        }
                        
                        break;

                    case "event":
                        this.context.font = '80px Enchanted_Lands';

                        this.context.fillStyle = 'violet';
                        this.context.fillText(card.baseDuration, 1250, 610);

                        console.log(card.type);

                        if (card.type === "buff"){
                            this.context.drawImage(this.assets.icons[3], 625, 555, 70, 70);

                        }
                        else if (card.type === "debuff"){
                            this.context.drawImage(this.assets.icons[1], 625, 555, 70, 70);
                        }

                        break;

                    default:
                        break;
                }
                
                break;
        }
    }
    
    renderCard(card)
    {
         
        // cell = this.board.grids.Grid[0][0][2];
        
    //    cell.card = this.decksArray[0][0];
      // console.log(cell);
        
        let offset = 12;

        //this.board.grids.Grid[0][0][0].card = card;
        //(this.board.grids.Grid[0][0].card);
        
        // console.log(card);

        let littleImgXSize = 54;
        let littleImgYSize = 78;

        

        switch(card.zoomState){
            case CardStates.NOT_SELECTED:
                
                if (card.category != "character"){
                    this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos + 2, card.yPos + 18, littleImgXSize, littleImgYSize);
                }

                else{
                    this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos + 2, card.yPos + 18, littleImgXSize * 2.3, littleImgYSize * 2.3); 
                }
                if (card.category === "joseph" && card.xPos === 430 ) {
                    this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos + 2, card.yPos + 18, littleImgXSize *2.3 , littleImgYSize * 2.3 );
                    
                }
                
                this.context.drawImage(this.assets.borderImgSmallArray[card.cardId - 1], card.xPos, card.yPos, card.xSize, card.ySize);


                //pintar los iconos
                if (card.category === "minion" || card.category === "weapon"){//corculos
                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 15, card.yPos + card.ySize - 10, 30, 30);
                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize / 2 -15, card.yPos + card.ySize - 10, 30, 30);
                    this.context.drawImage(this.assets.icons[0], card.xPos -15, card.yPos + card.ySize - 10, 30, 30);
                }
                if (card.category === "minion"){// pintar el ataque minion
                    

                    if (card.weapon != undefined){
                        this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 70, 30, 30);
                        if (card.weapon.type === "melee"){                            
                            this.context.drawImage(this.assets.icons[1], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20, 20);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 40, 30, 30);
                            this.context.font = '25px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.durability, card.xPos + card.xSize + 3, card.yPos + card.ySize - 17);
                            this.context.fillStyle = 'orange';
                        }
                        else if (card.weapon.type === "range" && card.weapon.amount === null){
                            this.context.drawImage(this.assets.icons[2], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20, 20);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 40, 30, 30);
                            this.context.font = '25px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.durability, card.xPos + card.xSize + 3, card.yPos + card.ySize - 17);
                            this.context.fillStyle = 'green';
                        }
                        else{
                            this.context.drawImage(this.assets.icons[2], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20, 20);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 40, 30, 30);
                            this.context.font = '25px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.amount, card.xPos + card.xSize + 3, card.yPos + card.ySize - 17);
                            this.context.fillStyle = 'green';
                        }
                        this.context.font = '25px Enchanted_Lands';
                        
                        this.context.fillText(card.attack + card.weapon.attack, card.xPos - 7, card.yPos + card.ySize + 13);

                        
                    }
                    else{
                        this.context.font = '25px Enchanted_Lands';
                        this.context.fillStyle = 'black';
                        this.context.fillText(card.attack, card.xPos - 7, card.yPos + card.ySize + 13);
                    }
                }
                if (card.category === "weapon"){// pintar el ataque weapon

                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 70, 30, 30);
                    this.context.font = '25px Enchanted_Lands';
                    this.context.fillStyle = 'violet';
                    this.context.fillText(card.turnForUse, card.xPos + card.xSize + 7, card.yPos + card.ySize - 47);

                    if (card.type === "melee"){
                        this.context.fillStyle = 'darkorange';
                    }
                    else{
                        this.context.fillStyle = 'green';
                    }
                    this.context.font = '25px Enchanted_Lands';
                    this.context.fillText(card.attack, card.xPos - 7, card.yPos + card.ySize + 13);
                }

                if (card.category === "event"){// pintar el ataque weapon

                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 70, 30, 30);
                    this.context.font = '25px Enchanted_Lands';
                    this.context.fillStyle = 'violet';
                    this.context.fillText(card.duration, card.xPos + card.xSize + 7, card.yPos + card.ySize - 47);
                }

                if (card.category === "minion" || card.category === "weapon"){// pintar la defensa y el bloqueo
                    if (card.category === "minion"){
                        this.context.font = '25px Enchanted_Lands';
                        this.context.fillStyle = 'darkblue';
                        this.context.fillText(card.defense, card.xPos + card.xSize / 2 - 3, card.yPos + card.ySize + 13);
                    }
                    if (card.category === "weapon"){
                        this.context.font = '25px Enchanted_Lands';
                        this.context.fillStyle = 'blue';
                        this.context.fillText(card.block, card.xPos + card.xSize / 2 - 3, card.yPos + card.ySize + 13);
                    }  
                }
                if (card.category === "minion" || card.category === "weapon"){// pintar la vida y la durabilidad
                    if (card.category === "minion"){
                        this.context.font = '25px Enchanted_Lands';
                        this.context.fillStyle = 'crimson';
                        this.context.fillText(card.hp, card.xPos + card.xSize - 7, card.yPos + card.ySize + 13);
                    }
                    if (card.category === "weapon"){
                        this.context.font = '25px Enchanted_Lands';
                        this.context.fillStyle = 'red';
                        this.context.fillText(card.durability, card.xPos + card.xSize - 7, card.yPos + card.ySize + 13);
                    }
                }
                break;
            case CardStates.HOVER:
                if (card.category != "character"){
                    this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos - 10, card.yPos + 6, littleImgXSize * 1.3, littleImgYSize * 1.3);
                }
                else{
                    this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos - 10, card.yPos + 6, littleImgXSize * 2.3 * 1.3, littleImgYSize * 2.3 * 1.3); 
                }
                if (card.category === "joseph" && card.xPos === 430 ) {
                    this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos + 2, card.yPos + 18, littleImgXSize *2.4 , littleImgYSize * 2.4 );
                    
                }
                this.context.drawImage(this.assets.borderImgSmallArray[card.cardId - 1], card.xPos -15, card.yPos -15 , card.xSize * 1.3, card.ySize * 1.3);

                 //pintar los iconos
                if (card.category === "minion" || card.category === "weapon"){//corculos
                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 15, card.yPos + card.ySize , 30  * 1.3, 30  * 1.3);
                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize / 2 -25, card.yPos + card.ySize , 30  * 1.3, 30  * 1.3);
                    this.context.drawImage(this.assets.icons[0], card.xPos -35, card.yPos + card.ySize, 30  * 1.3, 30  * 1.3);
                }
                if (card.category === "minion"){// pintar el ataque minion
                    

                    if (card.weapon != undefined){
                        this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 70, 30* 1.3, 30* 1.3);
                        if (card.weapon.type === "melee"){
                            this.context.drawImage(this.assets.icons[1], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20* 1.3, 20* 1.3);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 40, 30* 1.3, 30* 1.3);
                            this.context.font = '35px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.durability, card.xPos + card.xSize + 5, card.yPos + card.ySize - 10);
                            this.context.fillStyle = 'orange';
                        }
                        else if (card.weapon.type === "range" && card.weapon.amount === null){
                            this.context.drawImage(this.assets.icons[2], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20* 1.3, 20* 1.3);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 40, 30* 1.3, 30* 1.3);
                            this.context.font = '25px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.durability, card.xPos + card.xSize + 5, card.yPos + card.ySize - 10);
                            this.context.fillStyle = 'green';
                        }
                        else{
                            this.context.drawImage(this.assets.icons[2], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20* 1.3, 20* 1.3);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 40, 30* 1.3, 30* 1.3);
                            this.context.font = '35px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.amount, card.xPos + card.xSize + 5, card.yPos + card.ySize - 10);
                            this.context.fillStyle = 'green';
                        }
                        this.context.font = '35px Enchanted_Lands';
                        
                        this.context.fillText(card.attack + card.weapon.attack, card.xPos - 25, card.yPos + card.ySize + 30);
                    }
                    else{
                        this.context.font = '35px Enchanted_Lands';
                        this.context.fillStyle = 'black';
                        this.context.fillText(card.attack, card.xPos - 25, card.yPos + card.ySize + 30);
                    }
                }
                if (card.category === "weapon"){// pintar el ataque weapon

                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 70, 30* 1.3, 30* 1.3);
                    this.context.font = '35px Enchanted_Lands';
                    this.context.fillStyle = 'violet';
                    this.context.fillText(card.turnForUse, card.xPos + card.xSize + 10, card.yPos + card.ySize - 41);

                    if (card.type === "melee"){
                        this.context.fillStyle = 'darkorange';
                    }
                    else{
                        this.context.fillStyle = 'green';
                    }
                    this.context.font = '35px Enchanted_Lands';
                    this.context.fillText(card.attack, card.xPos - 25, card.yPos + card.ySize + 30);
                }

                if (card.category === "event"){// pintar el ataque weapon

                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 5, card.yPos + card.ySize - 70, 30* 1.3, 30* 1.3);
                    this.context.font = '35px Enchanted_Lands';
                    this.context.fillStyle = 'violet';
                    this.context.fillText(card.duration, card.xPos + card.xSize + 10, card.yPos + card.ySize - 41);
                }

                if (card.category === "minion" || card.category === "weapon"){// pintar la defensa y el bloqueo
                    if (card.category === "minion"){
                        this.context.font = '35px Enchanted_Lands';
                        this.context.fillStyle = 'darkblue';
                        this.context.fillText(card.defense, card.xPos + card.xSize / 2 - 10, card.yPos + card.ySize + 30);
                    }
                    if (card.category === "weapon"){
                        this.context.font = '35px Enchanted_Lands';
                        this.context.fillStyle = 'blue';
                        this.context.fillText(card.block, card.xPos + card.xSize / 2 - 10, card.yPos + card.ySize + 30);
                    }  
                }
                if (card.category === "minion" || card.category === "weapon"){// pintar la vida y la durabilidad
                    if (card.category === "minion"){
                        this.context.font = '35px Enchanted_Lands';
                        this.context.fillStyle = 'crimson';
                        this.context.fillText(card.hp, card.xPos + card.xSize - 5, card.yPos + card.ySize + 30);
                    }
                    if (card.category === "weapon"){
                        this.context.font = '35px Enchanted_Lands';
                        this.context.fillStyle = 'red';
                        this.context.fillText(card.durability, card.xPos + card.xSize - 5, card.yPos + card.ySize + 30);
                    }
                }
                break;

            case CardStates.SELECTED:
                    // console.log(card);

                    if (card.category != "character"){
                        this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos -18 + offset, card.yPos -5 + offset, littleImgXSize * 1.4, littleImgYSize * 1.4);
                    }
                    else{
                        this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos -18 + offset, card.yPos -5 + offset, littleImgXSize * 2.3 * 1.4, littleImgYSize * 2.3 * 1.4); 
                    }
                    if (card.category === "joseph" && card.xPos === 430 ) {
                        this.context.drawImage(this.assets.ImageSmallArray[card.cardId - 1], card.xPos + 2, card.yPos + 18, littleImgXSize *2.6 , littleImgYSize * 2.6 );
                        
                    }
                this.context.drawImage(this.assets.borderImgSmallArray[card.cardId - 1], card.xPos -15, card.yPos -15 , card.xSize * 1.4, card.ySize * 1.4);

                if (card.category === "minion" || card.category === "weapon"){//corculos
                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize - 13, card.yPos + card.ySize + 5, 30  * 1.4, 30  * 1.4);
                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize / 2 -22, card.yPos + card.ySize + 5, 30  * 1.4, 30  * 1.4);
                    this.context.drawImage(this.assets.icons[0], card.xPos -31, card.yPos + card.ySize + 5, 30  * 1.4, 30  * 1.4);
                }
                if (card.category === "minion"){// pintar el ataque minion
                    

                    if (card.weapon != undefined){
                        this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize + 3, card.yPos + card.ySize - 70, 30* 1.4, 30* 1.4);
                        if (card.weapon.type === "melee"){
                            this.context.drawImage(this.assets.icons[1], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20* 1.4, 20* 1.4);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize + 3, card.yPos + card.ySize - 40, 30* 1.4, 30* 1.4);
                            this.context.font = '40px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.durability, card.xPos + card.xSize + 10, card.yPos + card.ySize - 12);
                            this.context.fillStyle = 'orange';
                        }
                        else if (card.weapon.type === "range" && card.weapon.amount === null){
                            this.context.drawImage(this.assets.icons[2], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20* 1.4, 20* 1.4);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize + 3, card.yPos + card.ySize - 40, 30* 1.4, 30* 1.4);
                            this.context.font = '40px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.durability, card.xPos + card.xSize + 10, card.yPos + card.ySize - 12);
                            this.context.fillStyle = 'green';
                        }
                        else{
                            this.context.drawImage(this.assets.icons[2], card.xPos + card.xSize, card.yPos + card.ySize - 65, 20* 1.4, 20* 1.4);
                            this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize + 3, card.yPos + card.ySize - 40, 30* 1.4, 30* 1.4);
                            this.context.font = '40px Enchanted_Lands';
                            this.context.fillStyle = 'black';
                            this.context.fillText(card.weapon.amount, card.xPos + card.xSize + 10, card.yPos + card.ySize - 12);
                            this.context.fillStyle = 'green';
                        }
                        this.context.font = '40px Enchanted_Lands';
                        
                        this.context.fillText(card.attack + card.weapon.attack, card.xPos - 21, card.yPos + card.ySize + 37);
                    }
                    else{
                        this.context.font = '40px Enchanted_Lands';
                        this.context.fillStyle = 'black';
                        this.context.fillText(card.attack, card.xPos - 21, card.yPos + card.ySize + 37);
                    }
                }
                if (card.category === "weapon"){// pintar el ataque weapon

                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize + 3, card.yPos + card.ySize - 70, 30* 1.4, 30* 1.4);
                    this.context.font = '40px Enchanted_Lands';
                    this.context.fillStyle = 'violet';
                    this.context.fillText(card.turnForUse, card.xPos + card.xSize + 18, card.yPos + card.ySize - 38);

                    if (card.type === "melee"){
                        this.context.fillStyle = 'darkorange';
                    }
                    else{
                        this.context.fillStyle = 'green';
                    }
                    this.context.font = '40px Enchanted_Lands';
                    this.context.fillText(card.attack, card.xPos - 21, card.yPos + card.ySize + 37);
                }

                if (card.category === "event"){// pintar el ataque weapon

                    this.context.drawImage(this.assets.icons[0], card.xPos + card.xSize + 3, card.yPos + card.ySize - 70, 30* 1.4, 30* 1.4);
                    this.context.font = '40px Enchanted_Lands';
                    this.context.fillStyle = 'violet';
                    this.context.fillText(card.duration, card.xPos + card.xSize + 18, card.yPos + card.ySize - 38);
                }

                if (card.category === "minion" || card.category === "weapon"){// pintar la defensa y el bloqueo
                    if (card.category === "minion"){
                        this.context.font = '40px Enchanted_Lands';
                        this.context.fillStyle = 'darkblue';
                        this.context.fillText(card.defense, card.xPos + card.xSize / 2 - 6, card.yPos + card.ySize + 37);
                    }
                    if (card.category === "weapon"){
                        this.context.font = '40px Enchanted_Lands';
                        this.context.fillStyle = 'blue';
                        this.context.fillText(card.block, card.xPos + card.xSize / 2 - 6, card.yPos + card.ySize + 37);
                    }  
                }
                if (card.category === "minion" || card.category === "weapon"){// pintar la vida y la durabilidad
                    if (card.category === "minion"){
                        this.context.font = '40px Enchanted_Lands';
                        this.context.fillStyle = 'crimson';
                        this.context.fillText(card.hp, card.xPos + card.xSize - 3, card.yPos + card.ySize + 37);
                    }
                    if (card.category === "weapon"){
                        this.context.font = '40px Enchanted_Lands';
                        this.context.fillStyle = 'red';
                        this.context.fillText(card.durability, card.xPos + card.xSize - 3, card.yPos + card.ySize + 37);
                    }
                }
                     break;
            

            case CardStates.HIDDEN:
                this.context.drawImage(this.assets.back_img, card.xPos, card.yPos, card.xSize, card.ySize);
                             break;
        }



                        
    }
    renderSkipButton(){

        //Fase Buttons
        for (let j = 0; j < this.buttons.arrayButtons[0].length; j++){
    
            const x1 = this.buttons.arrayButtons[0][j].xPos;
            const y1 = this.buttons.arrayButtons[0][j].yPos;
            const w1 = this.buttons.arrayButtons[0][j].xSize;
            const h1 = this.buttons.arrayButtons[0][j].ySize;
            const text = this.buttons.arrayButtons[0][j].text;
    
            this.context.font = '15px Enchanted_Lands ';
    
            switch (this.buttons.arrayButtons[0][j].state) {
    
                case ButtonStates.HOVER:
                    this.context.drawImage(this.assets.buttons[0], x1, y1, w1, h1);
                    break;
    
                case ButtonStates.SELECTED:
                    this.context.drawImage(this.assets.buttons[2], x1, y1, w1, h1);
                    break;
    
                default:
                    //this.context.fillStyle = "yellow"
                    this.context.drawImage(this.assets.buttons[1], x1, y1, w1, h1);
                    break;
            }
    
            this.context.fillStyle = "white";
            this.context.fillText(text, x1 + 15, y1 + h1 / 2);
        }
        
        if(this.currentTurn.phases[4].display === true){
            this.context.font = '20px Enchanted_Lands ';
                this.context.fillStyle = "black"; // Establece el color de relleno en negro
                this.context.fillRect(0, 0, this.canvas.width, this.canvas.height); // Dibuja un rectángulo negro que cubre todo el lienzo
    
                // Dibujar la imagen con transparencia
                var alpha = 0.1; // Define la transparencia (0 = completamente transparente, 1 = completamente opaco)
                this.context.globalAlpha = alpha; // Establece la transparencia antes de dibujar la imagen
    
            for (let j = 0; j < this.buttons.arrayButtons[1].length; j++){
    
                const x1 = this.buttons.arrayButtons[1][j].xPos;
                const y1 = this.buttons.arrayButtons[1][j].yPos;
                const w1 = this.buttons.arrayButtons[1][j].xSize;
                const h1 = this.buttons.arrayButtons[1][j].ySize;
                const text = this.buttons.arrayButtons[1][j].text;
    
                
                switch (this.buttons.arrayButtons[1][j].state) {
    
                    case ButtonStates.HOVER:
                        this.context.globalAlpha = 1
                        this.context.drawImage(this.assets.buttons[4], x1, y1, w1, h1);
                        this.context.globalAlpha = alpha;
                        break;
    
                    case ButtonStates.SELECTED:
                        // No haces nada específico cuando está seleccionado
                        break;
    
                    default:
                        this.context.globalAlpha = 1
                        this.context.drawImage(this.assets.buttons[3], x1, y1, w1, h1);
                        this.context.globalAlpha = alpha;
                        break;
                }
    
                // Dibuja el texto sobre la imagen con la transparencia establecida
                this.context.globalAlpha = 1
                this.context.fillStyle = "white";
                this.context.fillText(text, x1 + 25, y1 + h1 / 2);
                this.context.globalAlpha = alpha;
            }  
            
        }
        else{
            this.context.globalAlpha = 1; // Restablece la transparencia global a su valor predeterminado (1)
        }
    }
    
    printText(card){
        var maxWidth = 340; // Ancho máximo de la línea
        var lineHeight = 40; // Altura de línea
        var x = this.canvas.width/2.4; // Posición x del texto
        var y = this.canvas.height/1.6; // Posición y del texto
        var text = card.cardDescriptionEn; // Texto a dibujar
        var words = text.split(' ');
        var line = '';
        for (var i = 0; i < words.length; i++) {
        var testLine = line + words[i] + ' ';
        var metrics = this.context.measureText(testLine);
        var testWidth = metrics.width;
        if (testWidth > maxWidth && i > 0) {
            this.context.fillText(line, x, y);
            line = words[i] + ' ';
            y += lineHeight;
        } else {
            line = testLine;
        }
}
this.context.fillText(line, x, y);
    }

    drawCardBorder(rarity,imgType){
     
        if(rarity === "common"){
            //console.log("common");
            if(imgType === 0){return 0;}
            else{return 4;}
            
        }
        else if(rarity === "rare"){
           // console.log("rare");
           if(imgType === 0){return 1;}
           else{return 5;}
        }
        else if (rarity === "epic"){
            if(imgType === 0){return 2;}
            else{return 6;}
        }
        else{
            if(imgType === 0){return 3;}
            else{return 7;}
        }

        
    }

    initVars(){

        //Inicializamos las variables de gestion de tiempo
        globals.previousCycleMilliSecons = 0;
        globals.deltaTime = 0;
        globals.frameTimeObj = 1 / FPS; //Frame time in seconds
    
        //Inicializamos el estado del juego
        globals.gameState = State.LOADING;
    

        globals.currentSound = Sounds.NO_SOUND;

    }
    updateCards(){
        
        for(let i = 0;i < this.decksArray.length ;i++){
            
            this.updateCard(this.decksArray[i]);
            
        }
    }
    updateCard(deck){

        for(let j = 0;j < deck.length ;j++){
            for (let index = 0; index < deck[j].deck.length; index++) {

                deck[j].deck[index].updateZoom();  
                deck[j].deck[index].update();  
                }
            }
    }

    updateCells(){
        for(let i = 0;i < this.board.grids.length ;i++){
            for (let j = 0; j< this.board.grids[i].length; j++)
            {
                //console.log(this.board.grids[i][j].grid);
                this.updateCell(this.board.grids[i][j].grid);
            }
            
        }
    }
    updateCell(grid){

        for(let k = 0;k < grid.length ;k++){
            
            for(let u = 0;u < grid[0].length;u++){

                grid[k][u].update();
            }
        }
    
    }
    updateTurn(){
        if(this.currentTurn.finished){
            this.turnCounter++;
            this.messages.textos.splice(this.messages.textos.length - 1, 1);
            this.currentTurn.phases[8].timing = false ///quita timing fase fin de turno
            this.currentTurn.phases[8].countDown = -1; //reinicia lo de los textos
            this.timers[1].value = 0; //reinicia tiempo de fin turno
            this.currentTurn.finished = false;

        }
        if(this.turnCounter % 2 === 0){
            this.currentTurn = this.turns[0]
        }
        else{
            this.currentTurn = this.turns[1]
        }
    }

    updateTimers()
    {
        this.updateTimeAttack();
        this.updateTimeChangeTurn();
    }

    updateTimeAttack(){

        for (let i = 0; i < this.temporalMessages.length; ++i)
        {
            if (this.temporalMessages[i].timing === true)
            {
                this.timers[0].timeChangeCounter += globals.deltaTime;

                if (this.timers[0].timeChangeCounter > this.timers[0].timeChangeValue)
                {   
                this.timers[0].value++;
                this.timers[0].timeChangeCounter = 0;
                }

            }
        }

        

    }


    updateTimeChangeTurn()
    {
       
            if (this.currentTurn.phases[8].timing === true)
            {
                this.timers[1].timeChangeCounter += globals.deltaTime;

                if (this.timers[1].timeChangeCounter > this.timers[1].timeChangeValue)
                {   
                this.timers[1].value++;
                this.timers[1].timeChangeCounter = 0;
                }

            }
        

    }

    asingCards(){
        //console.log(this.decksArray[0][0].deck);
        //( this.board.grids.Grid[6][0].length);
 
        let deck  = this.decksArray[2][0].deck;
        let deck2  = this.decksArray[2][1].deck;
        let startingMinions1 = this.decksArray[4][0].deck;
        let startingMinions2 = this.decksArray[4][1].deck;

        let character1 = this.decksArray[1][0].deck[0];
        let character2 = this.decksArray[1][0].deck[1];
        

        //console.log(this.board.grids[3][0].grid[0][0]);

        for(let i = 0; i< this.board.grids[3][0].grid[0].length;i++){  //this.board.grids[que grupo de grid][que turno].grid[que cell]
            ///cartas de la mano player 1
            
          
            deck[i].xPos  = this.board.grids[3][0].grid[0][i].xPos;
            deck[i].yPos  = this.board.grids[3][0].grid[0][i].yPos;
            deck[i].ySize = this.board.grids[3][0].grid[0][i].ySize;
            deck[i].xSize = this.board.grids[3][0].grid[0][i].xSize;
            
        }
        //console.log(this.board.grids.Grid);
        for(let i = 0; i< this.board.grids[3][1].grid[0].length;i++){
            //cartas de la mano de player 2
          
            deck2[i].xPos  = this.board.grids[3][1].grid[0][i].xPos;
            deck2[i].yPos  = this.board.grids[3][1].grid[0][i].yPos;
            deck2[i].ySize = this.board.grids[3][1].grid[0][i].ySize;
            deck2[i].xSize = this.board.grids[3][1].grid[0][i].xSize;
            
            
        }

        for(let i = 0; i< this.board.grids[1][0].grid[0].length;i++){
            //cartas del minion de entrada de player 1
          
            startingMinions1[i].xPos  = this.board.grids[1][0].grid[0][i].xPos;
            startingMinions1[i].yPos  = this.board.grids[1][0].grid[0][i].yPos;
            startingMinions1[i].ySize = this.board.grids[1][0].grid[0][i].ySize;
            startingMinions1[i].xSize = this.board.grids[1][0].grid[0][i].xSize;
            //console.log( this.board.grids.Grid[6][0][i].card);
            
        }

        for(let i = 0; i< this.board.grids[1][1].grid[0].length;i++){
            //cartas del minion de entrada de player 1
          
            startingMinions2[i].xPos  = this.board.grids[1][1].grid[0][i].xPos;
            startingMinions2[i].yPos  = this.board.grids[1][1].grid[0][i].yPos;
            startingMinions2[i].ySize = this.board.grids[1][1].grid[0][i].ySize;
            startingMinions2[i].xSize = this.board.grids[1][1].grid[0][i].xSize;
            //console.log( this.board.grids.Grid[6][0][i].card);
            
        }

        
        // startingMinions2[0].xPos  = this.board.grids[0][1].grid[2][2].xPos;
        // startingMinions2[0].yPos  = this.board.grids[0][1].grid[2][2].yPos;
        // startingMinions2[0].ySize = this.board.grids[0][1].grid[2][2].ySize;
        // startingMinions2[0].xSize = this.board.grids[0][1].grid[2][2].xSize;

        // startingMinions1[0].xPos  = this.board.grids[0][0].grid[0][2].xPos;
        // startingMinions1[0].yPos  = this.board.grids[0][0].grid[0][2].yPos;
        // startingMinions1[0].ySize = this.board.grids[0][0].grid[0][2].ySize;
        // startingMinions1[0].xSize = this.board.grids[0][0].grid[0][2].xSize;

        character1.xPos    = this.board.grids[4][0].grid[0][0].xPos;
        character1.yPos    = this.board.grids[4][0].grid[0][0].yPos;
        character1.xSize   = this.board.grids[4][0].grid[0][0].xSize;
        character1.ySize   = this.board.grids[4][0].grid[0][0].ySize;

        character2.xPos    = this.board.grids[4][1].grid[0][0].xPos;
        character2.yPos    = this.board.grids[4][1].grid[0][0].yPos;
        character2.xSize   = this.board.grids[4][1].grid[0][0].xSize;
        character2.ySize   = this.board.grids[4][1].grid[0][0].ySize;


        
       

    this.board.grids[4][0].grid[0].card =  this.decksArray[1][0].deck; //character 1
    this.board.grids[4][1].grid[0].card =  this.decksArray[1][0].deck; //cahracter 2
    //console.log(this.board.grids.Grid[8][0][0]);

    
    }

    deleteTexts()
    {
        //console.log(this.timers[0].value);

        for (let i = 0; i < this.messages.length; ++i)
                {
                    if (this.messages[i].timingTurnChange === true && this.timers[1].value >= this.messages[i].timingToEnd)
                    {
                        this.messages[i].timingTurnChange = false;
                        this.messages[i].timing = false;
                        this.messages[i].mode = "OFF";

                    }

                    if (this.messages[i].timingToAttack === true && this.timers[0].value >= this.messages[i].timingToEnd)
                    {
                   
                        this.messages[i].timing = false;
                        this.messages[i].mode = "OFF";
                        this.timers[0].value = 0;
                        console.log(this.timers[0].value);
                    
                    }

                    if (this.messages[i].mode === "OFF" && this.messages[i].timing === false)
                    {
                        let index = this.messages.indexOf(this.messages[i]);
                        this.messages.splice(index, 1);

                        i = i - 1;

                    }
                }

    }

    updateTemporalTexts (){
        
        if (this.timers[0].value > 1)
        {
            this.currentTurn.phases[8].countdownTexts = -1;//reinicia counter 
            this.temporalMessages[0].timing = false;//timing pasa a false
            this.temporalMessages.splice(0);

            this.timers[0].value = 0;
        }
    }


    


}
