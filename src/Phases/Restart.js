import { EffectId } from "../Constants.js";
import EventFactory from "../Events/EventFactory.js";
import Phase from "./Phase.js";



export default class Restart extends Phase{

    constructor (name, arrayDeck, gridsArray, currentTurn, otherTurn)
    {
        super (name);
        this.arrayDeck      = arrayDeck;
        this.gridsArray     = gridsArray;
        this.currentTurn    = currentTurn;
        this.otherTurn      = otherTurn;
    }


    execute() {
        let factory = new EventFactory(this.arrayDeck, this.gridsArray);
        let coolDown = factory.createEvent(EffectId.COOLDOWN, this.currentTurn);

        let eventDuration = factory.createEvent(EffectId.EVENT_DURATION, this.currentTurn, this.otherTurn, 0);

        let executeEffects = factory.createEvent(EffectId.INIT_BURN, this.currentTurn, this.otherTurn);

        

        coolDown.execute();
        eventDuration.execute();
        executeEffects.execute();
    }
    
    


    


     
}