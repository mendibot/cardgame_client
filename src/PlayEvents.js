import { CardStates } from "./Constants.js";
import Phase from "./Phase.js"
import MessagePhases from "./MessagePhases.js";
import EventFactory from "./EventFactory.js";
export default class PlayEvents extends Phase {
    constructor(name, /*actionsAllowed,*/ preparationDeck, boardDeck, gridBoard, messages, current, decksArray, hand, gridJoseph) {
        super(name /*actionsAllowed*/);
        this.decksArray = decksArray;
        this.hand = hand; ///current player hand
        this.gridJoseph = gridJoseph;
        this.gridBoard = gridBoard;
        this.boardDeck = boardDeck;
        this.preparationDeck = preparationDeck;
        this.messages = messages;
        this.current = current;
        this.countdownTexts = -1;

    }

    execute() {

            
       

           
            
            let selectedCard;
            let preparedCard;     


        let other = this.getOtherTurn();
    
            if (this.preparationDeck.isAnyCardEquipping()) ///Any card is equipping
            {
               
                selectedCard = this.preparationDeck.getCardEquipping();
                
                console.log(selectedCard.weapon);

                
                    if (this.boardDeck.isAnyCardSelected())
                    {
                        
                        let card = this.boardDeck.getCardSelected();
                        
                                
                        
    
    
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

            // let card;

            // if (this.preparedDeck.isAnyCardStatsChanging())
            //     {
            //         card = this.preparationDeck.getStatsChangingCard();

            //         if (card.type === "buff") ///afecta a minion mios
            //         {
            //             if (this.boardDeckCurrent.isAnySelectedCard())
            //             currentSelectedMinion = this.boardDeckCurrent.getSelectedCard()

            //             let eventStatsChangerCurrent = factory.createEvent("statsChanger", card, currentSelectedMinion); //current y foe sacalo de la class attack
            //             eventStatsChangerCurrent.execute()

            //         }

            //         if (card.type === "debuff") //afecta a minion enemigo
            //         {
            //             if (this.boardDeckFoe.isAnySelectedCard())
            //             foeSelectedMinion = this.boardDeckFoe.getSelectedCard()

            //             let eventStatsChangerFoe = factory.createEvent("statsChanger", card, foeSelectedMinion);
            //             eventStatsChangerFoe.execute()
            //         }
            //     }
            
            
    
            // return false;
      
        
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
