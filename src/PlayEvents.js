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

            if (this.countdownTexts === -1) ///primero elimina todos los textos anteriores
            {
                this.messages.splice(0);
                this.countdownTexts ++;
            }

            if (this.countdownTexts === 0) ///creamos los mensajes y cada mensaje tendra en orden numero ascendente
            {
                let texto = MessagePhases.create("Select a prepared card and equip to a minion"); ////hay que hacer un split en x word

                texto.cutInHalf(35); ///si el texto es muy largo corta por la mitad

                this.messages.push(texto);

                this.countdownTexts ++; 
        
            }
       

           
            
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

                        this.countdownTexts = -1; //reinicia contador de textos

  
    
                        return true;
    
    
            }

            }
            this.countdownTexts = -1;
            
    
            return false;
    
        
        
    }
}
