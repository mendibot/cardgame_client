import Card from "./Card.js";
import { CardStates } from "./Constants.js";

export default class Event extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, type, smallImg, bigImg, rarity ,atributes, effects) { //duration
        super(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity,smallImg,bigImg);

        this.rarity = rarity;
        this.type = type;
        this.baseDuration;
        this.atributes  = atributes;
        this.effects  = effects;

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
    static create(cardId, nameEn, nameEu, category, cardDescriptionEn ,cardDescriptionEu, quantity, type, smallImg, bigImg, rarity ,atributes, effects){
        return new Event (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity, type, smallImg, bigImg, rarity,atributes, effects);
                            
    }


    getDuration(){
        for (let index = 0; index < this.atributes.length; index++) {
           if(this.atributes[index].duration != null){
            return this.atributes[index].duration ;
           }

            
        }   
       
       }
    getAtk(){
        for (let index = 0; index < this.atributes.length; index++) {
           if(this.atributes[index].atk != null){
            return this.atributes[index].atk ;
           }
            
        }   
       }
    getDef(){
        for (let index = 0; index < this.atributes.length; index++) {
           if(this.atributes[index].def != null){
            return this.atributes[index].def ;
           }
            
        }   
       }
       reduceDuration(){
        for (let index = 0; index < this.atributes.length; index++) {
           if(this.atributes[index].duration != null){
            this.atributes[index].duration--;
            break ;
           }
            
        }   
       }
       setToBaseDuration(){
        for (let index = 0; index < this.atributes.length; index++) {
            if(this.atributes[index].duration != null){
             this.atributes[index].duration = this.baseDuration;
             break ;
            }
             
         }   
       }
}
