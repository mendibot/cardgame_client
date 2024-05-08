import Phase from "./Phase.js";
import EventFactory from "../Events/EventFactory.js";
import { EffectId } from "../Constants.js";

export default class endOfTurn extends Phase {
    constructor(name,timer, arrayDeck, gridsArray, currentTurn, otherTurn) {
        super(name);
        this.timer          = timer;
        this.arrayDeck      = arrayDeck;
        this.gridsArray     = gridsArray;
        this.currentTurn    = currentTurn;
        this.otherTurn      = otherTurn;



    }

    execute() {
        this.timer.update();
     
        if (this.timer.value === 0) {
            let factory = new EventFactory(this.arrayDeck, this.gridsArray);
            let eventDuration = factory.createEvent(EffectId.EVENT_DURATION, this.currentTurn, this.otherTurn, 1);
            eventDuration.execute();
                
            this.timer.value = 2;
            return true;
        }
    
        return false;
    }
    

}