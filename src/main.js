import globals from "./globals.js";
import Game from "./Game.js";
import { State } from "./Constants.js";
window.onload = btn();

///variable play fuera y quita global asi

function init(){
    console.log("init");
    initHTMLelements();
    
    globals.play = Game.create(0,globals.canvas,globals.ctx)
    globals.play.initGame();
    console.log("init");
    globals.gameState = State.PLAYING;
    window.requestAnimationFrame(gameLoop(0,globals.play));
  
}

function initHTMLelements(){

    //Canvas, context Screen
    globals.canvas = document.getElementById('gameScreen');
    globals.ctx = globals.canvas.getContext('2d');
    
    //Eliminacion del Anti-Aliasing
    globals.ctx.imageSmoothingEnabled = false;


}

function btn(){
    document.addEventListener("DOMContentLoaded", function() {
        // Obtener referencias a los elementos HTML
        const canvasDiv = document.getElementById("gameScreen");
        const btnDiv = document.getElementById("btn");
        const toggleButton = document.getElementById("toggleButton");

        // Agregar evento de clic al botón
        toggleButton.addEventListener("click", function() {
            // Ocultar el div del botón
            btnDiv.style.display = "none";
            // Mostrar el div del canvas
            canvasDiv.style.display = "block";
            init();

        });
    });
}

function gameLoop(timeStamp,play){
    

 window.requestAnimationFrame(gameLoop,globals.canvas);

 //Tiempo real de ciclo de ejecucion
 const elapsedCycleSeconds = (timeStamp - globals.previousCycleMilliSecons) / 1000; // seconds

 //Tiempo anterior de ciclo de ejecucion
 globals.previousCycleMilliSecons = timeStamp;

 //Variable que corrige el tiempo de frame debido a retrasos con respecto al tiempo objetivo (frameTimeObj)
 globals.deltaTime += elapsedCycleSeconds;

 // console.log(globals.deltaTime);
 // console.log("elapsed: " + elapsedCycleSeconds);
 // console.log("frame time object: " + globals.frameTimeObj);

 globals.cycleRealTime += elapsedCycleSeconds;

 if (globals.cycleRealTime >= globals.frameTimeObj){

     //Update the game logic. gameLogic.js
     globals.play.updateGame();
    

     //Perform the drawing operation. gameRender.js
     globals.play.renderGame();
     
     //Corregimos los excesos de tiempo
     //globals.deltaTime -= globals.frameTimeObj;
     globals.deltaTime = 0;
     // console.log("DeltaTime finish: " + globals.deltaTime);

     globals.cycleRealTime -= globals.frameTimeObj;
     globals.deltaTime = 0;
     
 }

}