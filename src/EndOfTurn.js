import Phase from "./Phase.js";
import EventFactory from "./EventFactory.js";

export default class endOfTurn extends Phase {
    constructor(name,timer, arrayDeck, currentTurn, otherTurn) {
        super(name);
        this.timer = timer;
        this.arrayDeck = arrayDeck;
        this.currentTurn = currentTurn;
        this.otherTurn = otherTurn;



    }

    execute(){
        this.timer.update();
        console.log(this.timer.value);
        if (this.timer.value === 0)
        {
            let factory = new EventFactory (this.arrayDeck);

            let eventDuration = factory.createEvent("eventDuration", this.currentTurn, this.otherTurn, 1);
            eventDuration.execute();
            
            this.timer.value = 2;
            return true;
        }

        
        return false;
   
    }

}