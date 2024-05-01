import Card from "./Card.js";
import { CardStates } from "./Constants.js";

export default class Event extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, type, smallImg, bigImg, rarity, attack, defense, duration, baseDuration, positionModifier) { //duration
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.rarity = rarity;
        this.type = type;
        this.attack = attack;
        this.defense = defense;
        this.duration = duration;
        this.baseDuration = baseDuration;
        this.positionModifier = positionModifier;

    }

    update(){
        switch (this.state) {  
            case CardStates.NOT_SELECTED:
                
                    if (this.isCollidingWithMouse) {
                        this.state = CardStates.HOVER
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

            case CardStates.PREPARING:

                break;

            case CardStates.INACTIVE:

            break;

            case CardStates.PREPARED:

                if (this.isCollidingWithMouse && this.isPressedLeft && !this.parentDeck.isAnyCardEquipping())
                {
                    this.state = CardStates.STATSCHANGING;
                }

            break;

            case CardStates.STATSCHANGING:
                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.state = CardStates.PREPARED;
                }
                break;

            case CardStates.EVENT_USED:
                
                break;

        } 
    }


}