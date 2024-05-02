import { EffectId } from "./Constants.js";
import EventFactory from "./EventFactory.js";
import Phase from "./Phase.js";



export default class Restart extends Phase{

    constructor (name, arrayDeck, currentTurn, otherTurn)
    {
        super (name);

        this.arrayDeck = arrayDeck;
       
        this.currentTurn = currentTurn;
        this.otherTurn = otherTurn;
    }


    execute()
    {
        
        let factory = new EventFactory (this.arrayDeck);

        let coolDown = factory.createEvent(EffectId.COOLDOWN, this.currentTurn);

        let eventDuration = factory.createEvent(EffectId.EVENT_DURATION, this.currentTurn, this.otherTurn, 0);

            

        

        coolDown.execute();
        eventDuration.execute();

    }
    


    


     
}