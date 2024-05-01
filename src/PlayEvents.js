import { CardStates, PlayEventsPhases } from "./Constants.js";
import Phase from "./Phase.js"
import MessagePhases from "./MessagePhases.js";
import EventFactory from "./EventFactory.js";
export default class PlayEvents extends Phase {
    constructor(name, /*actionsAllowed,*/ preparationDeck, boardDeckCurrent, gridBoard, messages, current, decksArray, hand, gridJoseph, otherPlayer, boardDeckFoe, gridsArray) {
        super(name /*actionsAllowed*/);
        this.decksArray = decksArray;
        this.gridsArray = gridsArray;
        this.hand = hand; ///current player hand
        this.gridJoseph = gridJoseph;
        this.gridBoard = gridBoard;
        this.boardDeckCurrent = boardDeckCurrent;
        this.preparationDeck = preparationDeck;
        this.messages = messages;
        this.current = current;
        this.otherPlayer = otherPlayer;
        this.countdownTexts = -1;
        this.boardDeckFoe = boardDeckFoe;
        this.other
        this.card;
        this.event;
        this.eventType
        this.state = PlayEventsPhases.CARD_SELECTION;

    }



    execute() {
        this.other = this.getOtherTurn(); 
           
        console.log(this.preparationDeck.isAnyEventRareUsing())

            if (this.hand.isAnyJosephSelected()) {
                return this.joseph();
            }
            else if(this.preparationDeck.isAnyCardEquipping()){
                return this.Weapon();
            }
            else if(this.preparationDeck.isAnyEventCommonUsing()){ ///Event son los que a nivel codigo tienen valores los efectos
                
                return this.eventCommonUsing();
            }
            else if(this.preparationDeck.isAnyEventRareUsing()){ //Event rare son los que como codigo No tienen valor (se diferencia por como se mete datod en la BD)

                return this.eventRareUsing();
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
                        console.log(this.event);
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


                //////////////execute the event
                
                let factory = new EventFactory (this.decksArray);

                let eventJoseph = factory.createEvent("joseph", this.current, this.otherPlayer);

                eventJoseph.execute();

                return true;
            }
        
    }

    
    eventCommonUsing(){
        let card;
        let eventCommon;
        let factory = new EventFactory (this.decksArray);


        
            
                card = this.preparationDeck.getEventCommonUsing();

                if ((card.type === "buff" && this.boardDeckCurrent.isAnyCardSelected()) ||
                    (card.type === "debuff" && this.boardDeckFoe.isAnyCardSelected())) 
                {


                        eventCommon = factory.createEvent("statsChanger", this.current, this.otherPlayer); //current y foe sacalo de la class attack

                        eventCommon.execute();

                

                        return true;

                }
                   

        return false;
    }





    eventRareUsing(){
        let eventCard;
        let effect;
        let factory = new EventFactory (this.decksArray);

        
                eventCard = this.preparationDeck.getEventRareUsing();
                console.log(eventCard);
                
                if ((eventCard.type === "defensive" && this.boardDeckCurrent.isAnyCardSelected()) ||
                    (eventCard.type === "offensive" && this.boardDeckFoe.isAnyCardSelected())) 
                {

                    
                    for (let i = 0; i < eventCard.effects.length; ++i)
                    {
                        
                    effect = eventCard.effects[i];
                    console.log(effect);
                    
                    effectOfTheEventCard = factory.createEvent(effect, this.current, this.otherPlayer);

                    effectOfTheEventCard.execute();

                    
                    }

                return true; //si no haz un contdown the length de effect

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
