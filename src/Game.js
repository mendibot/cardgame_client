import { State } from "./Constants.js";
import globals from "./globals.js";
import { canvasMousedownHandler,canvasMouseupHandler,canvasMousemoveHandler } from "./events.js";
import Board from "./Board.js";

export default class Game {
    constructor(currentTurn,canvas,context){
        this.currentTurn = currentTurn;
        this.canvas      = canvas;
        this.context     = context;
        this.board       = {};
        this.deck        = null;
    
    }

    static create(currentTurn,canvas,context){
        return new Game(currentTurn,canvas,context);
    }

    initGame(){

        globals.canvas.addEventListener("mouseup",canvasMouseupHandler,false);
        globals.canvas.addEventListener("mousedown",canvasMousedownHandler,false);
        globals.canvas.addEventListener("mousemove",canvasMousemoveHandler,false);

        
        this.board = Board.create()
       
    }
    updateGame(){
        switch(globals.gameState){

            case State.LOADING:
                 loading();
                break;
    
            case State.PLAYING:
                console.log("mouse x:" + globals.mouse.x  + "mouse y:" + globals.mouse.y);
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
                   loadinggameover();
            break;
            case State.GAMEOVER:
            gameoverlogic();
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
                console.log(this.board.grids.Grid.length - 1);
                for(let i = 0;i < this.board.grids.Grid[0].length ;i++){
                    for(let j = 0;j < this.board.grids.Grid[0][0].length ;j++){
                        console.log(this.board.grids.Grid[0][i][j].length);
                        for(let u = 0;u < 1;u++){
                            console.log("i " + i +"j "+ j);
                            
                           
                            const x1 = this.board.grids.Grid[u][i][j].xPos;
                            const y1 = this.board.grids.Grid[u][i][j].yPos;
                            const w1 = this.board.grids.Grid[u][i][j].xSize;
                            const h1 = this.board.grids.Grid[u][i][j].ySize;
            
                            globals.ctx.fillStyle = "blue";
                            globals.ctx.fillRect(x1, y1, w1, h1);
                        }

                    }
                }
              console.log("playing");
                break;
    
            case State.NEWGAME:
                   
                break;
    
            case State.CONTROLS:
                    
                break;

            case State.GAMEOVER:
                   
                break;
            case State.WIN:
                   
                break;
    
            default:
                console.error("Error: Game State invalid");
        }

        
    

    }

    gamerender(){

        drawcards();
    }

    drawcards(){
                


    }

    initVars(){

        //Inicializamos las variables de gestion de tiempo
        globals.previousCycleMilliSecons = 0;
        globals.deltaTime = 0;
        globals.frameTimeObj = 1 / FPS; //Frame time in seconds
    
        //Inicializamos el estado del juego
        globals.gameState = State.LOADING;
    
        globals.action = {
            mousePressed: false,
        }
        globals.mouse = {
            x: -1,
            y: -1,
        }
    
        globals.currentSound = Sounds.NO_SOUND;

    }




}


