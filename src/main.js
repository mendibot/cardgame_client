import globals from "./globals.js";
import Game from "./Game.js";
import { State } from "./Constants.js";
import { cardData1 } from "../fakeDataBase/cardData.js"; //fake dataBase
import User from "./User.js";
import axios from 'https://cdn.jsdelivr.net/npm/axios@1.3.5/+esm'; // DESCOMENTA PARA AXIOS
window.onload = onload();

let canvas;
let ctx;
let play;

let cardData = cardData1;
//let enemyRow; ///// para el enemy row 
let users = []; ///fake data base 
const storedUsername = localStorage.getItem('username'); 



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

function onload(){
    document.addEventListener("DOMContentLoaded", function() {
  

        window.addEventListener('load', function() {
            // Comprobar si hay algún dato almacenado en localStorage
           
            console.log(storedUsername);
            if (storedUsername) {
              // Si hay un nombre de usuario almacenado, puedes realizar la verificación del usuario aquí
              console.log('Nombre de usuario almacenado:', storedUsername);
              
                init();
            // Ocultar el div del botón
            btnDiv.style.display = "none";
            // Mostrar el div del canvas
            canvasDiv.style.display = "block";
            // Hide login div
            document.querySelector(".login").style.display = "none"; 


              axios.post('http://localhost:3000/user', { username: storedUsername })
                .then(function (response) {
                  console.log(response.data);
                })
                .catch(function (error) {
                  console.log(error);
                });
            } else {
              console.log('No hay nombre de usuario almacenado en localStorage.');
            }
          });
          
        
        //botones de formulario log in primero hace get y luego post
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
            console.log("local: " + storedUsername);
            const userData = {
                username: formusername,
                password: password,
                localStorage: storedUsername
            };
            console.log(userData);
            
            // Realizar solicitud POST con los datos del usuario
            axios.post('http://localhost:3000/user', userData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(function (response) {
                console.log(response.data);
                if(response.data){
                    // Ocultar el div del botón
                    btnDiv.style.display = "none";
                    // Mostrar el div del canvas
                    canvasDiv.style.display = "block";
                    document.querySelector(".login").style.display = "none"; // Hide login div
                    init();
                }
            })
            .catch(function (error) {
                console.log(error);
            });
            })
            .catch(function (error) {
            console.log(error);
            });

        });



        //boton singup
        const botonSingup = document.getElementById("singupButton");
        botonSingup.addEventListener("click", function(event){
            console.log("singup");
            event.preventDefault();
        
            // Realizar solicitud GET para obtener los usuarios del servidor
            axios.get('http://localhost:3000/getusers')
            .then(function (response) {
                // Una vez que se hayan obtenido los usuarios, procede con la solicitud POST
                const formusername = document.getElementById('singupUsername').value;
                const password = document.getElementById('singupPassword').value;
                const email = document.getElementById('singupEmail').value;
                console.log("user: "+ formusername);
                console.log("PSWD: " + password);
                const userData = {
                    username: formusername,
                    password: password,
                    email: email
                };
                console.log(userData);
                
                // Realizar solicitud POST con los datos del usuario
                axios.post('http://localhost:3000/register', userData, {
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
        
        // Evento de click para el botón de inicio de sesión
        const loginButton = document.getElementById("loginButton");
        loginButton.addEventListener("click", function(event){
            event.preventDefault();
        
            // Obtener nombre de usuario y contraseña del formulario de inicio de sesión
            const username = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
        
            // Realizar solicitud POST con los datos de inicio de sesión
            axios.post('http://localhost:3000/user', { username, password }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(function (response) {
                // Si el inicio de sesión es exitoso, almacenar el nombre de usuario en localStorage
                localStorage.setItem('username', username);
                console.log(response.data);

                /////////////////GET ENEMIES excludin the username you sent in post /////////////////////
                axios.get('http://localhost:3000/getEnemies')
                .then(function (response) {
                // handle success
                console.log(response);
                console.log(response.data);
                //enemyRow = response.data;
                })
                /////////////////////////////////////////////////////////////////////////////////////////
                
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



function gameLoop(timeStamp){
    

 window.requestAnimationFrame(gameLoop);

 //Tiempo real de ciclo de ejecucion
 const elapsedCycleSeconds = (timeStamp - globals.previousCycleMilliSecons) / 1000; // seconds

 //Tiempo anterior de ciclo de ejecucion
 globals.previousCycleMilliSecons = timeStamp;

 //Variable que corrige el tiempo de frame debido a retrasos con respecto al tiempo objetivo (frameTimeObj)
 globals.deltaTime += elapsedCycleSeconds;
 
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
   
