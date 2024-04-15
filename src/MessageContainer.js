import {Phases} from "./Constants.js";
import Texto from "./Texto.js";

export default class MessageContainer{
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
                messageObject = Message.create(text);
                messageArrays.push(messageObject);

                break;
            
            case Phases.PLAY_EVENT:
                text = "choose a prepared weapon and apply to one of your minions"
                messageObject = Message.create(text);
                messageArrays.push(messageObject);

                break;
            
            case Phases.MOVE:
                text = "choose your own minion and move one space"
                messageObject = Message.create(text);
                messageArrays.push(messageObject);

                break;

            case Phases.ATTACK:
                text = "choose foe minion and attack"
                messageObject = Message.create(text);
                messageArrays.push(messageObject);

                break;
        }


        //con los event Attack y demas , tendra como constructor diferente . Asi que haz una clase padre y cada uno tiene diferente constructor: phase normales tiene la clase padre, y luego hay sub clases con diferentes constructores necesarios. Y mira tambien del anterior projecto como hacer corte de texto story


       

        
        messageObject.parentTextArray = this.texts;

        //console.log(messageObject);
        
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