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



export default class Turn{
    constructor(currentTurn, decksArray,gridsArray,player, phases, messages, timers, buttons){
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
    static create(currentTurn, decksArray, gridsArray, player, messages, timers, buttons){

        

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
       
        
        return new Turn(currentTurn,decksArray,gridsArray,player, phases, messages, timers, buttons);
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
               //console.log("reinicio");
               this.phase ++; //se aplica automaticamente
               console.log(this.phase);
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

                this.phase = this.phases[7].execute();

                console.log(this.phase);

                break;

            case Phases.SKIP:

                    this.phase = Phases.SELECT_PHASE;

                    this.deselectButtonAtTheEndOfThePhase();
                    this.resetCardsInPhase();
                    this.phaseCounter--;
                    
                break;
                
            case Phases.PHASE_1:
                console.log(done);
                 done = this.phases[this.phase].execute();
                 console.log(done);
                 console.log("prepare");
                 
                if(done){
                    console.log("ejecutandose");
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase(); //al empezar la fase de select fase que se ejecute esta funcion
                    this.phaseCounter--;
                    this.phase = Phases.SELECT_PHASE;
                }

                console.log(this.phase);

                
                break;
            
            case Phases.PHASE_2:
                
                done = this.phases[this.phase].execute();
                
                if(done){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase();
                    this.phaseCounter--;
                    this.phase = Phases.SELECT_PHASE;
                }
                
                break;

            case Phases.PHASE_3:
            
               done = this.phases[this.phase].execute();
               
                if(done){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase();
                    this.phaseCounter--;
                    this.phase = Phases.SELECT_PHASE;
                }
                break;

            case Phases.PHASE_4:
                
                done = this.phases[this.phase].execute();
               

                if(done){
                    this.resetCardsInPhase();
                    this.deselectButtonAtTheEndOfThePhase();
                    this.phaseCounter--;
                    this.phase = Phases.SELECT_PHASE;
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
                    this.phase ++;
                    this.deselectButtonAtTheEndOfThePhase();
                    this.phaseCounter = 4;
                }

                else {
                    this.phase ++;
                }
                break;                
            
        }

        this.gameOver()
    
        // if (!this.isAnyButtonSelected()){
        //     this.resetCardsInPhase();
        // }

        

        if(this.phase === 6){
            this.finished = true;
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

    selecPhase(){

        let done;

        if(this.buttons[1].state === ButtonStates.SELECTED){
            //console.log("prepare");
            done = this.phases[1].execute();  
        }
        else if(this.buttons[2].state === ButtonStates.SELECTED){
            //console.log("move");
            done = this.phases[2].execute();
        }
        else if(this.buttons[3].state === ButtonStates.SELECTED){
            //console.log("play_event");
            done = this.phases[3].execute();  
        }
        else if(this.buttons[4].state === ButtonStates.SELECTED){
            //console.log("attack");
            done = this.phases[4].execute();
        }

        return done
    }

    isAnyButtonSelected(){

        for (let i = 0; i < this.buttons.length; i++) {
            if(this.buttons[i].state === ButtonStates.SELECTED){
                return true;
            }
        }
        return false
    }


    //////////////  para eleminar textos si no hay ninguna fase seleccionada
    deleteTextInStandBy()
    {
        // console.log(this.buttons[1].state);
        // console.log(this.messages);
        let isSelected = false;

        for (let i = 0 ; i < this.buttons.length; ++i)
        {
            if (this.buttons[i].state === ButtonStates.SELECTED)
            {
                isSelected = true;
            }

    
        }

        // console.log(this.messages);

        if (isSelected === false && this.messages.length > 0)
        {
            for (let i = 0; i < this.messages.length; ++i)
            {
                if (this.messages[i].timing === false)
                {
                    this.messages[i].mode = "OFF"; ///LUEGO EN GAME HACE SPLICE A LOS DE OFF
                }

                if (this.messages[i].timing === true)
                {
                    if (this.timers[0].value === 2)
                    {
                        this.messages[i].mode = "OFF";
                    }
                }
                
            }
            // console.log("pasa el splice");
            // this.messages.splice(0);

        }

    }
   


    /////////////


    deselectButtonAtTheEndOfThePhase(){

        for (let i = 0; i < this.buttons.length; i++) {
            this.buttons[i].state = ButtonStates.NOT_SELECTED;
            
        }
    }

    changeTurn(){

    }
    getTurnHand() {
        return this.hand;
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

    //////////////////create los events y luego ejecuta segun condicion
    /*create event cooldDown() ///ponemos en turno porque al empezar turno es cuando se baja turn of use o esta preparado
    if (event.coolDown > 0)
    {
        event.execute
    } 

    else{
        cardData.setPerpared() ///pasa cardState= PREPARED
    }
    */
   preparationEvents()
   {
    let factory = new EventFactory(this.decksArray);

    let coolDownEvent = factory.createEvent("coolDown", this.preparationDeck);

    coolDownEvent.execute();

   }

   preparationEvents()
   {


    for (let i = 0; i < decPreparedEvents.deck.length; ++i)
    {
        if ( deckPreparedEvents.deck[i].turnOfUse > 0)
        {
            let eventFactory = new eventFactory("cool down", deckPrepared)
           eventCoolDown.execute(deckPrepareEvents.deck[i]);
        }

        else {
            decPreparedEvents.deck[i].state = CardStates.PREPARED;
        }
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
       


    
}