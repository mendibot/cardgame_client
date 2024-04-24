import { MessageStates } from "./Constants.js";
import Timer from "./Timer.js";
import Message from "./Message.js";
export default class TemporalMessage extends Message {
    constructor(texto, xPos, yPos, fontSize, timer ,color) {
        super(texto, xPos, yPos,fontSize ,color);
        this.timer = timer;
        this.state = MessageStates.PRINTING;
    }

    static create(texto, xPos, yPos, fontSize, time,color) {
            let timer = new Timer(time,1);
            
        return new TemporalMessage(texto, xPos, yPos, fontSize, timer,color);
    }


}
