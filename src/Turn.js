import PreparePhase from "./PreparePhase.js";
import {CardStates, Phases, ButtonStates, State} from "./Constants.js";
import Move from "./Move.js";
import Attack from "./Attack.js";
import EventFactory from "./EventFactory.js";
import PlayEvents from "./PlayEvents.js";
import Button from "./Button.js";
import StealCard from "./StealCard.js";
import Game from "./Game.js";
import globals from "./globals.js";
import Restart from "./Restart.js";
import DiscardPhase from "./discardPhase.js";
import SelectPhase from "./SelectPhase.js";
import MessagePhases from "./MessagePhases.js";



export default class Turn{
    constructor(currentTurn, decksArray,gridsArray,player, phases, messages, timers, buttons, jugadores){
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

        this.countDownTexts     = -1;
        this.jugadores          = jugadores;


        this.gridsHand          = [];
        this.gridPreparation    = [];
        this.playingGrid        = [];
        this.boardMinionDeck    = [];
        this.startMinionsDeck   = [];

        this.buttons            = buttons;

        this.phase = -3;
        this.finished = false;
        // console.lsog(messages);
        this.messages = messages;
        // console.log(this.messages);
        this.timers = timers;
        this.phaseCounter = 4;

        
    }
    static create(currentTurn, decksArray, gridsArray, player, messages, timers, buttons, jugadores){

        

        this.deckEvents             = decksArray[0];
        this.playableCharactersDeck = decksArray[1];
        this.hands                  = decksArray[2];
        this.playingMinion          = decksArray[0];
        // console.log(this.hands);
        this.boardMinionDeck = decksArray[6];
        this.startMinionsDeck = decksArray[4];
        this.preparationDeck = decksArray[5];

        this.gridHand = gridsArray[3]; //en las fases vamos a poner de que + currentTurn //mejor juega con el current turn dentro de la fase
        this.playingGrid = gridsArray[0];
        this.gridPreparation = gridsArray[2];

        this.messages = messages;
        this.timers = timers;

        this.buttons = buttons;

        
        // console.log(this.deckEvents);
       
        
        let restart = new Restart ("Restart", decksArray, currentTurn);
        let preparePhase = new PreparePhase ("Preparation phase", this.hands[currentTurn], this.preparationDeck[currentTurn],  this.gridPreparation[currentTurn], this.messages);//this.gridHandCurrentTurn, this.gridPreparationCurrentTurn);
       
       
        let playEvent = new PlayEvents ("Play_Events", this.preparationDeck[currentTurn], this.boardMinionDeck[currentTurn], this.playingGrid[currentTurn], this.messages);
        
        let movePhase = new Move ("Move", this.playingGrid[currentTurn],this.startMinionsDeck[currentTurn], this.boardMinionDeck[currentTurn], this.messages);
        let attackPhase;

        if (currentTurn === 1){
            attackPhase = new Attack ("Attack", this.playingGrid[currentTurn], this.playingGrid[0], this.boardMinionDeck[currentTurn], this.boardMinionDeck[0], this.messages, this.timers)
        }
        else{
            attackPhase = new Attack ("Attack", this.playingGrid[currentTurn], this.playingGrid[1], this.boardMinionDeck[currentTurn], this.boardMinionDeck[1], this.messages, this.timers)
        }
        let discardPhase = new DiscardPhase ("Discard", this.hands[currentTurn], this.deckEvents, this.messages);

        let stealPhase = new StealCard("Steal",this.deckEvents,this.hands[currentTurn],this.gridHand[currentTurn]);


        let selectPhase = new SelectPhase("Select Phase", this.phases, this.buttons, this.messages);

        ////////////////////////////////////////////////FASES////////////////////////////////////////////////////

        let phases =[restart, preparePhase,movePhase, playEvent, attackPhase,stealPhase, discardPhase, selectPhase];

        /////////////////////////////////////////////////////////////////////////////////////////////////////////
       
        
        return new Turn(currentTurn,decksArray,gridsArray,player, phases, messages, timers, buttons, jugadores);
    }
    
    nextPhase(){

    }

    //init()
   // {
       // for (temporalEvents) ////////////eventos temporales
       // {
       //     temporalEvents[i].execute;
        //}
    //}



    updateTurn(){

        let done = false;

        let phase; ///el resultado que da al coger el boton seleccionado

        //this.deleteTextInStandBy();
        
        this.hideEnemyCard();

        
        switch(this.phase){
            case Phases.REINICIO: ///preparacion del turno pero no cuenta fase como tal 
               this.phases[0].execute();
               this.resetCardsInPhase();
               this.minionsplaying();
               //console.log("reinicio");
               this.phase ++; //se aplica automaticamente
          
                break;

            case Phases.PHASE_STEAL_CARD:
                //console.log("steal");
                done = this.phases[5].execute();
                if(done){
                    this.resetCardsInPhase();
                    this.phase ++; //se aplica automaticamente
                    this.deselectButtonAtTheEndOfThePhase()
                }
                else{
                    // console.log("not done");
                   
                }
                break;

            case Phases.SELECT_PHASE: ///selecciona aqui la fase
                console.log("select phase");

                for (let i = 0; i < this.messages.length; ++i)
                {
                if (this.messages[i].timing === false)
                {
                    let index = this.messages.indexOf(this.messages[i]);
                    this.messages.splice(index,1);

                }
                }

                this.phase = this.phases[7].execute();



                break;

            case Phases.SKIP:

                    this.phase = Phases.SELECT_PHASE;

                    this.deselectButtonAtTheEndOfThePhase();
                    this.resetCardsInPhase();
                    this.phaseCounter--;
                    
                break;
                
            case Phases.PHASE_1:

                 done = this.phases[this.phase].execute();
 
                 console.log("prepare");
                 
                if(done){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase(); //al empezar la fase de select fase que se ejecute esta funcion
                    this.phaseCounter--;
                    this.goToSelectPhase(this.phase);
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
                }

                else {
                    this.goToSelectPhase(this.phase);  
                }

                break;

            case Phases.PHASE_4:
                
                done = this.phases[this.phase].execute();
               

                if(done){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase();
                    this.phaseCounter--;
                    console.log(this.messages)
                    this.goToSelectPhase(this.phase);
                }

                else {
                    this.goToSelectPhase(this.phase);
                }
                break;

            case Phases.SKIP:
                this.deselectButtonAtTheEndOfThePhase();
                
                this.resetCardsInPhase();

                this.phaseCounter--;
                this.phase = Phases.SELECT_PHASE;   

                ///aqui basicamente que this.phase +++ y this.phaseCounter -- y al termianr pasa a selectPhase o si this.phases es maxima, a discard Card phase

                break;


            case Phases.PHASE_DISCARD:

                done = this.phases[6].execute();
                //console.log(done);
                
                if(done){
                    this.resetCardsInPhase();
                    this.messages.splice(0);
                    this.phase ++;
                    this.deselectButtonAtTheEndOfThePhase();
                    //this.phaseCounter = 4;
                    this.healMinions();
                }

                else {
                    //this.phase ++;
                }
                break;



                
            case Phases.FINAL_TURN:
                {

                    if (this.countDownTexts === -1)
                    {
                        if (this.messages.length === 0)
                    {
                        this.messages.splice(0);
                        this.countDownTexts ++;
                    }

                    if (this.messages.length > 0)
                    {
                        for (let i = 0; i < this.messages.length; ++i)
                        {
                            if (this.messages[i].timingToAttack === false)
                            {
                                index = this.messages.indexOf(this.messages[i]);
                                this.messages.splice(index, 1);

                            }

                        }
                
                
                   
                    //this.countdownTexts ++;
                
                     }

                    }

                    let otherTurn = this.getOtherTurn()
                    let otherplayer = this.jugadores[otherTurn];

                    let texto = MessagePhases.create("END OF THE TURN. NOW IS TURN FOR PLAYER: " + otherplayer);

                    if (this.countDownTexts === 0)
                    {

                        texto.timingTurnChange = true;
    
                        texto.cutInHalf(35); ///si el texto es muy largo corta por la mitad
            
                        this.messages.push(texto);

                        this.countDownTexts ++;

                    }
                    console.log(this.timers[1].value);
                 
                    if (this.timers[1].value  === 3)
                    {
                        texto.timingTurnChange = false;
                        this.timers[1].value = 0;
                        this.phase ++;
                        texto.mode = "OFF";
                        this.countDownTexts = -1;
                        
                        
                    }
                   
                }

                
            
        }

        this.gameOver()
    
        

        if (this.phaseCounter === 0 && this.phase != 6 && this.phase != 7) //antes de terminar el turno cuando no quedan fases , se ejecuta simpre el discard card
        {
            this.phase = Phases.PHASE_DISCARD;
        }

        

        if(this.phase === 7 && this.phaseCounter === 0){ ///despues del discard card , se procede al cambio de turno y reinicio
            console.log("es el final");
            this.finished = true;
            this.phaseCounter = 4;
            this.phase = -3;
            this.resetCardsAtEnd();
        }

    }

    gameOver(){

        // console.log();

        if (this.decksArray[4][this.getOtherTurn()].deck.length === 0 && this.decksArray[6][this.getOtherTurn()].deck.length === 0){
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

        for (let i = 0; i < this.buttons.length; i++) {
            if(this.buttons[i].state === ButtonStates.SELECTED){
                return true;
            }
        }
        return false
    }

    
   
    minionsplaying(){
        console.log("reponiendo minions");

        let minionsboard = this.decksArray[6][this.currentTurn];
        let minionsstarting = this.decksArray[4][this.currentTurn];
        let minionsNeed = 0;
        let minionsdeck = this.decksArray[3][this.currentTurn];
        console.log("minions en juego: " + minionsboard.deck.length + minionsstarting.deck.length);
        console.dir(this.decksArray[4]);

        if(minionsboard.deck.length + minionsstarting.deck.length < 3){
            
             minionsNeed = 3 - minionsboard.deck.length + minionsstarting.deck.length;
        }

        for (let index = 0; index < minionsNeed; index++) {

            let cell = this.gridsArray[1][this.currentTurn].getEmptyCell();
            let card;
            console.log(minionsdeck.deck.length);
            if(minionsdeck.deck.length > 0){
                 card = minionsdeck.getRandomCard();
            
            

            minionsstarting.deck.push(card);

            let index = minionsdeck.deck.indexOf(card);
            minionsdeck.deck.splice(index,1);
            console.log("card: " + card);
         
            
            this.setParentDeck(card, minionsstarting);

            card.xPos = cell.xPos;
            card.yPos = cell.yPos;
            card.xSize = cell.xSize;
            card.ySize = cell.ySize;
        }
            
        }
        console.log("starting minions after: " + minionsstarting);
        

    }


    deselectButtonAtTheEndOfThePhase(){

        for (let i = 0; i < this.buttons.length; i++) {
            this.buttons[i].state = ButtonStates.NOT_SELECTED;
            
        }
    }



    getTurnMinions() {
        return this.minions;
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


       
        for (let index = 0; index < this.decksArray[6][other].deck.length; index++) {
        
            this.decksArray[6][other].deck[index].hp += this.decksArray[6][other].deck[index].damageRecived;
            this.decksArray[6][other].deck[index].damageRecived = 0; 
            
        }
    }
   

hideEnemyCard(){
    if(this.currentTurn === 0){
        
        for(let i =  0; i < this.decksArray[2].length;i++){
            
            for (let index = 0; index < this.decksArray[2][1].deck.length; index++) {
                
                this.decksArray[2][1].deck[index].zoomState = CardStates.HIDDEN;
                //console.log(this.decksArray[2][i].deck[index]);
            }
            
            
        }
    }
    else{
        for(let i =  0; i < this.decksArray[2].length;i++){
            
            for (let index = 0; index < this.decksArray[2][0].deck.length; index++) {
                
                this.decksArray[2][0].deck[index].zoomState = CardStates.HIDDEN;
                //console.log(this.decksArray[2][i].deck[index]);
            }
            
            
        }
    }
}


goToSelectPhase(phase) ////pasara a la fase de seleccionarPhase siempre que deselecciones el boton de la fase actual
{
    if (this.buttons[phase].state === ButtonStates.NOT_SELECTED)
            {
                for (let i = 0; i < this.messages.length; ++i)
                {
                    this.messages[i].mode = "OFF";
                }
                
                this.phase = Phases.SELECT_PHASE;
            }

}
setParentDeck(card,objectDeck)
{
    card.parentDeck = objectDeck; 
                                               
}
       


    
}