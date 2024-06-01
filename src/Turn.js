import PreparePhase from "./Phases/PreparePhase.js";
import {CardStates, Phases, ButtonStates, State, CellStates, Battlefield} from "./Constants.js";
import Move from "./Phases/Move.js";
import Attack from "./Phases/Attack.js";
import PlayEvents from "./Phases/PlayEvents.js";
import StealCard from "./Phases/StealCard.js";
import globals from "./globals.js";
import Restart from "./Phases/Restart.js";
import DiscardPhase from "./Phases/discardPhase.js";
import SelectPhase from "./Phases/SelectPhase.js";
import axios from 'https://cdn.jsdelivr.net/npm/axios@1.3.5/+esm';
import Particles from "./Particles/Particles.js"
import Timer from "./Time/Timer.js";




export default class Turn{
    constructor(currentTurn, decksArray,gridsArray,player, phases, messages, timer, buttons, jugadores, otherTurn,particles, assets, timerBattlefield, camara){
        this.currentTurn        = currentTurn;
        this.decksArray         = decksArray;
        this.gridsArray         = gridsArray;
        this.player             = player;
        this.phases             = phases;
        
        this.deckEvents         = []; //se puede this.decksArray [1] aqui ???
        this.playableCharactersDeck = [];
        this.hands              = [];
        this.minionDecks        = [];
        this.tableMinionsDeck   = [];
        this.preparationDeck    = [];

        this.timerBattlefield   = timerBattlefield;
        console.log(this.timerBattlefield);
        this.jugadores          = jugadores;


        this.gridsHand          = [];
        this.gridPreparation    = [];
        this.playingGrid        = [];
        this.boardMinionDeck    = [];
        this.startMinionsDeck   = [];

        this.buttons            = buttons;

        this.phase = -3;
        this.finished = false;
        this.messages = messages;
        this.temporalMessages = messages.temporalMessages;
        this.timer = timer;
        this.phaseCounter = 3;
        this.battlefieldAppear = 0;

        this.otherTurn = otherTurn;

        this.particles = particles;

        this.assets = assets;
        this.camara = camara;

        
    }
    static create(currentTurn, decksArray, gridsArray, player, messages, timer, buttons, jugadores,particle, assets, timerBattlefield, camara){

        

        this.deckEvents             = decksArray[0];
       
        
        this.currentTurn            = currentTurn;
        this.playableCharactersDeck = decksArray[1];
        this.hands                  = decksArray[2];
        this.playingMinion          = decksArray[0];
        this.boardMinionDeck = decksArray[6];
        this.startMinionsDeck = decksArray[4];
        this.preparationDeck = decksArray[5];

        this.gridHand = gridsArray[3]; //en las fases vamos a poner de que + currentTurn //mejor juega con el current turn dentro de la fase
        this.playingGrid = gridsArray[0];
        this.gridPreparation = gridsArray[2];
        this.josephGrid = gridsArray[5];

        this.messages = messages;
        this.temporalMessages = messages.temporalMessages;
        this.timer = timer;

        this.buttons = buttons;

        let otherTurn = this.getOtherTurn(currentTurn);

        
        let restart = new Restart ("Restart", decksArray, gridsArray, currentTurn, otherTurn);
        let preparePhase = new PreparePhase ("Preparation phase", this.hands[currentTurn], this.preparationDeck[currentTurn],  this.gridPreparation[currentTurn], this.messages, assets);//this.gridHandCurrentTurn, this.gridPreparationCurrentTurn);
       
       
        let playEvent = new PlayEvents ("Play_Events", this.preparationDeck[currentTurn], this.boardMinionDeck[currentTurn], gridsArray , this.messages, currentTurn, decksArray, this.hands[currentTurn], this.josephGrid, otherTurn, this.boardMinionDeck[otherTurn], assets,camara);
        
        let movePhase = new Move ("Move", this.playingGrid[currentTurn],this.startMinionsDeck[currentTurn], this.boardMinionDeck[currentTurn], this.messages, assets);
        let attackPhase;

        if (currentTurn === 1){
            attackPhase = new Attack ("Attack", this.playingGrid[currentTurn], this.playingGrid[0], this.boardMinionDeck[currentTurn], this.boardMinionDeck[0], this.messages, this.timer,this.buttons, this.deckEvents,particle, assets,camara)
        }
        else{
            attackPhase = new Attack ("Attack", this.playingGrid[currentTurn], this.playingGrid[1], this.boardMinionDeck[currentTurn], this.boardMinionDeck[1], this.messages,  this.timer,this.buttons, this.deckEvents,particle, assets,camara)
        }
        let discardPhase = new DiscardPhase ("Discard", this.hands[currentTurn], this.deckEvents, this.messages);

        let stealPhase = new StealCard("Steal",this.deckEvents,this.hands[currentTurn],this.gridHand[currentTurn]);


        let selectPhase = new SelectPhase("Select Phase", this.phases, this.buttons[0], this.messages);


        ////////////////////////////////////////////////FASES////////////////////////////////////////////////////

        let phases =[restart, preparePhase,movePhase, playEvent, attackPhase,stealPhase, discardPhase, selectPhase];

        /////////////////////////////////////////////////////////////////////////////////////////////////////////
       
        
        return new Turn(currentTurn,decksArray,gridsArray,player, phases, messages, timer, buttons, jugadores, otherTurn,particle, assets, timerBattlefield, camara);
    }
    


    updateTurn(){

        let done = false;
        
        this.hideEnemyCard();

        this.messages.updatePhaseTexts(this.phase);
        this.messages.updateTemporalTexts();
        this.ParticlesOfCharacter()
        
        
        
        switch(this.phase){
            case Phases.REINICIO: ///preparacion del turno pero no cuenta fase como tal 
               this.phases[0].execute();
               this.resetCardsInPhase();
               this.minionsplaying();
               this.phase++; //se aplica automaticamente
                break;

            case Phases.PHASE_STEAL_CARD:
                
                done = this.phases[5].execute();
                if(done){
                    this.resetCardsInPhase();
                    this.phase = Phases.SELECT_PHASE; //se aplica automaticamente
                    this.deselectButtonAtTheEndOfThePhase()
                }

                break;

            case Phases.SELECT_PHASE: ///selecciona aqui la fase
                console.log(this.decksArray);
                this.Battlefield_Waiter();
                this.phase = this.phases[7].execute();
                break;

            case Phases.SKIP:

                    this.phase = Phases.SELECT_PHASE;
                    console.log("skip");
                    this.deselectButtonAtTheEndOfThePhase();
                    this.resetCardsInPhase();
                    this.phaseCounter--;
                    globals.gameData.phases[0].count++;
                    
                break;
                
            case Phases.PHASE_1:

                 done = this.phases[this.phase].execute();
 
                
                 
                if(done){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase(); //al empezar la fase de select fase que se ejecute esta funcion
                    this.phaseCounter--;
                    this.goToSelectPhase(this.phase);
                    globals.gameData.phases[1].count++;
                }

                else {
                    
                    this.goToSelectPhase(this.phase);
                    
                }

                

                
                break;
            
            case Phases.PHASE_2:
                
                done = this.phases[this.phase].execute();
                
                if(done){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase();
                    this.phaseCounter--;
                    this.goToSelectPhase(this.phase);
                    globals.gameData.phases[2].count++;
                }

                else {
                    this.goToSelectPhase(this.phase);
                }
                
                break;

            case Phases.PHASE_3:
            
               done = this.phases[this.phase].execute();
               
                if(done){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase();
                    this.phaseCounter--;
                    this.goToSelectPhase(this.phase);
                    globals.gameData.phases[3].count++;
                }
                else {
                    this.goToSelectPhase(this.phase);  
                }

                break;

            case Phases.PHASE_4:
                
                done = this.phases[this.phase].execute();
               

                if(done === true){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase();
                    this.phaseCounter--;
                    this.goToSelectPhase(this.phase);
                    console.log("done attack");
                    globals.gameData.phases[4].count++;
                }
                else if(done === -1) {
                    this.resetCardsInPhase();
                    console.log("Not done");
                }

                else {
                    this.goToSelectPhase(this.phase);
                }
                break;


            case Phases.PHASE_DISCARD:

                done = this.phases[6].execute();
                
                
                if(done){
                    this.resetCardsInPhase();
                    globals.gameData.turnsCount++;
                    this.deselectButtonAtTheEndOfThePhase();
                    this.healMinions();
                    this.timer.update();
                    console.log(this.timer.value);
                    if (this.timer.value === 1){
                        this.timer.value = 2;
                        globals.gameState = State.END_TURN;
                    } 
                }
        }

        this.gameOver()
    
        

        if (this.phaseCounter === 0 && this.phase != 6 && this.phase != 7) //antes de terminar el turno cuando no quedan fases , se ejecuta simpre el discard card
        {
            this.phase = Phases.PHASE_DISCARD;
        }

        

        if(this.phase === 7){ ///despues del discard card , se procede al cambio de turno y reinicio

            this.finished = true;
            this.phaseCounter = 3;
            this.phase = -3;
            this.resetCardsAtEnd();
        }

    }

    postActivate()
    {
        const partida = {
            players: globals.gameData.players,
            cantidad_de_turnos: globals.gameData.turnsCount,
            fases: globals.gameData.phases,
            "ataques": globals.gameData.ataques,
            cantidad_de_eventos: globals.gameData.eventCounts,
            ganador: globals.gameData.winner,
            fecha: globals.gameData.date
          };

        axios.post('https://server-cards.onrender.com/PostGame', partida)
        .then(function(response) {
            console.log(response);
        })
        .catch(function (error) {
        
        });
    }

    gameOver(){

        if (this.decksArray[4][this.getOtherTurn()].deck.length === 0 && this.decksArray[6][this.getOtherTurn()].deck.length === 0){
            
            
            this.postActivate();
            globals.gameState = State.GAMEOVER;


        }       
    }

    resetCardsInPhase(){
        for(let i = 0;i<this.decksArray.length;i++){
            for (let j = 0; j < this.decksArray[i].length; j++) {
                this.decksArray[i][j].setAllCardsNotSelectedInPhase()   
            }
        }
    }

    resetCardsAtEnd(){
        for(let i = 0;i<this.decksArray.length;i++){
            for (let j = 0; j < this.decksArray[i].length; j++) {
                this.decksArray[i][j].setAllCardsNotSelectedEndOfTurn()   
            }
        }
    }


    isAnyButtonSelected(){

        for (let i = 0; i < this.buttons[0].length; i++) {
            if(this.buttons[0][i].state === ButtonStates.SELECTED){
                return true;
            }
        }
        return false
    }

    
   
    minionsplaying(){

        let minionsboard = this.decksArray[6][this.currentTurn];
        let minionsstarting = this.decksArray[4][this.currentTurn];
        let minionsNeed = 0;
        let minionsdeck = this.decksArray[3][this.currentTurn];

        if(minionsboard.deck.length + minionsstarting.deck.length < 3){
            
             minionsNeed = 3 - (minionsboard.deck.length + minionsstarting.deck.length);

        for (let index = 0; index < minionsNeed; index++) {

            let cell = this.gridsArray[1][this.currentTurn].getEmptyCell();
            let card;
           
            if(minionsdeck.deck.length > 0){
                 card = minionsdeck.getRandomCard();

                 let josephGrid = this.gridsArray[5];
            
                if(josephGrid[this.currentTurn].isAnyCellOccupied())
                    {
                        card.hp = 2;
                    }

            minionsstarting.deck.push(card);

            let index = minionsdeck.deck.indexOf(card);
            minionsdeck.deck.splice(index,1);
         
            
            this.setParentDeck(card, minionsstarting);

            card.xPos = cell.xPos;
            card.yPos = cell.yPos;
            card.xSize = cell.xSize;
            card.ySize = cell.ySize;
            cell.state = CellStates.OCCUPIED;
            }
          }   
        }
        

    }


    deselectButtonAtTheEndOfThePhase(){

        for (let i = 0; i < this.buttons[0].length; i++) {
            this.buttons[0][i].state = ButtonStates.NOT_SELECTED;
            
        }
    }



    getTurnMinions() {
        return this.minions;
    }

    static getOtherTurn(currentTurn){
        let other;
        if (currentTurn === 0){
            other = 1;
        }
        else{
            other = 0;
        }
        return other;
    }


    getOtherTurn(){
        let other;
        if (this.currentTurn === 0){
            other = 1;
        }
        else{
            other = 0;
        }
        return other;
    }



    healMinions(){

    let other = this.getOtherTurn();
    let josephGrid = this.gridsArray[5];

        if(!josephGrid[this.currentTurn].isAnyCellOccupied()){
            for (let index = 0; index < this.decksArray[6][other].deck.length; index++) {
        
                this.decksArray[6][other].deck[index].hp = this.decksArray[6][other].deck[index].modifiedBaseHp ;
                this.decksArray[6][other].deck[index].damageRecived = 0; 
            }
        }
        
    }
   

hideEnemyCard(){
    if(this.currentTurn === 0){
        
        for(let i =  0; i < this.decksArray[2].length;i++){
            
            for (let index = 0; index < this.decksArray[2][1].deck.length; index++) {
                
                this.decksArray[2][1].deck[index].zoomState = CardStates.HIDDEN;

            }
            
            
        }
    }
    else{
        for(let i =  0; i < this.decksArray[2].length;i++){
            
            for (let index = 0; index < this.decksArray[2][0].deck.length; index++) {
                
                this.decksArray[2][0].deck[index].zoomState = CardStates.HIDDEN;

            }
            
            
        }
    }
}


goToSelectPhase(phase) ////pasara a la fase de seleccionarPhase siempre que deselecciones el boton de la fase actual
{
    if (this.buttons[0][phase].state === ButtonStates.NOT_SELECTED)
            {
                
                this.phase = Phases.SELECT_PHASE;
            }

}
setParentDeck(card,objectDeck)
{
    card.parentDeck = objectDeck; 
                                               
}

ParticlesOfCharacter(){
    let x = this.decksArray[1][0].deck[this.currentTurn].xPos + 75
    let y = this.decksArray[1][0].deck[this.currentTurn].yPos + 35
    Particles.initExplosion(x,y,this.particles)
}

Battlefield_Waiter(){
    if (this.timerBattlefield.value < -60 && this.timerBattlefield.value > -120 && this.battlefieldAppear === 0) {
                    
        globals.battelfield = Battlefield.WAITER_OZANTUS;    
        globals.gameState = State.BATTLEFIELD;
        this.battlefieldAppear ++;    
    }
    if (this.timerBattlefield.value < -300 && this.timerBattlefield.value > -370 && this.battlefieldAppear === 1) {
        
        globals.battelfield = Battlefield.WAITER_AITOSTUS;
        globals.gameState = State.BATTLEFIELD;
        this.battlefieldAppear++;   
    }

    if (this.timerBattlefield.value < -490 && this.timerBattlefield.value > -550 && this.battlefieldAppear === 2) {
        
        globals.battelfield = Battlefield.WAITER_PAZUS;
        globals.gameState = State.BATTLEFIELD;
        this.battlefieldAppear++; 
    }

    if (this.timerBattlefield.value < -700 && this.timerBattlefield.value > -770 && this.battlefieldAppear === 3) {
        
        globals.battelfield = Battlefield.WAITER_ALDAKUS;
        globals.gameState = State.BATTLEFIELD;
        this.battlefieldAppear++; 
    }
}
          
}