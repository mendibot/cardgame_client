import Phase from "./Phase.js"
import { CardStates, CellStates } from "./Constants.js";

export default class PreparePhase extends Phase {
    constructor(name, /*actionsAllowed,*/ deckHands, preparationDeck, gridEvent){//, gridPrepareEvent) {
        super(name, /*actionsAllowed*/);
        this.deckHands = deckHands; //hazlo como dijo oskar saber que player es desde turno ya.
        this.preparationDeck = preparationDeck;
        this.gridEvent = gridEvent;
        //this.gridHand = gridHand;
        //this.gridPrepareEvent = gridPrepareEvent;
        //this.minions = minions;
        this.deckPrepareEvent = [];
        this.timeForUse_modifies = false;

        ///calculate collsiion mouse
        ///
    }

    //collsionmouse 

    execute() {

        

        let selectedCard;
        let cell;
        

        console.log("prepare");

        if (this.deckHands.isAnyCardSelected())
        {
            selectedCard = this.deckHands.getCardSelected();
        }

        if (this.gridEvent.isAnyCellSelected())
        {
            cell = this.gridEvent.getCellSelected();
            //if (cell.id >= 48 && cell.id <=51)
            

                    selectedCard.xPos = cell.xPos;
                    selectedCard.yPos = cell.yPos;
                    selectedCard.xSize = cell.xSize;
                    selectedCard.ySize = cell.ySize;
                    console.log("no hay nada");
                    //this.deckPrepareEvent.push(selectedCard);
                    //this..setDeck(card,this.deckPrepareEvent); //pasa la carta a la nueva deck de raiz
                    //parentDeck de la carta original para hacer splice y luego la nueva baraja actual para hacerle el push
                   
                        //selectedCard.setParentDeck(this.preparationDeck);
                        this.setParentDeck(selectedCard, this.preparationDeck);
                        //console.log(selectedCard.parentDeck);
                        
                    
                        this.preparationDeck.deck.push(selectedCard);
                        
                        let index = this.deckHands.deck.indexOf(selectedCard);
                        this.deckHands.deck.splice(index,1);
                       
                        // index = this.preparationDeck[0].deck.indexOf(selectedCard)
                        
                        // this.preparationDeck[1].deck.splice(index,1);
                        console.log(this.preparationDeck);
                        console.log(this.deckHands.deck)

                    return true;

                    


        }

        //console.log(this.deckHands);

        return false;

    }

}


