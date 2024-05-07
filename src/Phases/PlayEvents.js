import { CardStates, EffectId, PlayEventsPhases } from "../Constants.js";
import Phase from "./Phase.js"
import MessagePhases from "../Messages/MessagePhases.js";
import EventFactory from "../Events/EventFactory.js";
export default class PlayEvents extends Phase {
    constructor(name, /*actionsAllowed,*/ preparationDeck, boardDeckCurrent, gridArray, messages, current, decksArray, hand, gridJoseph, otherPlayer, boardDeckFoe) {
        super(name /*actionsAllowed*/);
        this.decksArray = decksArray;
        this.gridArray = gridArray;
        console.log(this.gridArray);
        this.hand = hand; ///current player hand
        this.gridJoseph = gridJoseph;
        // this.gridBoard = gridArray[0][current];
        // this.enemiGridBoard = gridArray[0][otherPlayer];
        // this.allGridBoard = gridArray[0];
        this.boardDeckCurrent = boardDeckCurrent;
        this.preparationDeck = preparationDeck;
        this.messages = messages;
        this.current = current;
        this.otherPlayer = otherPlayer;
        this.countdownTexts = -1;
        this.boardDeckFoe = boardDeckFoe;
        this.other = otherPlayer;
        this.card;
        this.event;
        this.eventType
        this.state = PlayEventsPhases.CARD_SELECTION;
        this.factory = new EventFactory (this.decksArray,this.gridArray);

    }

    execute() {
        
            

            if (this.hand.isAnyJosephSelected()) {
                return this.joseph();
            }
            else if(this.preparationDeck.isAnyCardEquipping()){
                return this.Weapon();
            }
            else if(this.preparationDeck.isAnyEventUsingCard()){
                console.log("event ");
                return this.otherEvents();
            }



          
      
        
    }

    Weapon(){
        switch (this.state) {
            case PlayEventsPhases.EVENT_SELECTION:
  
                    
                    this.state = PlayEventsPhases.CARD_SELECTION;
                 
            
                break;

                case PlayEventsPhases.CARD_SELECTION:
                    if (this.boardDeckCurrent.isAnyCardSelected())
                    {
                        this.card = this.boardDeckCurrent.getCardSelected();
                        this.state = PlayEventsPhases.PLAY_EVENT;
                    }
                break;

                case PlayEventsPhases.PLAY_EVENT:
                    if (this.card.weapon === undefined){
                        this.event = this.preparationDeck.getCardEquipping();
                        this.card.weapon = this.event;
                       
                        const index = this.preparationDeck.deck.indexOf(this.event);
                        this.preparationDeck.deck.splice(index,1);
                        this.state = PlayEventsPhases.EVENT_SELECTION;
                        return true;
                    }
        

        }
        return false;
    }
    joseph(){
        /////////////////OPTION JOSEPH Haz maquina de estado


        
        
            let selectedJoseph = this.hand.getJoseph()


            if (this.gridJoseph.isAnyCellSelected())
            {
                ///////selectedJoseph goes to gridJoseph

                let cell = this.gridJoseph.getCellSelected();

                selectedJoseph.xPos = cell.xPos;
                selectedJoseph.yPos = cell.yPos;
                selectedJoseph.xSize = cell.xSize;
                selectedJoseph.ySize = cell.ySize;

                ////////JOSEPH goes to state JOSEPH

                selectedJoseph.state = CardStates.JOSEPH;
                selectedJoseph.zoomState = CardStates.NOT_SELECTED;


                //////////////execute the event
                console.log(this.gridBoard);

                let eventJoseph = this.factory.createEvent(EffectId.JOSEPH, this.current, this.other);

                console.log(eventJoseph);

                eventJoseph.execute();

                return true;
            }
        
    }

    otherEvents(){
        let card;
        let currentSelectedMinion;
        let eventCurrent;
        let foeSelectedMinion;
        let eventFoe;
        let done;


        card = this.preparationDeck.getEventUsingCard();
        
        if (this.boardDeckCurrent.isAnyCardSelected() || this.boardDeckFoe.isAnyCardSelected() )  //this.current tiene que ser numero y no objeto deck
        {
            switch (card.type) {
                case "buff":
                    if(this.boardDeckCurrent.isAnyCardSelected()){
                    currentSelectedMinion = this.boardDeckCurrent.getCardSelected()

                    eventCurrent = this.factory.createEvent(EffectId.STATS_CHANGER, this.current, this.other); //current y foe sacalo de la class attack

                    currentSelectedMinion.events.push(eventCurrent); ///meterle al minion los efectos
                    eventCurrent.execute();

                    return true;
                }
                break;
                
                
                case "debuff":
                    if (this.boardDeckFoe.isAnyCardSelected()) {
                        
                    
                    foeSelectedMinion = this.boardDeckFoe.getCardSelected()
                    console.log(foeSelectedMinion);
                    eventFoe = this.factory.createEvent(EffectId.STATS_CHANGER, this.current, this.other);
                    
                    foeSelectedMinion.events.push(eventFoe); ///////////////meterle al minion los efectos
                    eventFoe.execute();

                    return true;

                }
                break;

                case "offensive":
                    if (this.boardDeckFoe.isAnyCardSelected()) {
                    console.log("OFFENSIVE");
                    foeSelectedMinion = this.boardDeckFoe.getCardSelected()
                    // let arrayEffectos = [];
                    let effects;

                    for (let index = 0; index < card.events.length; index++) {
                        console.log("card effects");
                        console.log(this.other);
                        effects = this.factory.createEvent(card.events[index].value, this.current, this.other); 
                        
                       foeSelectedMinion.events.push(effects); ///meterle al minion los efectos
                       done =  effects.execute();
                    }
                    
                        return done;
                    }

                case "defensive":                  
                    if(this.boardDeckCurrent.isAnyCardSelected()){
                    currentSelectedMinion = this.boardDeckCurrent.getCardSelected();
                    // let arrayEffectos = [];
                    let effectDefensive;
                    for (let index = 0; index < card.events.length; index++) {
                        console.log("card effects");
                        console.log(this.other);
                        effectDefensive = this.factory.createEvent(card.events[index].value, this.current, this.other); 
                        
                        currentSelectedMinion.events.push(effectDefensive); ///meterle al minion los efectos
                        done = effectDefensive.execute();
                    }

                        return done;
                    }
            
                default:
                    break;
            }
        }
        return false;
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
}
