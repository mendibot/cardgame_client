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
        
        let selectedCard;
        let preparedCard;
        let cell;

        if (this.preparationDeck.isAnyCardSelected())
        {
            selectedCard = this.preparationDeck.getCardSelected();

            if (selectedCard.state === CardStates.PREPARED)
            {
                preparedCard = selectedCard;
            }
        }

        if (this.gridBoard.isAnyCellSelected())
        {
            cell = this.gridBoard.getCellSelected();
            //if (cell.id >= 48 && cell.id <=51)
            

                    preparedCard.xPos = cell.xPos;
                    preparedCard.yPos = cell.yPos;
                    preparedCard.xSize = cell.xSize;
                    preparedCard.ySize = cell.ySize;

                    selectedCard.state = CardStates.EQUIPPED;
                    //cell.state = CellStates.OCCUPIED;

                    //this.deckPrepareEvent.push(selectedCard);
                    //this..setDeck(card,this.deckPrepareEvent); //pasa la carta a la nueva deck de raiz
                    //parentDeck de la carta original para hacer splice y luego la nueva baraja actual para hacerle el push
                    
                    selectedCard.setDeck(selectedCard, this.boardDeck);


                    return true;


        }

        return false;

    }
}
