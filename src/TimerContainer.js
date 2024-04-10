import Timer from "./Timer.js";

export default class TimerContainer
{
    constructor ()
    {
        this.timers;

        this.damageDealedTextTimer;
    }

    static createTimers(){

        this.damageDealedTextTimer = new Timer(30, 1);

        this.timers = [this.damageDealedTextTimer];

        return this.timers;
    }

}


