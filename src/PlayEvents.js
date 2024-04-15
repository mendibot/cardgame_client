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
       

            //console.log(this.preparationDeck); 
            
            let selectedCard;
            let preparedCard;

            console.log(this.preparationDeck); ////aqui y esta en no selected porque la funcion esa de pasae todo a no selected asi qwue modifica la funcion y di qfue coja SOLO las cartas selected y que SOLO pase aquellas a NO SELECTED (las demas no)
            if (this.preparationDeck.deck.length > 0)
            {
                console.log(this.preparationDeck.deck[0].state);

            }
            
    
            if (this.preparationDeck.isAnyCardEquipping()) ///Any card is equipping
            {
                console.log("is selected");
                selectedCard = this.preparationDeck.getCardEquipping();
                console.log(selectedCard);
                
                // console.log(selectedCard.state);
                // if (selectedCard.state === CardStates.PREPARED)
                // {
                //     preparedCard = selectedCard;


                    console.log(this.boardDeck);
                    if (this.boardDeck.isAnyCardSelected())
                    {
                        console.log();
                        //console.log(this.boardDeck.getCardSelected());
                        let card = this.boardDeck.getCardSelected();
                        //if (cell.id >= 48 && cell.id <=51)
                
    
                        
                        card.weapon = selectedCard;
    
                        //card.state = CardStates.EQUIPPED;
                        //cell.state = CellStates.OCCUPIED;
    
                        //this.deckPrepareEvent.push(selectedCard);
                        //this..setDeck(card,this.deckPrepareEvent); //pasa la carta a la nueva deck de raiz
                        //parentDeck de la carta original para hacer splice y luego la nueva baraja actual para hacerle el push
    
                        
                        const index = this.preparationDeck.deck.indexOf(selectedCard);
                        this.preparationDeck.deck.splice(index,1);

                        //console.log(card);
                        console.log(card);

                        //this.messages.splice(0,this.countdownTexts); //elimina menssajes anteriores
                       
                        this.countdownTexts = -1; //reinicia contador de textos
  
    
                        return true;
    
    
                    }

            }
            this.countdownTexts = -1;
    
            return false;
        
    }
}
