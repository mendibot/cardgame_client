import EventFactory from "./EventFactory.js";
import Phase from "./Phase.js";



export default class Restart extends Phase{

    constructor (name, arrayDeck, currentTurn)
    {
        super (name);

        this.arrayDeck = arrayDeck;
        //console.log(this.arrayDeck[5]);
        this.currentTurn = currentTurn;
    }


    execute()
    {
        //console.log("hola");
        let factory = new EventFactory (this.arrayDeck);

        let coolDown = factory.createEvent("coolDown", this.currentTurn);

        //console.log(coolDown);

        coolDown.execute();

    }
    


    


        ///here happens healing
        //also here happens coold down event 
        ////FIX PREPARED AND PREPARING AND EQUIPPED ..........
}