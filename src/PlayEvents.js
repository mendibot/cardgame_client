import { CardStates } from "./Constants.js";
import Phase from "./Phase.js"
import MessagePhases from "./MessagePhases.js";
export default class PlayEvents extends Phase {
    constructor(name, /*actionsAllowed,*/ preparationDeck, boardDeck, gridBoard, messages) {
        super(name /*actionsAllowed*/);
        this.gridBoard = gridBoard;
        this.boardDeck = boardDeck;
        this.preparationDeck = preparationDeck;
        this.messages = messages;
        this.countdownTexts = -1;

    }

    execute() {

            
       

           
            
            let selectedCard;
            let preparedCard;

            if (!this.preparationDeck.deck.length <= 0)
            {
                //this.preparationDeck.deck[0].state = CardStates.SELECTED;

               
            }

           


    
            if (this.preparationDeck.isAnyCardEquipping()) ///Any card is equipping
            {
               
                selectedCard = this.preparationDeck.getCardEquipping();
                


                
            if (this.boardDeck.isAnyCardSelected())
            {
                
                let card = this.boardDeck.getCardSelected();
                
                          
                        card.weapon = selectedCard;
    
    
                        
                        const index = this.preparationDeck.deck.indexOf(selectedCard);
                        this.preparationDeck.deck.splice(index,1);

                       

  
    
                        return true;
    
    
            }

            }
            
            
    
            return false;
    
        
        
    }
}
