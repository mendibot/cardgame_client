import Card from "./Card.js";
import { CardStates } from "../Constants.js";

export default class Minion extends Card {
    constructor(cardId, name, category, cardDescription, quantity, smallImg, bigImg, assets, rarity, attack, defense, hp, baseAttack, baseDefense, baseHp, modifiedBaseHp) {
        super(cardId, name, category, cardDescription, quantity, smallImg, bigImg, assets);
        this.rarity = rarity;
        this.attack = attack;
        this.defense = defense;
        this.hp = hp;
        this.baseAttack = baseAttack;
        this.baseDefense = baseDefense;
        this.baseHp = baseHp;
        this.modifiedBaseHp = modifiedBaseHp;
        this.passive;
        this.weapon;
        this.damageRecived = 0;
        this.events = [];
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
            case CardStates.BATTLEFIELD_JOSEPH:
                this.battlefield_joseph();
                break;
        } 
    }

    getMinionLife() {
        return this.life;
    }

    getMinionAtk() {
        return this.attack;
    }

    getMinionPassive() {
        return this.passive;
    }

    getMinionWeapon() {
        return this.weapon;
    }
    deleteDesiredEffect(selectedEvent)
    {
        console.log(selectedEvent);
        let index;
        if (selectedEvent.events.length > 0 && this.events.length > 0) {
            for (let m = 0; m < this.events.length; ++m)
                {
                    for (let z = 0; z < selectedEvent.events.length; ++z)
                        {
                            if (this.events[m].name === selectedEvent.events[z].value)
                                {
                                    index = this.events.indexOf(this.events[m]);
                                    this.events.splice(index, 1);
                                }
                        }  
                }   
        }
        
        
    }
}
