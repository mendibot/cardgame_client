import { CardStates } from "./Constants.js";
import Phase from "./Phase.js"
export default class PlayEvents extends Phase {
    constructor(name, /*actionsAllowed,*/ preparationDeck, boardDeck, gridBoard) {
        super(name /*actionsAllowed*/);
        this.gridBoard = gridBoard;
        this.boardDeck = boardDeck;
        this.preparationDeck = preparationDeck;
    }

    execute() {
       

            //console.log(this.preparationDeck); 
            
            let selectedCard;
            let preparedCard;

            if (!this.preparationDeck.deck.length <= 0)
            {
                //this.preparationDeck.deck[0].state = CardStates.SELECTED;

                // console.log(this.preparationDeck.isAnyCardSelected());

            }

           


    
            if (this.preparationDeck.isAnyCardSelected())
            {
                console.log("is selected");
                selectedCard = this.preparationDeck.getCardSelected();
    
                if (selectedCard.state === CardStates.SELECTED)
                {
                    preparedCard = selectedCard;
                }
            }
            console.log(this.boardDeck);
            if (this.boardDeck.isAnyCardSelected())
            {
                console.log();
                //console.log(this.boardDeck.getCardSelected());
                let card = this.boardDeck.getCardSelected();
                //if (cell.id >= 48 && cell.id <=51)
                
    
                        
                        card.weapon = preparedCard;
    
                        //card.state = CardStates.EQUIPPED;
                        //cell.state = CellStates.OCCUPIED;
    
                        //this.deckPrepareEvent.push(selectedCard);
                        //this..setDeck(card,this.deckPrepareEvent); //pasa la carta a la nueva deck de raiz
                        //parentDeck de la carta original para hacer splice y luego la nueva baraja actual para hacerle el push
    
                        
                        const index = this.preparationDeck.deck.indexOf(selectedCard);
                        this.preparationDeck.deck.splice(index,1);

                        //console.log(card);
                        console.log(card);
    
                        return true;
    
    
            }
    
            return false;
    
        
        
    }
}
