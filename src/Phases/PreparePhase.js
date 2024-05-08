import Phase from "./Phase.js";
import { CardStates} from "../Constants.js";

export default class PreparePhase extends Phase {
    constructor(name,deckHands,preparationDeck,gridEvent,messages){
        super(name);
        this.deckHands                  = deckHands;
        this.preparationDeck            = preparationDeck;
        this.gridEvent                  = gridEvent;
        this.deckPrepareEvent           = [];
        this.timeForUse_modifies        = false;
        this.messages                   = messages;
        this.countdownTexts             = -1;
    }


    execute() {
        let selectedCard;
        let cell;
    
        if (this.deckHands.isAnyCardSelected()) {
            selectedCard = this.deckHands.getCardSelected();
    
            if (this.gridEvent.isAnyCellSelected() && selectedCard.category !== "joseph") {
                cell = this.gridEvent.getCellSelected();
    
                selectedCard.xPos = cell.xPos;
                selectedCard.yPos = cell.yPos;
                selectedCard.xSize = cell.xSize;
                selectedCard.ySize = cell.ySize;
    
                this.preparationDeck.deck.push(selectedCard);
    
                let index = this.deckHands.deck.indexOf(selectedCard);
                this.deckHands.deck.splice(index, 1);
    
                selectedCard.setParentDeck(this.preparationDeck);
    
                if (selectedCard.category === "event") {
                    selectedCard.state = CardStates.PREPARED;
                    selectedCard.zoomState = CardStates.NOT_SELECTED;
                }
    
                return true;
            }
        }
    
        return false;
    }
    


}


