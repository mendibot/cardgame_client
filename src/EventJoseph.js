import { CardStates } from "./Constants.js";
import Events from "./Events.js";

export default class EventJoseph extends Events
{
    constructor(name, starterDeckCurrent, starterDeckFoe, boardDeckCurrent, boardDeckFoe) 
    {
    super (name);

    
        this.starterDeckCurrent = starterDeckCurrent;
        this.starterDeckFoe = starterDeckFoe;

        this.boardDeckCurrent = boardDeckCurrent;
        this.boardDeckFoe = boardDeckFoe;

        
    }


    execute ()
    {
        console.log(this.starterDeckCurrent);
        console.log(this.starterDeckFoe);

        console.log(this.boardDeckCurrent);
        console.log(this.boardDeckFoe);


        console.log("eventJoseph working");


    }

}