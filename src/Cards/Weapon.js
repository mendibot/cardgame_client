import Card from "./Card.js";
import { CardStates } from "../Constants.js";


export default class Weapon extends Card {
    constructor(cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu,quantity, smallImg,bigImg, type, rarity, attack, block, durability, turnForUse, amount, baseAttack, baseBlock, baseDurability, baseTurnForUse, baseAmount, effects) { //blunt, effects, coolDown) { 
        super(cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity,smallImg,bigImg);
        this.type = type; ///type solo en weapons //rarity there is not in character
        this.rarity = rarity;
        this.attack = attack;
        this.block = block;
        this.durability = durability;
        this.turnForUse = turnForUse;
        this.amount = amount;
        this.baseAttack = baseAttack;
        this.baseBlock = baseBlock;
        this.baseDurability = baseDurability;
        this.baseTurnForUse = baseTurnForUse;
        this.baseAmount = baseAmount;
        this.blunt;
        this.preparing;
        this.effects = effects;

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
                if(this.isCollidingWithMouse && this.isPressedLeft && !this.parentDeck.isAnyCardEquipping())
                {
                    this.state = CardStates.EQUIPPING;
                }
             
            break;

            case CardStates.EQUIPPING:
                if(this.isPressedLeft && this.isCollidingWithMouse){
                    this.state = CardStates.PREPARED;
                }
                break;



        } 
    }


    getWeaponLife() {
        return this.durability;
    }

    getWeaponAtk() {
        return this.attack;
    }

    getWeaponBlunt() {
        return this.blunt;
    }

    getWeaponEffect() {
        return this.effects;
    }


    getWeaponDurability() {
        return this.durability;
    }
}