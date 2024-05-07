import globals from "./globals.js";
import Game from "./Game.js";
import { State } from "./Constants.js";
import { cardData1 } from "../fakeDataBase/cardData.js"; //fake dataBase
import { drawCharts } from "../Charts/charts.js";
import axios from 'https://cdn.jsdelivr.net/npm/axios@1.3.5/+esm'; // DESCOMENTA PARA AXIOS



window.onload = onload();

let canvas;
let ctx;
let play;
let enemy;

//let cardData = cardData1; //fake dataBase




let cardData;  //DESCOMENTA PARA AXIOS

///variable play fuera y quita global asi
function init(){
   
    initHTMLelements();

    
    ////////////////////AXIO REAL DATA BASE ////////////////// DESCOMENTA

    axios.get('https://server-cards.onrender.com/cards')
        .then(function (response) {
            // handle success

            cardData = response.data;
            
        })
        .catch(function (error) {
            
        })
        .finally(function () {

            const storedUsername = localStorage.getItem('username');
            const enemy = localStorage.getItem('enemy');
            console.log(storedUsername);
            console.log(enemy);
            console.log(cardData);
            play = Game.create(canvas, ctx, cardData ,enemy,storedUsername);
            play.initGame();
           
            globals.gameState = State.PLAYING;
            window.requestAnimationFrame(gameLoop);
            
        }); //axxios DESCOMENTA
  
      
}




function initHTMLelements(){

    //Canvas, context Screen
    canvas = document.getElementById('gameScreen');
    ctx = canvas.getContext('2d');
    
    //Eliminacion del Anti-Aliasing
    ctx.imageSmoothingEnabled = false;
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
//    const statsButton = document.getElementById("btnStats");
   const stats = document.getElementById("stats");
   const btnBack = document.getElementById("btnBack");
  


        window.addEventListener('load', function() {

           
            
            
            if (storedUsername) {
              // Si hay un nombre de usuario almacenado, puedes realizar la verificación del usuario aquí
              
               
                    // Ocultar el div del botón
                    btnDiv.style.display = "none";
                    
                    // Mostrar el div del canvas
                    lobby.style.display = "block";
                    
                   
                    login.style.display = "none";

                    botonlogout.style.display = "block";

                    statsButton.style.display = "block";

                    document.body.style.backgroundImage = "url('../img/insidetavern.png')";
                    document.body.style.backgroundSize = "100% 100%"; // Ajustar el tamaño del fondo para cubrir todo el cuerpo
                    document.body.style.backgroundPosition = "center"; // Centrar la imagen de fondo horizontalmente
                    document.body.style.backgroundRepeat = "no-repeat"; // Evitar que la imagen de fondo se repita

                    username.textContent = storedUsername;


              axios.post('https://server-cards.onrender.com/user', { username: storedUsername })
                .then(function (response) {
                 

                  createLobby();
                })
                .catch(function (error) {
       
                });
            } else {
              console.log('No hay nombre de usuario almacenado en localStorage.');
              login.style.display = "block";
            }
          });


        //al hacer click del boton stats///////////////////////////////////////////////
        const statsButton = document.getElementById("btnStats");
        statsButton.addEventListener("click", function(event){
            event.preventDefault();
            axios.get('https://server-cards.onrender.com/getGames',{    
                 params: {
                username: storedUsername
            } })

                .then(function (response) {
                    console.log(response.data);
                    globals.playerGames = response.data;
                    google.charts.load('current',{packages:['corechart']});
                    google.charts.setOnLoadCallback(drawCharts);
                    // Llamamos a la función para que cree las partidas y las agregue al div existente:
                    getName();
                   
                        // handle success
                lobby.style.display = "none";
                stats.style.display = "block";
                stats.style.backgroundImage = "url('../img/stats.jpg')";
                btnBack.style.display = "block";
            
                
                console.log(globals.playerGames);
                // Comprobar si hay algún dato almacenado en localStorage
                    
                

                
                })
                .catch(function (error) {
                
                });
 
            



        });

        //////////////////////////////////////////////////////////////////////////////////

        //botones de lenguaje
        const languageLinks = document.querySelectorAll('.languageimg');
    
        languageLinks.forEach(function(link) {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                const language = this.getAttribute('data-lang');
                console.log("Selected language: ", language);
                // Aquí puedes hacer lo que quieras con el valor de "language"
            });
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

            const userData = {
                username: formusername,
                password: password,
                localStorage: storedUsername
            };

            
            // Realizar solicitud POST con los datos del usuario
            axios.post('https://server-cards.onrender.com/user', userData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(function (response) {
              
                if(response.data){
                    // Ocultar el div del botón
                    btnDiv.style.display = "none";
                    
                    // Mostrar el div del canvas
                    lobby.style.display = "block";
                    
                   
                    login.style.display = "none";

                    botonlogout.style.display = "block";

                    statsButton.style.display = "block";

                    document.body.style.backgroundImage = "url('../img/insidetavern.png')";
                    document.body.style.backgroundSize = "100% 100%"; // Ajustar el tamaño del fondo para cubrir todo el cuerpo
                    document.body.style.backgroundPosition = "center"; // Centrar la imagen de fondo horizontalmente
                    document.body.style.backgroundRepeat = "no-repeat"; // Evitar que la imagen de fondo se repita
                    
                    localStorage.setItem('username', userData.username);
                    username.textContent = userData.username;

                    
                    //////////////////////GET ENEMY ROW////////////////
                    axios.get('https://server-cards.onrender.com/getEnemies')
                    .then(function (response) {


                    createLobby();
                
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
           
            event.preventDefault();
        
            // Realizar solicitud GET para obtener los usuarios del servidor
            axios.get('https://server-cards.onrender.com/getusers')
            .then(function (response) {
                // Una vez que se hayan obtenido los usuarios, procede con la solicitud POST
                const formusername = document.getElementById('singupUsername').value;
                const password = document.getElementById('singupPassword').value;
                const email = document.getElementById('singupEmail').value;
                const userData = {
                    username: formusername,
                    password: password,
                    email: email
                };

                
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

            lobby.style.display = "none";

            statsButton.style.display = "none";

            init();

        });
    
        // statsButton.addEventListener("click", function() {
        //     lobby.style.display = "none";
        //     stats.style.display = "block";
        //     stats.style.backgroundImage = "url('../img/stats.jpg')";
        //     btnBack.style.display = "block";

            
        // });

        btnBack.addEventListener("click", function() {

            window.location.reload();
            
            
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
function crearListaPartidas() {
    var listaOrdenada = document.getElementById('games').querySelector('ol');

    for (var i = 0; i < globals.playerGames[0].partidas.length; i++) { // Creamos tres partidas

        var partida = document.createElement('li');
        partida.style.backgroundColor = '#3b2923';
        partida.style.padding = '5px';
        partida.style.marginBottom = '5px';

        var imagenIon = document.createElement('img');
        imagenIon.src = '../img/Avatars/pazos.png';
        imagenIon.alt = 'Imagen de Ion';
        imagenIon.style.borderRadius = '50%';
        imagenIon.style.width = '30px';
        imagenIon.style.height = '30px';

        var spanIon = document.createElement('span');
        spanIon.style.color = 'white';
        let name = getCurrentUsername(globals.playerGames[0].partidas[i].players[0])
       spanIon.textContent = name ;

        var spanVs = document.createElement('span');
        spanVs.style.color = 'white';
        spanVs.textContent = ' vs ';

        var spanLander = document.createElement('span');
        spanLander.style.color = 'white';
        name = getCurrentUsername(globals.playerGames[0].partidas[i].players[1])
        spanLander.textContent = name;

        var imagenLander = document.createElement('img');
        imagenLander.src = '../img/Avatars/lander.png';
        imagenLander.alt = 'Imagen del otro';
        imagenLander.style.borderRadius = '50%';
        imagenLander.style.width = '30px';
        imagenLander.style.height = '30px';

        var spanGanador = document.createElement('span');
        spanGanador.style.color = 'white';
        name = getCurrentUsername(globals.playerGames[0].partidas[i].ganador);
        spanGanador.textContent = 'Winner: ' + name;

        partida.appendChild(imagenIon);
        partida.appendChild(spanIon);
        partida.appendChild(spanVs);
        partida.appendChild(spanLander);
        partida.appendChild(imagenLander);
        partida.appendChild(spanGanador);

        listaOrdenada.appendChild(partida);
    }
}
function getCurrentUsername(id){
    for (let i = 0; i < globals.username.length; i++) {
            if(globals.username[i][0] === id){
                return globals.username[i][1];
            }
        
    }
}

        function getName(id){
                    axios.get('https://server-cards.onrender.com/getids', {

                })
                .then(response => {
                    for (let index = 0; index < response.data.rows.length; index++) {

                            globals.username.push([response.data.rows[index].id,response.data.rows[index].username]);
                            console.log(globals.playerGames);
                    }
                    crearListaPartidas(); 
                    
                })
                .catch(error => {
                    console.error('Error al obtener IDs de usuarios:', error);
                });
        }


function forzarZoom() {
    document.body.style.zoom = "100%";
}

export function getids(name){
    const nombreUsuario = name; // Aquí asigna el nombre de usuario que deseas consultar

 axios.get('https://server-cards.onrender.com/getids', {
    params: {
        username: nombreUsuario
    }
})
.then(response => {
    for (let index = 0; index < response.data.rows.length; index++) {
        
        if(response.data.rows[index].username === name){
            console.log(response.data.rows[index].id);
            globals.gameData.players.push(response.data.rows[index].id) ;

            return true;

        }
        
    }
      // Aquí puedes manejar la respuesta del servidor que contiene los IDs de los usuarios
})
.catch(error => {
    console.error('Error al obtener IDs de usuarios:', error);
});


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
 

 globals.cycleRealTime += elapsedCycleSeconds;

 if (globals.cycleRealTime >= globals.frameTimeObj){

     //Update the game logic. gameLogic.js
     play.updateGame();
    

     //Perform the drawing operation. gameRender.js
     play.renderGame();
     
     //Corregimos los excesos de tiempo
     //globals.deltaTime -= globals.frameTimeObj;
     globals.deltaTime = 0;
    

     globals.cycleRealTime -= globals.frameTimeObj;
     globals.deltaTime = 0;
     
 }


 


}

