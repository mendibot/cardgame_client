import globals from "./globals.js";
import Game from "./Game.js";
import { State } from "./Constants.js";
import { cardData1 } from "../fakeDataBase/cardData.js"; //fake dataBase
import User from "./User.js";
//import axios from 'https://cdn.jsdelivr.net/npm/axios@1.3.5/+esm'; // DESCOMENTA PARA AXIOS
window.onload = btn();

let canvas;
let ctx;
let play;
let timeStamp = 0;
let cardData = cardData1;
let users = []; ///fake data base  

//let cardData;  //DESCOMENTA PARA AXIOS

///variable play fuera y quita global asi
function init(){
    console.log("init");
    initHTMLelements();

    ////////////////////AXIO REAL DATA BASE ////////////////// DESCOMENTA

    /*axios.get('http://localhost:3000/cards')
        .then(function (response) {
            // handle success
            console.log(response);
            console.log(response.data);
            cardData = response.data;
        })
        .catch(function (error) {
            // handle error
            console.log(error);
        })
        .finally(function () {
        */  console.log(cardData);
            play = Game.create(canvas, ctx, cardData);
            play.initGame();
            console.log("init");
            globals.gameState = State.PLAYING;
            window.requestAnimationFrame(gameLoop);
            //console.log("correcto");
            
        //}); //axxios DESCOMENTA
    
   
  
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
  


        
        //botones de formulario
        const botonSingin = document.getElementById("loginButton");
        botonSingin.addEventListener("click", function(event){
            event.preventDefault();
 

           // Realizar solicitud GET para obtener los usuarios del servidor
            axios.get('http://localhost:3000/getusers')
            .then(function (response) {
            // Una vez que se hayan obtenido los usuarios, procede con la solicitud POST
            const formusername = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
            console.log("user: "+ formusername);
            console.log("PSWD: " + password);
            const userData = {
                username: formusername,
                password: password
            };
            console.log(userData);
            
            // Realizar solicitud POST con los datos del usuario
            axios.post('http://localhost:3000/user', userData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(function (response) {
                console.log(response);
            })
            .catch(function (error) {
                console.log(error);
            });
            })
            .catch(function (error) {
            console.log(error);
            });

        });


        document.getElementById("noAccountLink").addEventListener("click", function(event) {
            event.preventDefault(); // Prevent the default behavior of the link
    
            document.querySelector(".login").style.display = "none"; // Hide login div
            document.querySelector(".singup").style.display = "block"; // Show signup div
        });
    
        document.getElementById("haveAccountLink").addEventListener("click", function(event) {
            event.preventDefault(); // Prevent the default behavior of the link
    
            document.querySelector(".singup").style.display = "none"; // Hide signup div
            document.querySelector(".login").style.display = "block"; // Show login div
        });

        //boton start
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
   
