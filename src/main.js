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
let enemy;

//let cardData = cardData1;




let cardData;  //DESCOMENTA PARA AXIOS

///variable play fuera y quita global asi
function init(){
    // console.log("init");
    initHTMLelements();

    ////////////////////AXIO REAL DATA BASE ////////////////// DESCOMENTA

    axios.get('https://server-cards.onrender.com/cards')
        .then(function (response) {
            // handle success
            // console.log(response);
            // console.log(response.data);
            cardData = response.data;
        })
        .catch(function (error) {
            // handle error
            // console.log(error);
        })
        .finally(function () {

            const storedUsername = localStorage.getItem('username');
            const enemy = localStorage.getItem('enemy');
          console.log(storedUsername);
          console.log(enemy);
            play = Game.create(canvas, ctx, cardData,enemy,storedUsername);
            play.initGame();
            // console.log("init");
            globals.gameState = State.PLAYING;
            window.requestAnimationFrame(gameLoop);
            //console.log("correcto");
            
        }); //axxios DESCOMENTA
    
   
  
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


   //boton start
   const canvasDiv = document.getElementById("gameScreen");
   const btnDiv = document.getElementById("btn");
   const toggleButton = document.getElementById("toggleButton");
   const lobby = document.getElementById("lobby");
   const login = document.getElementById("login");
   const username = document.getElementById("username") 
   const storedUsername = localStorage.getItem('username'); 
   const botonlogout =  document.getElementById("btnLogOut");
   const language = document.getElementById("language");
   //console.log(storedUsername);

        window.addEventListener('load', function() {
            // Comprobar si hay algún dato almacenado en localStorage
           
            //console.log(storedUsername);
            if (storedUsername) {
              // Si hay un nombre de usuario almacenado, puedes realizar la verificación del usuario aquí
              //console.log('Nombre de usuario almacenado:', storedUsername);
              
               
                    // Ocultar el div del botón
                    btnDiv.style.display = "none";
                    
                    // Mostrar el div del canvas
                    lobby.style.display = "block";
                    
                   
                    login.style.display = "none";


                    botonlogout.style.display = "block";

                    document.body.style.backgroundImage = "url('../Card_Game/img/insidetavern.png')";
                    document.body.style.backgroundSize = "100% 100%"; // Ajustar el tamaño del fondo para cubrir todo el cuerpo
                    document.body.style.backgroundPosition = "center"; // Centrar la imagen de fondo horizontalmente
                    document.body.style.backgroundRepeat = "no-repeat"; // Evitar que la imagen de fondo se repita

                    username.textContent = storedUsername;


              axios.post('https://server-cards.onrender.com/user', { username: storedUsername })
                .then(function (response) {
                 

                  createLobby();
                })
                .catch(function (error) {
                  //console.log(error);
                });
            } else {
              console.log('No hay nombre de usuario almacenado en localStorage.');
              login.style.display = "block";
            }
          });
          
        
        //botones de formulario log in primero hace get y luego post
        const botonSingin = document.getElementById("loginButton");
        botonSingin.addEventListener("click", function(event){
            event.preventDefault();
 

           // Realizar solicitud GET para obtener los usuarios del servidor
            axios.get('https://server-cards.onrender.com/getusers')
            .then(function (response) {
            // Una vez que se hayan obtenido los usuarios, procede con la solicitud POST
            const formusername = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
            //console.log("user: "+ formusername);
            //console.log("PSWD: " + password);
            //console.log("local: " + storedUsername);
            const userData = {
                username: formusername,
                password: password,
                localStorage: storedUsername
            };
            //console.log(userData);
            
            // Realizar solicitud POST con los datos del usuario
            axios.post('https://server-cards.onrender.com/user', userData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(function (response) {
                //console.log(response.data);
                if(response.data){
                    // Ocultar el div del botón
                    btnDiv.style.display = "none";
                    
                    // Mostrar el div del canvas
                    lobby.style.display = "block";
                    
                   
                    login.style.display = "none";

                    botonlogout.style.display = "block";

                    document.body.style.backgroundImage = "url('../Card_Game/img/insidetavern.png')";
                    document.body.style.backgroundSize = "100% 100%"; // Ajustar el tamaño del fondo para cubrir todo el cuerpo
                    document.body.style.backgroundPosition = "center"; // Centrar la imagen de fondo horizontalmente
                    document.body.style.backgroundRepeat = "no-repeat"; // Evitar que la imagen de fondo se repita
                    
                    localStorage.setItem('username', userData.username);
                    username.textContent = userData.username;

                    
                    //////////////////////GET ENEMY ROW////////////////
                    axios.get('https://server-cards.onrender.com/getEnemies')
                    .then(function (response) {
                    // handle success
                    //console.log(response);
                    //console.log(response.data);

                    createLobby();
                    //enemyRow = response.data;
                    })

                    //////////////////////
                    
                }
                else{
                    window.alert("username or pasword wrong")
                }
            })
            .catch(function (error) {
                //console.log(error);
            });
            })
            .catch(function (error) {
            //console.log(error);
            });

        });



        //boton singup
        const botonSingup = document.getElementById("singupButton");
        botonSingup.addEventListener("click", function(event){
            //console.log("singup");
            event.preventDefault();
        
            // Realizar solicitud GET para obtener los usuarios del servidor
            axios.get('https://server-cards.onrender.com/getusers')
            .then(function (response) {
                // Una vez que se hayan obtenido los usuarios, procede con la solicitud POST
                const formusername = document.getElementById('singupUsername').value;
                const password = document.getElementById('singupPassword').value;
                const email = document.getElementById('singupEmail').value;
                //console.log("user: "+ formusername);
                //console.log("PSWD: " + password);
                const userData = {
                    username: formusername,
                    password: password,
                    email: email
                };
                //console.log(userData);
                
                // Realizar solicitud POST con los datos del usuario
                axios.post('https://server-cards.onrender.com/register', userData, {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                })
                .then(function (response) {
                    console.log(response);
                    if(response.data === 'Usuario ya existe'){
                        window.alert("El usuario que intentas crear ya existe.")
                    }
                    else{
                        window.location.reload();
                        console.log("bien");
                    }
                    
                })
                .catch(function (error) {
                    //console.log(error);
                });
            })
            .catch(function (error) {
                //console.log(error);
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

        document.getElementById("Buttonlogout").addEventListener("click", function() {
            // Eliminar la clave 'username' del localStorage
            localStorage.removeItem('username');

            window.location.reload();
          });
          

       

        // Agregar evento de clic al botón
        toggleButton.addEventListener("click", function() {
            // Ocultar el div del botón
            btnDiv.style.display = "none";
            // Mostrar el div del canvas
            canvasDiv.style.display = "block";

            botonlogout.style.display = "none";

            language.style.display = "none";

            init();

        });
    

    });


}
async function createLobby() {
    const btnDiv = document.getElementById("btn");
    var username = localStorage.getItem('username');
    var usernameElement = document.getElementById('username');
    if (username) {
        usernameElement.textContent =  username;
    } else {
        usernameElement.textContent = ' Unknown';
    }

    // Obtener datos de jugadores del servidor JSON usando Axios
    try {
        const response = await axios.get('https://server-cards.onrender.com/getEnemies');
        const players = response.data;

        var playerList = document.getElementById('playerList');
        playerList.innerHTML = ''; // Limpiar la lista antes de agregar nuevos elementos

        players.forEach(function(player) {
            var li = document.createElement('li');
            li.textContent = player.username;
            // Agregar evento de clic para seleccionar el jugador
            li.addEventListener('click', function() {
                // Lógica para manejar la selección del jugador
                // Cambiar el color del jugador seleccionado
                var selectedPlayers = document.querySelectorAll('.selected');
                selectedPlayers.forEach(function(selectedPlayer) {
                    selectedPlayer.classList.remove('selected');
                });
                li.classList.add('selected');
                btnDiv.style.display = "block";
                // Aquí puedes realizar acciones adicionales al seleccionar el jugador
                enemy = localStorage.setItem('enemy', player.username);
            });
            playerList.appendChild(li);
        });
    } catch (error) {
        console.error("Error al obtener jugadores:", error);
    }
}

function forzarZoom() {
    document.body.style.zoom = "100%";
}



function gameLoop(timeStamp){
    

 window.requestAnimationFrame(gameLoop);

 //Tiempo real de ciclo de ejecucion
 forzarZoom();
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
   
