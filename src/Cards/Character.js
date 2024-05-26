import Card from "./Card.js";
import { CardStates } from "../Constants.js";

export default class Character extends Card {
    constructor(cardId, name, category, cardDescription, quantity, smallImg, bigImg, assets) { 
        super(cardId, name, category, cardDescription, quantity, smallImg, bigImg, assets);
    }

    update() {
        switch (this.state) {  
            case CardStates.NOT_SELECTED:
                if (this.isCollidingWithMouse) {
                    this.state = CardStates.HOVER;
                    this.timer.value = 1;
                }
                break;
            case CardStates.HOVER:
                this.timer.update();
                if(this.isPressedLeft && !this.parentDeck.isAnyCardSelected()){
                    this.state = CardStates.SELECTED;
                }
                else if(!this.isCollidingWithMouse){
                    this.state = CardStates.NOT_SELECTED;
                }
                break;
            case CardStates.SELECTED:
                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.state = CardStates.NOT_SELECTED;
                }
                break;
            case CardStates.BACK:
                if(this.isPressedLeft){
                    this.state = CardStates.NOT_SELECTED;
                }
                break;
            case CardStates.HIDDEN:
                break;
            case CardStates.MOVED:
                break;
            case CardStates.INACTIVE:
                break;
        } 
    }
}
