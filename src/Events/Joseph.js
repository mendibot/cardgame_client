import Card from "../Cards/Card.js";
import { CardStates } from "../Constants.js";

export default class Joseph extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg, duration, baseDuration) { 
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.duration     = duration;
        this.baseDuration = 3;
    }

    update() {
        switch (this.state) {  
            case CardStates.NOT_SELECTED:
                if (this.isCollidingWithMouse) {
                    this.state = CardStates.HOVER;
                    this.timer.value = 1;
                }
                //if ()
                break;
            case CardStates.HOVER:
                this.timer.update();
                if (this.isPressedLeft && !this.parentDeck.isAnyCardSelected()) {
                    this.state = CardStates.SELECTED;
                } else if (!this.isCollidingWithMouse) {
                    this.state = CardStates.NOT_SELECTED;
                }
                break;
            case CardStates.SELECTED:
                if (this.isPressedLeft && this.isCollidingWithMouse) {
                    this.state = CardStates.NOT_SELECTED;
                }
                break;
            case CardStates.BACK:
                if (this.isPressedLeft) {
                    this.state = CardStates.NOT_SELECTED;
                }
                break;
            case CardStates.HIDDEN:
                break;
            case CardStates.MOVED:
                break;
            case CardStates.INACTIVE:
                break;
            case CardStates.BATTLEFIELD_JOSEPH:
                this.battlefield_joseph();
                break;
        } 
    }

    battlefield_joseph() ///en game primero pasalo estado joseph esta carta y cards.update se encarga de lo otro
    {
        this.xPos = 600;
        this.yPos = 500;
    }
    

}