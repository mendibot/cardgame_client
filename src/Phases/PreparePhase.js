import Phase from "./Phase.js";
import { CardStates, Sound} from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";
import { MessageCategory } from "../Constants.js";

export default class PreparePhase extends Phase {
    constructor(name,deckHands,preparationDeck,gridEvent,messages, assets){
        super(name);
        this.deckHands                  = deckHands;
        this.preparationDeck            = preparationDeck;
        this.gridEvent                  = gridEvent;
        this.deckPrepareEvent           = [];
        this.timeForUse_modifies        = false;
        this.messages                   = messages;
        this.countdownTexts             = -1;
        this.assets                     = assets;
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
    
                this.soundPreparation();

                this.preparationDeck.deck.push(selectedCard);
    
                let index = this.deckHands.deck.indexOf(selectedCard);
                this.deckHands.deck.splice(index, 1);
    
                selectedCard.setParentDeck(this.preparationDeck);
    
                if (selectedCard.category === "event") {
                    if (selectedCard.turnForUse === 0){
                            this.messages.temporalText.push(TemporalMessage.create("Prepared" ,selectedCard.xPos + selectedCard.xSize / 2, selectedCard.yPos, 40, 2, "purple", MessageCategory.DAMAGE));
                        }
                    if (selectedCard.turnForUse > 0) {
                        this.messages.temporalText.push(TemporalMessage.create("Preparing" ,selectedCard.xPos + selectedCard.xSize / 2, selectedCard.yPos, 40, 2, "purple", MessageCategory.DAMAGE));
                    }
                    // selectedCard.state = CardStates.PREPARED;
                    // selectedCard.zoomState = CardStates.NOT_SELECTED;  
                }

                else 
                {
                    this.messages.temporalText.push(TemporalMessage.create("Preparing" ,selectedCard.xPos + selectedCard.xSize / 2, selectedCard.yPos, 40, 2, "purple", MessageCategory.DAMAGE)); 
                }
    
                return true;
            }
        }
    
        return false;
    }

    soundPreparation() {
        this.assets.currentSound = Sound.PREPARATION;
        this.assets.sounds[Sound.PREPARATION].volume = 0.6;
    }
    


}


