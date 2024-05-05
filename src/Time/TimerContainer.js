import Timer from "./Timer.js";

export default class TimerContainer
{
    constructor ()
    {
        this.timers;

        this.damageDealedTextTimer;
        this.changeTurn;
    }

    static createTimers(){

        this.damageDealedTextTimer = new Timer(0, 1);
        this.changeTurn = new Timer (1,1);

        this.timers = [this.damageDealedTextTimer, this.changeTurn];

        return this.timers;
    }

}


