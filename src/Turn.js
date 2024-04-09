import PreparePhase from "./PreparePhase.js";
import {CardStates, Phases} from "./Constants.js";
import Move from "./Move.js";
import Attack from "./Attack.js";
import EventFactory from "./EventFactory.js";
import PlayEvents from "./PlayEvents.js";
import Button from "./Button.js";


export default class Turn{
    constructor(currentTurn, decksArray,gridsArray,player, phases){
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

        this.skipButton         = Button.create(1500, 100,200, 100);

        this.phase = -1;
        this.finished = false;

        
    }
    static create(currentTurn, decksArray, gridsArray, player){

        

        this.deckEvents = decksArray[0];
        this.playableCharactersDeck = decksArray[1];
        this.hands      = decksArray[2];
        this.playingMinion = decksArray[0];
        // console.log(this.hands);
        this.boardMinionDeck = decksArray[6];
        this.startMinionsDeck = decksArray[4];
        this.preparationDeck = decksArray[5];

        this.gridHandCurrentTurn = gridsArray[3]; //en las fases vamos a poner de que + currentTurn //mejor juega con el current turn dentro de la fase
        this.playingGrid = gridsArray[0];
        this.gridPreparation = gridsArray[2];
       
        

        
        //console.log(this.startMinionsDeck[0]);
       // let reinicio = Reinicio.create();
        let preparePhase = new PreparePhase ("Preparation phase", this.hands[currentTurn], this.preparationDeck[currentTurn],  this.gridPreparation[currentTurn]);//this.gridHandCurrentTurn, this.gridPreparationCurrentTurn);
       
        //this.phases.push(preparePhase);
        //let movePhase = Move.create(this.minionDecks[currentTurn], this.tableMinionsDeck[currentTurn]); ///estos luego seria una factoria de phase que se le envia que fase quieres y te lo saca
        //let play_event = PlayEvents.create();
        //let attack = Attack.create(tableMinionsDeck);

        console.log(this.boardMinionDeck[currentTurn].deck);
        let playEvent = new PlayEvents ("Play_Events", this.preparationDeck[currentTurn], this.startMinionsDeck[currentTurn], this.playingGrid[currentTurn]);
        
        let movePhase = new Move ("Move", this.playingGrid[currentTurn],this.startMinionsDeck[currentTurn], this.boardMinionDeck[currentTurn]);
        let attackPhase;

        if (currentTurn === 1){
            attackPhase = new Attack ("Attack", this.playingGrid[currentTurn], this.playingGrid[0], this.startMinionsDeck[currentTurn], this.startMinionsDeck[0])
        }
        else{
            attackPhase = new Attack ("Attack", this.playingGrid[currentTurn], this.playingGrid[1], this.boardMinionDeck[currentTurn], this.boardMinionDeck[1])
        }

        console.log(this.boardMinionDeck[currentTurn]); //porque es uno
        let phases =[/*reinicio*/preparePhase,movePhase, playEvent, attackPhase];
       
        
        return new Turn(currentTurn,decksArray,gridsArray,player, phases);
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
        
        this.hideEnemyCard();
        switch(this.phase){
            case Phases.REINICIO: ///preparacion del turno pero no cuenta fase como tal 
               // this.phases[phase].execute;
               this.resetCards();
               console.log("reinicio");
                this.phase ++; //por ahora haremos secuencial
                break;
                
            case Phases.PREPARATION:
                console.log("prepare");
              done =  this.phases[0/*phase*/].execute(); //// cartas de eventos pasarlos al grid de preparacion de eventos
               if(done ){
                this.resetCards();
                this.phase ++;}
                break;
            
            case Phases.MOVE:
                console.log("move");
                
                done = this.phases[1].execute();
                if(done){
                    this.resetCards();
                this.phase ++;
                }
                
                break;

            case Phases.PLAY_EVENT:
               console.log("play_event");

               done = this.phases[2].execute();
                if(done){
                    this.phase ++;
                }
                break;

            case Phases.ATTACK:

                console.log("attack");
                done = this.phases[3].execute();
                if(done){
                    this.phase = -1;

                    // if (this.currentTurn === 1){
                    //     this.currentTurn = 0;
                    // }
                    // else{
                    //     this.currentTurn = 1;
                    // }
                    
                }
                break;

               

            //case Phases.CHOOSE:
                //ChoosePhase.execute();

            //un counter que cuenta las fases que se han hecho y ha llegar a x cantidad, se cambia de turno y actualiza valores

                

            
        }

        if(this.skipButton.isPressed){
            this.phase++;
            this.resetCards();
            if(this.phase === 4){
                this.finished = true;
                this.phase = 0;
            }
        }

    }
    resetCards(){
        for(let i = 0;i<this.decksArray.length;i++){
            for (let index = 0; index < this.decksArray[i].length; index++) {
                this.decksArray[i][index].setAllCardsNotSelected()
                
            }
            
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