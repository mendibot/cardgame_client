import Cell from "./Cell.js";
import Grid from "./Grid.js";
import Board from "./Board.js";

class initalize{
    constructor(){

    }

    initHTMLelements(){

        //Canvas, context Screen
        globals.canvas = document.getElementById('gameScreen');
        globals.ctx = globals.canvas.getContext('2d');
    
        //Eliminacion del Anti-Aliasing
        globals.ctx.imageSmoothingEnabled = false;
    
    }
    
    //Funcion que inicializa las variables del juego
    initVars(){
    

    
    
        
    }

    loadAssets(){
        
        let boardimg = new Image();
        boardimg.addEventListener("load", loadHandler, false);
        boardimg = "./images/sprites.png"; //La ruta es relativa al HTML no al JS
        

    
       
    }

    loadHandler(){

    
    
            console.log("Assets finished loading");
    
            //Start the game
            globals.gameState = Game.LOADING;
            console.log("modo cambiado");
    
    
    
        }
    createobj(){


        Grid.create([arraycells,eventcells])
  


    }
    
}