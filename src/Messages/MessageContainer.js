import {MessageCategory, MessageStates} from "../Constants.js";
import Message from "./Message.js";

export default class MessageContainer{
    constructor (textos)
    {
        this.textos       = textos;
        this.temporalText = [];
    }

    static createTextPhases() {
        const phaseMessages = [];
    
        let text;
        let messageObject;
    
        text = ["select a phase"];
        messageObject = Message.create(text, 700, 550, 40, "white");
        phaseMessages.push(messageObject);
    
        text = ["choose a weapon from your hand and put it in your preparation area"];
        messageObject = Message.create(text, 700, 550, 40, "white");
        messageObject.cutInHalf(35);
        phaseMessages.push(messageObject);
    
        text = ["choose your own minion and move one space"];
        messageObject = Message.create(text, 700, 550, 40, "white");
        phaseMessages.push(messageObject);
    
        text = ["choose a prepared weapon and apply to one of your minions"];
        messageObject = Message.create(text, 700, 550, 40, "white");
        phaseMessages.push(messageObject);
    
        text = ["choose foe minion and attack"];
        messageObject = Message.create(text, 700, 550, 40, "white");
        phaseMessages.push(messageObject);
    
        text = ["discard a card from your hand"];
        messageObject = Message.create(text, 700, 550, 40, "white");
        messageObject.cutInHalf(35);
        phaseMessages.push(messageObject);
    
        text = ["END OF THE TURN.   NOW, TURN OF "];
        messageObject = Message.create(text, 700, 550, 40, "white");
        messageObject.cutInHalf(35);
        phaseMessages.push(messageObject);
    
        return new MessageContainer(phaseMessages);
    }
    

    updatePhaseTexts(phase) {
        if (phase < 0) {
            phase = 0;
        }
        for (let index = 0; index < this.textos.length; index++) {
            switch (this.textos[index].state) {
                case MessageStates.NOT_PRINTING:
                    if (index === phase) {
                        this.textos[index].state = MessageStates.PRINTING;
                    }
                    break;
                case MessageStates.PRINTING:
                    if (index !== phase) {
                        this.textos[index].state = MessageStates.NOT_PRINTING;
                    }
                    break;
            }
        }
    }
    

    updateTemporalTexts() {
        for (let index = 0; index < this.temporalText.length; index++) {
            if (this.temporalText[index].category === MessageCategory.DAMAGE) {
                switch (this.temporalText[index].state) {
                    case MessageStates.PRINTING:
                        this.temporalText[index].state = MessageStates.FADING;
                        break;
                    case MessageStates.FADING:
                        this.temporalText[index].timer.update();
                        this.temporalText[index].yPos -= 0.1;
                        if (this.temporalText[index].timer.value === 0) {
                            this.temporalText[index].state = MessageStates.OFF;
                        }
                        break;
                    case MessageStates.OFF:
                        this.temporalText.splice(index, 1);
                        break;
                }
            } else {
                switch (this.temporalText[index].state) {
                    case MessageStates.PRINTING:
                        this.temporalText[index].timer.update();
                        if (this.temporalText[index].timer.value === 0) {
                            this.temporalText[index].state = MessageStates.OFF;
                        }
                        break;
                    case MessageStates.OFF:
                        this.temporalText.splice(index, 1);
                        break;
                }
            }
        }
    }
    





}