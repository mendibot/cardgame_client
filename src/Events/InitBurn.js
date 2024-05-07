import Events from "./Events.js";
import { CardStates, EffectId } from "../Constants.js";

export default class InitBurn extends Events
{
    constructor(name, eventPreparation, boardDeckFoe) 
    {
    super (name);

        this.eventPreparation = eventPreparation;

        this.boardDeckFoe = boardDeckFoe;
    }


    execute (){

        for (let i = 0; i < this.boardDeckFoe.deck.length; i++) {
            for (let j = 0; j < this.boardDeckFoe.deck[i].events.length; j++) {
                console.log(this.boardDeckFoe.deck[i].events[j].effects);
                if (this.boardDeckFoe.deck[i].events[j].effects[0].value === EffectId.BURN){
                    
                    this.boardDeckFoe.deck[i].modifiedBaseHp -= 1;

                    if (this.boardDeckFoe.deck[i].modifiedBaseHp < Math.ceil(this.boardDeckFoe.deck[i].baseHp / 2)){
                        this.boardDeckFoe.deck[i].modifiedBaseHp += 1
                    }
        
                    this.boardDeckFoe.deck[i].hp -= 3;
        
                    if (this.boardDeckFoe.deck[i].hp <= 0){
                        this.boardDeckFoe.deck[i].hp = 1;
                    }
                }
                else{

                }
            }
        }
    }
}