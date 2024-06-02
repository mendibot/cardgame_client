import Card from "./Card.js";
import { CardStates } from "../Constants.js";

export default class Event extends Card {
    constructor(cardId, name, category, cardDescription, quantity, type, smallImg, bigImg, assets, rarity ,atributes, events, turnForUse, baseTurnForUse) { //duration
        super(cardId, name, category, cardDescription, quantity,smallImg,bigImg, assets);

        this.rarity = rarity;
        console.log(type);
        this.type = type;
        this.baseDuration;
        this.atributes  = atributes;
        this.events  = events;
        this.baseTurnForUse = baseTurnForUse;
        this.turnForUse = turnForUse;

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

            case CardStates.HIDDEN:
                
                break;

            case CardStates.PREPARING:

                break;

            case CardStates.INACTIVE:

            break;

            case CardStates.PREPARED:

                if (this.isCollidingWithMouse && this.isPressedLeft && !this.parentDeck.isAnyCardEquipping())
                {
                    this.state = CardStates.EVENT_USING;
                }

            break;

            case CardStates.EVENT_USING:
                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.state = CardStates.PREPARED;
                }
                else if (this.isPressedRight && this.isCollidingWithMouse){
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
