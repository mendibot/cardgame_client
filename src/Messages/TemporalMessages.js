import { MessageStates } from "../Constants.js";
import Timer from "../Time/Timer.js";
import Message from "./Message.js";
export default class TemporalMessage extends Message {
    constructor(texto, xPos, yPos, fontSize, timer ,color,category) {
        super(texto, xPos, yPos,fontSize ,color);
        this.timer    = timer;
        this.state    = MessageStates.PRINTING;
        this.category = category;
    }

    static create(texto, xPos, yPos, fontSize, time,color,category) {

        let timer = new Timer(time,1); 
        if (yPos < 80) {yPos = 80;}
        if (yPos > 1030) {yPos = 1000;}   
        return new TemporalMessage(texto, xPos, yPos, fontSize, timer,color,category);
    }


}
