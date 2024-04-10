export default class Timer
{
    constructor(value, timeChangeValue)
    {
        this.value              = value;
        this.timeChangeCounter  = 0;
        this.timeChangeValue    = timeChangeValue;
    }
}