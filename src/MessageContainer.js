import {Phases} from "./Constants.js";
import Message from "./Message.js";

export default class MessageContainer{
    constructor (textos)
    {
        this.textos = textos;
    }

    static createTextPhases ()
    {

        const messageArrays = [];
        let textos = [];
        let id = 0;
        let text = [];
        let messageObject;

                id = Phases.SELECT_PHASE;
                text = ["select a phase"];
                messageObject = Message.create(text, id);
                messageArrays.push(messageObject);


        
                id = Phases.PHASE_1;
                text = ["choose a weapon from your hand and put it in your preparation area"];
                messageObject = Message.create(text, id);
                messageObject.cutInHalf(35);
                messageArrays.push(messageObject);

                
            
                id = Phases.PHASE_2;
                text = ["choose your own minion and move one space"]
                messageObject = Message.create(text, id);
                messageArrays.push(messageObject);

                
            
                id = Phases.PHASE_3;
                text = ["choose a prepared weapon and apply to one of your minions"]
                messageObject = Message.create(text, id);
                messageArrays.push(messageObject);

               

                id = Phases.PHASE_4;
                text = ["choose foe minion and attack"]
                messageObject = Message.create(text, id);
                messageArrays.push(messageObject);


                id = Phases.PHASE_DISCARD;
                text = ["discard a card from your hand"];
                messageObject = Message.create(text, id);
                messageObject.cutInHalf(35);
                messageArrays.push(messageObject);
               
    


        //con los event Attack y demas , tendra como constructor diferente . Asi que haz una clase padre y cada uno tiene diferente constructor: phase normales tiene la clase padre, y luego hay sub clases con diferentes constructores necesarios. Y mira tambien del anterior projecto como hacer corte de texto story

    
        
        textos = messageArrays;

        return new MessageContainer(textos);
        
    }

    static updateTexts()
    {
        return this.texts;
    }

    static returnArray()
    {
        return this.texts;
    }

    findId(id)
    {
        let message;

        for (let i = 0; i < this.textos.length; ++i)
        {
            if (this.textos[i].id === id)
            {
                message = this.textos[i];
            }

        }

        return message;
    }

    offRestIds(id)
    {
        let message;

        for (let i = 0; i < this.textos.length; ++i)
        {
            if (this.textos[i].id === id)
            {
                message = this.textos[i];
                message.mode = "ON";
            }

            else{
                message = this.textos[i];
                message.mode = "OFF";      
            }

        }

    }



}