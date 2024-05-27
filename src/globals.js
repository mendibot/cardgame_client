import { State } from "./Constants.js";

export default {

    game:{},

    action: {},

    cycleRealTime:0,

    //Estado de juego. Inicializamos a INVALIDO
    gameState: State.INVALID,

    //Tiempo de ciclo anterior (miliseconds)
    previousCycleMilliSecons: -1,

    //Tiempo de ciclo de juego real (seconds)
    deltaTime: 0,

    //Tiempo de ciclo objetivo (seconds, constante)
    frameTimeObj: 0,

    mouse:{},

    gameData:{},
    
    playerGames:[],
    username: [],

    battelfield: 0,
    
};