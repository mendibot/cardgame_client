import {Phases} from "./Constants.js";
import Texto from "./Texto.js";

export default class Texts{
    constructor ()
    {
        this.texts = [];
    }

    static createText (id)
    {

        const messageArrays = [];
        let text;
        let messageObject;

        switch (id)
        {
            case Phases.PREPARATION:
                text = "choose a weapon from your hand and put it in your preparation area";
                messageObject = Texto.create(text);
                messageArrays.push(messageObject);

                break;
            
            case Phases.PLAY_EVENT:
                text = "choose a prepared weapon and apply to one of your minions"
                messageObject = Texto.create(text);
                messageArrays.push(messageObject);

                break;
            
            case Phases.MOVE:
                text = "choose your own minion and move one space"
                messageObject = Texto.create(text);
                messageArrays.push(messageObject);

                break;

            case Phases.ATTACK:
                text = "choose foe minion and attack"
                messageObject = Texto.create(text);
                messageArrays.push(messageObject);

                break;
        }


       

        
        messageObject.parentTextArray = this.texts;

        console.log(messageObject);
        
        this.texts = messageArrays;

        return this.texts;
        
    }

    static updateTexts()
    {
        return this.texts;
    }

    static returnArray()
    {
        return this.texts;
    }


}