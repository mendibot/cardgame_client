import globals from "./globals.js";
import Game from "./Game.js";
import { State } from "./Constants.js";
window.onload = btn();

let canvas;
let ctx;
let play;
let timeStamp = 0;  

///variable play fuera y quita global asi
function init(){
    console.log("init");
    initHTMLelements();
    play = Game.create(0, canvas, ctx);
    play.initGame();
    console.log("init");
    globals.gameState = State.PLAYING;
    window.requestAnimationFrame(gameLoop);
    //console.log("correcto");
  
}


function initHTMLelements(){

    //Canvas, context Screen
    canvas = document.getElementById('gameScreen');
    ctx = canvas.getContext('2d');
    
    //Eliminacion del Anti-Aliasing
    ctx.imageSmoothingEnabled = false;
}

export function HTMLelements(){
    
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



function gameLoop(){
    

 window.requestAnimationFrame(gameLoop);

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
     play.updateGame();
    

     //Perform the drawing operation. gameRender.js
     play.renderGame();
     
     //Corregimos los excesos de tiempo
     //globals.deltaTime -= globals.frameTimeObj;
     globals.deltaTime = 0;
     // console.log("DeltaTime finish: " + globals.deltaTime);

     globals.cycleRealTime -= globals.frameTimeObj;
     globals.deltaTime = 0;
     
 }

}