import Phase from "./Phase.js";
import MessagePhases from "./MessagePhases.js";
import { CardStates, CellStates, Phases } from "./Constants.js";

export default class PreparePhase extends Phase {
    constructor(name, /*actionsAllowed,*/ deckHands, preparationDeck, gridEvent, messages){//, gridPrepareEvent) {
        super(name, /*actionsAllowed*/);
        this.deckHands = deckHands; //hazlo como dijo oskar saber que player es desde turno ya.
        this.preparationDeck = preparationDeck;
        this.gridEvent = gridEvent;
        //this.gridHand = gridHand;
        //this.gridPrepareEvent = gridPrepareEvent;
        //this.minions = minions;
        this.deckPrepareEvent = [];
        this.timeForUse_modifies = false;
        this.messages = messages;
        this.countdownTexts = -1;
        
        ///calculate collsiion mouse
        ///
    }


    execute() {
       
        let selectedCard;
        let cell;

        let message;

        if (this.deckHands.isAnyCardSelected())
        {
            selectedCard = this.deckHands.getCardSelected();

            console.log(selectedCard.category);

            if (this.gridEvent.isAnyCellSelected() && selectedCard.category != "joseph")
            {
                cell = this.gridEvent.getCellSelected();
            

                    selectedCard.xPos = cell.xPos;
                    selectedCard.yPos = cell.yPos;
                    selectedCard.xSize = cell.xSize;
                    selectedCard.ySize = cell.ySize;

                  

        
                        //selectedCard.setParentDeck(this.preparationDeck);
                        //this.setParentDeck(selectedCard, this.preparationDeck);
                       
                        
                    
                        this.preparationDeck.deck.push(selectedCard);

                        console.log(this.preparationDeck.deck);

                      
                        
                        let index = this.deckHands.deck.indexOf(selectedCard);
                        this.deckHands.deck.splice(index,1);

                        selectedCard.setParentDeck(this.preparationDeck); ///cambiar la baraja que pertenece
                        console.log(selectedCard);

                        

                        if (selectedCard.category === "event" || selectedCard.category === "rare event")
                        {
                            selectedCard.state = CardStates.PREPARED;
                            selectedCard.zoomState = CardStates.NOT_SELECTED;
                        }
                      
  

                    return true;
            }
 

        }

        

        return false;

    }


}


