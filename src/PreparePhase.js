import Phase from "./Phase.js";
import MessagePhases from "./MessagePhases.js";
import { CardStates, CellStates } from "./Constants.js";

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

    //collsionmouse 

    execute() {

        //console.log(this.countdownTexts);

        if (this.countdownTexts === -1) ///primero elimina todos los textos anteriores
        {
            this.messages.splice(0);
            this.countdownTexts ++;
        }

        //console.log(this.countdownTexts);

        if (this.countdownTexts === 0) ///creamos los mensajes y cada mensaje tendra en orden numero ascendente
        {
            //console.log("ejecutado");
            let texto = MessagePhases.create("Select a card from your hand and place it in preparation spot"); ////hay que hacer un split en x word

            texto.cutInHalf(35); ///si el texto es muy largo corta por la mitad

            this.messages.push(texto);

            //console.log(this.messages);

            this.countdownTexts ++; 
     
        }
       
        let selectedCard;
        let cell;
        

        //console.log("prepare");

        if (this.deckHands.isAnyCardSelected())
        {
            selectedCard = this.deckHands.getCardSelected();



            if (this.gridEvent.isAnyCellSelected())
            {
                cell = this.gridEvent.getCellSelected();
            

                    selectedCard.xPos = cell.xPos;
                    selectedCard.yPos = cell.yPos;
                    selectedCard.xSize = cell.xSize;
                    selectedCard.ySize = cell.ySize;

        
                        //selectedCard.setParentDeck(this.preparationDeck);
                        this.setParentDeck(selectedCard, this.preparationDeck);
                        //console.log(selectedCard.parentDeck);
                        
                    
                        this.preparationDeck.deck.push(selectedCard);
                        
                        let index = this.deckHands.deck.indexOf(selectedCard);
                        this.deckHands.deck.splice(index,1);
                      
                       this.countdownTexts = -1; ///al terminar fase , reinicia el countDown de textos
  

                    return true;
            }
 

        }

        this.countdownTexts = -1; ///////MUY IMPORTANTE PONER EL -1 AQUI

        return false;

    }


}


