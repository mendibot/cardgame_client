import Events from "./Events.js";
import { EffectId } from "../Constants.js";
import TemporalMessage from "../Messages/TemporalMessages.js";

export default class InitBurn extends Events
{
    constructor(name, eventPreparation, boardDeckFoe, messages) 
    {
    super (name,messages);

        this.eventPreparation = eventPreparation;
        this.boardDeckFoe = boardDeckFoe;
    }


    execute (){

        for (let i = 0; i < this.boardDeckFoe.deck.length; i++) {
            for (let j = 0; j < this.boardDeckFoe.deck[i].events.length; j++) {
                if (this.boardDeckFoe.deck[i].events[j].name === EffectId.BURN){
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