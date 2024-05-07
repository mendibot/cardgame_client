import { CellStates, MovePhases, EffectId, CardStates } from "../Constants.js";
import Phase from "./Phase.js";

export default class Move extends Phase {
    constructor(name, boardGrid, startMinionDeck, boardMinionDeck, messages) {
        super(name);
        this.boardGrid = boardGrid;
        this.startMinionDeck = startMinionDeck;
        this.boardMinionDeck = boardMinionDeck;
        this.messages = messages;
        this.countdownTexts = -1;
        this.state = MovePhases.CARD_SELECTION ;
        this.cell;
        this.card;

    }


    execute() {
        let card;
      
        switch (this.state) {
            case MovePhases.CARD_SELECTION:
                if(this.startMinionDeck.isAnyCardSelected() || this.boardMinionDeck.isAnyCardSelected()){
                    this.getCard();
                    this.state = MovePhases.CELL_HOVER;
                }
                break;

            case MovePhases.CELL_HOVER:
                this.boardGrid.setAllCellNormal();
                this.cell = this.boardGrid.getCellHover();

                if(this.cell != undefined){
                if(this.isPosibleToMove(this.card,this.cell)){
                    this.cell.setCellPosible();

                    }
                
                else{
                    this.cell.setCellNotPosible();
                   
                }
                
                }
                if(this.boardGrid.isAnyCellSelected() === true ){
                    this.state = MovePhases.CELL_SELECTION;
                }

                break;

                case MovePhases.CELL_SELECTION:
                      
                   
                        this.cell = this.boardGrid.getCellSelected();

                        if(this.isPosibleToMove(this.card, this.cell)){
                           
                            this.state = MovePhases.MOVE;
                        }
                        else{

                            this.card = undefined;
                            this.cell.setCellNotSelected();
                            this.cell = undefined;
                            this.state = MovePhases.CARD_SELECTION;

                        }
                        
                    
                    break;
            case MovePhases.MOVE:

            let countdown = 0;

                for (let i = 0; i < this.card.events.length; ++i)
                {
                    for (let j = 0; j < this.card.events[i].effects.length; ++j)
                    {
                        console.log(this.card.events[i].effects[j]);
                        if (this.card.events[i].effects[j].value === EffectId.ROOT)
                        {
                            countdown ++;
                            console.log(countdown);
                        }
                        if (this.card.events[i].effects[j].value === EffectId.STUN)
                        {
                            countdown ++;
                            console.log(countdown);
                        }
                    } 
                }

                if (countdown > 0)
                {
                    this.state = MovePhases.CARD_SELECTION;
                }

                if (countdown === 0 && this.isConfused() === false)
                {
                    this.card.xPos = this.cell.xPos;
                    this.card.yPos = this.cell.yPos;
                    this.card.xSize = this.cell.xSize;
                    this.card.ySize = this.cell.ySize;

                
                    if(this.card.parentDeck === this.startMinionDeck){
                        this.boardMinionDeck.deck.push(this.card);
                        this.boardMinionDeck.setDeck(this.card,this.boardMinionDeck); //pasa la carta a la nueva deck de raiz
                
                        const index = this.startMinionDeck.deck.indexOf(this.card);
                        this.startMinionDeck.deck.splice(index,1);
                        this.setParentDeck(this.card,this.boardMinionDeck);
                    }

                    this.card = undefined;
                    this.cell = undefined;
                    this.state = MovePhases.CARD_SELECTION;

                    return true;

                }
                else{
                    return true;
                }
                            
        }

        
        return false;
    }

    isConfused(){
        let confused = false;
        let random = Math.floor(Math.random() * 2)
        for (let i = 0; i < this.card.events.length; ++i)
        {
            for (let j = 0; j < this.card.events[i].effects.length; ++j)
            {
                if (this.card.events[i].effects[j].value === EffectId.CONFUSION){
                    if (random === 0){
                        confused = true;
                    }
                }
                
            } 
        }
        return confused;
    }

    isPosibleToMove(card,cell){

        let distancex = (card.xPos + card.xSize) - (cell.xPos + cell.xSize); 
        let distancey = (card.yPos + card.ySize) - (cell.yPos + cell.ySize); 
        if(distancex < 100 && distancex > - 100 && distancey < 200 && distancey > - 200 ){

            return true;

        }
        else{
           
            return false;
        }
    }

    getCard(){
        this.card = this.startMinionDeck.getCardSelected(); 
            
        if(this.card === undefined){
           
            this.card = this.boardMinionDeck.getCardSelected();
        }
    }

}