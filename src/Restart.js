import EventFactory from "./EventFactory.js";
import Phase from "./Phase.js";



export default class Restart extends Phase{

    constructor (name, arrayDeck, currentTurn)
    {
        super (name);

        this.arrayDeck = arrayDeck;
       
        this.currentTurn = currentTurn;
    }


    execute()
    {
        
        let factory = new EventFactory (this.arrayDeck);

        let coolDown = factory.createEvent("coolDown", this.currentTurn);

        

        coolDown.execute();

    }
    


    


     
}