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

        console.log(this.boardDeckFoe.deck);
        console.log(this.eventPreparation.deck);

    }
}