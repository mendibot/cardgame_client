import PreparePhase from "./PreparePhase.js";
import {CardStates, Phases, ButtonStates} from "./Constants.js";
import Move from "./Move.js";
import Attack from "./Attack.js";
import EventFactory from "./EventFactory.js";
import PlayEvents from "./PlayEvents.js";
import Button from "./Button.js";


export default class Turn{
    constructor(currentTurn, decksArray,gridsArray,player, phases, messages, timers){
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

        this.buttons            =  [Button.create(1500, 175, 100, 50, "SKIP"),
                                    Button.create(1500, 250, 100, 50, "PREPARE EVENT"),
                                    Button.create(1500, 325, 100, 50, "MOVE"),
                                    Button.create(1500, 400, 100, 50, "PALY EVENT"),
                                    Button.create(1500, 475, 100, 50, "ATTACK")];

        this.phase = -1;
        this.finished = false;
        console.log(messages);
        this.messages = messages;
        console.log(this.messages);
        this.timers = timers;

        
    }
    static create(currentTurn, decksArray, gridsArray, player, messages, timers){

        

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

        this.messages = messages;
        this.timers = timers;

        
       
        

        
        //console.log(this.startMinionsDeck[0]);
       // let reinicio = Reinicio.create();
        let preparePhase = new PreparePhase ("Preparation phase", this.hands[currentTurn], this.preparationDeck[currentTurn],  this.gridPreparation[currentTurn], this.messages);//this.gridHandCurrentTurn, this.gridPreparationCurrentTurn);
       
        //this.phases.push(preparePhase);
        //let movePhase = Move.create(this.minionDecks[currentTurn], this.tableMinionsDeck[currentTurn]); ///estos luego seria una factoria de phase que se le envia que fase quieres y te lo saca
        //let play_event = PlayEvents.create();
        //let attack = Attack.create(tableMinionsDeck);

        //console.log(this.boardMinionDeck[currentTurn].deck);
        let playEvent = new PlayEvents ("Play_Events", this.preparationDeck[currentTurn], this.boardMinionDeck[currentTurn], this.playingGrid[currentTurn], this.messages);
        
        let movePhase = new Move ("Move", this.playingGrid[currentTurn],this.startMinionsDeck[currentTurn], this.boardMinionDeck[currentTurn], this.messages);
        let attackPhase;

        if (currentTurn === 1){
            attackPhase = new Attack ("Attack", this.playingGrid[currentTurn], this.playingGrid[0], this.boardMinionDeck[currentTurn], this.boardMinionDeck[0], this.messages, this.timers)
        }
        else{
            attackPhase = new Attack ("Attack", this.playingGrid[currentTurn], this.playingGrid[1], this.boardMinionDeck[currentTurn], this.boardMinionDeck[1], this.messages, this.timers)
        }

        console.log(this.boardMinionDeck[currentTurn]); //porque es uno
        let phases =[/*reinicio*/preparePhase,movePhase, playEvent, attackPhase];
       
        
        return new Turn(currentTurn,decksArray,gridsArray,player, phases, messages, timers);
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

        //this.deleteTextInStandBy();
        
        this.hideEnemyCard();
        switch(this.phase){
            case Phases.REINICIO: ///preparacion del turno pero no cuenta fase como tal 
               // this.phases[phase].execute;
               this.resetCards();
               console.log("reinicio");
                this.phase ++; //por ahora haremos secuencial
                break;
                
            case Phases.PHASE_1:
                
                done = this.selecPhase();
                if(done){
                    this.resetCards();
                    this.phase ++;
                    this.deselectButton();
                }
                break;
            
            case Phases.PHASE_2:
                
                done = this.selecPhase();
                if(done){
                    this.resetCards();
                    this.phase ++;
                    this.deselectButton();
                }
                
                break;

            case Phases.PHASE_3:
            
               done = this.selecPhase();
                if(done){
                    this.resetCards();
                    this.phase ++;
                    this.deselectButton();
                }
                break;

            case Phases.PHASE_4:
                
                done = this.selecPhase();
                if(done){
                    this.resetCards();
                    this.phase ++;
                    this.deselectButton();
                }
                break;

               

            //case Phases.CHOOSE:
                //ChoosePhase.execute();

            //un counter que cuenta las fases que se han hecho y ha llegar a x cantidad, se cambia de turno y actualiza valores

                

            
        }

        if(this.buttons[0].isPressed){
            this.deselectButton();
            this.phase++;
            this.resetCards();
        }

        if(this.phase === 4){
            this.finished = true;
            this.phase = 0;
        }

    }
    resetCards(){
        for(let i = 0;i<this.decksArray.length;i++){
            for (let index = 0; index < this.decksArray[i].length; index++) {
                this.decksArray[i][index].setAllCardsNotSelected()
                
            }
            
           }
    }

    selecPhase(){

        let done;

        if(this.buttons[1].state === ButtonStates.SELECTED){
            console.log("prepare");
            done = this.phases[0].execute();  
        }
        if(this.buttons[2].state === ButtonStates.SELECTED){
            console.log("move");
            done = this.phases[1].execute();
        }
        if(this.buttons[3].state === ButtonStates.SELECTED){
            console.log("play_event");
            done = this.phases[2].execute();  
        }
        if(this.buttons[4].state === ButtonStates.SELECTED){
            console.log("attack");
            done = this.phases[3].execute();
        }

        return done
    }


    //////////////  para eleminar textos si no hay ninguna fase seleccionada
    deleteTextInStandBy()
    {
        console.log(this.buttons[1].state);
        console.log(this.messages);
        let isSelected = false;

        for (let i = 0 ; i < this.buttons.length; ++i)
        {
            if (this.buttons[i].state === ButtonStates.SELECTED)
            {
                isSelected = true;
            }

    
        }

        console.log(this.messages);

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
                    if (this.timers[0].value === 10)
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


    deselectButton(){
        this.buttons[0].state = ButtonStates.NOT_SELECTED; //skijp
        this.buttons[1].state = ButtonStates.NOT_SELECTED; //prepare event
        this.buttons[2].state = ButtonStates.NOT_SELECTED; //mobe
        this.buttons[3].state = ButtonStates.NOT_SELECTED; //play event
        this.buttons[4].state = ButtonStates.NOT_SELECTED; //attack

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