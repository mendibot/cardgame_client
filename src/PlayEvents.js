import { CardStates } from "./Constants.js";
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

    }

    execute() {

            
       

        console.log(this.otherPlayer);  
            
            let selectedCard;
            let preparedCard;     


        let other = this.getOtherTurn(); 

    
            if (this.preparationDeck.isAnyCardEquipping()) ///Any card is equipping and for that you need weapon type card
            {
               console.log("weapon");
                selectedCard = this.preparationDeck.getCardEquipping();
                
                console.log(selectedCard.weapon);

                
                    if (this.boardDeckCurrent.isAnyCardSelected())
                    {
                        
                        let card = this.boardDeckCurrent.getCardSelected();
                        
                                
                        
    
    
                        if (card.weapon === undefined){
                            card.weapon = selectedCard;
                            const index = this.preparationDeck.deck.indexOf(selectedCard);
                            this.preparationDeck.deck.splice(index,1);
                            return true;
                        }
                        
            
                    }
                    return false;
            }


            /////////////////OPTION JOSEPH Haz maquina de estado


            if (this.hand.isAnyJosephSelected())
            {
                console.log("josephSelected");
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

                    let eventJoseph = factory.createEvent("joseph", this.current, other);

                    eventJoseph.execute();

                    return true;
                }
            }


            ////////////////////OPTION STATS CHANGER///////////////////////////

            ///IF ANY EVENT COMMON SELECTED

            let card;
            let currentSelectedMinion;
            let eventStatsChangerCurrent;
            let foeSelectedMinion;
            let eventStatsChangerFoe;
            let factory = new EventFactory (this.decksArray, this.gridsArray);

            console.log(this.preparationDeck.isAnyCardStatsChanging());
            console.log(this.preparationDeck);

            if (this.preparationDeck.isAnyCardStatsChanging())
                {
                    card = this.preparationDeck.getStatsChangingCard();

                    console.log(card.type);
                    console.log(this.boardDeckCurrent);
                    console.log(this.boardDeckFoe);

                        if (card.type === "buff" && this.boardDeckCurrent.isAnyCardSelected())  //this.current tiene que ser numero y no objeto deck
                        {
                            eventStatsChangerCurrent = factory.createEvent("statsChanger", this.current, this.otherPlayer); //current y foe sacalo de la class attack
                            console.log("ejecutandose el buff");
                            console.log(eventStatsChangerCurrent);
                            eventStatsChangerCurrent.execute();

                            console.log(this.preparationDeck);

                            return true;

                        }
                       

                    // if (card.type === "debuff") //afecta a minion enemigo
                    // {
                    //     console.log(this.boardDeckFoe.isAnyCardSelected());


                        if (card.type === "debuff" && this.boardDeckFoe.isAnyCardSelected())
                        {
                            foeSelectedMinion = this.boardDeckFoe.getCardSelected()

                            console.log(this.otherPlayer);

                            eventStatsChangerFoe = factory.createEvent("statsChanger", this.current, this.otherPlayer);
                            console.log("ejecutandose el debuff");
                            console.log(eventStatsChangerFoe); 
                            eventStatsChangerFoe.execute();

                            return true;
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
