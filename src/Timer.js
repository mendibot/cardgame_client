import globals from "./globals.js";
export default class Timer
{
    constructor(value, timeChangeValue)
    {
        this.value              = value;
        this.timeChangeCounter  = 0;
        this.timeChangeValue    = timeChangeValue;
    }


    update(){
        console.log("updating timer");
        this.timeChangeCounter += globals.deltaTime;
        if(this.timeChangeCounter > this.timeChangeValue){
            this.value--;
            this.timeChangeCounter = 0;
    
        }
    }
}

