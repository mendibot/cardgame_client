import Phase from "./Phase.js";
import Message from "./Message.js";
import { Phases } from "./Constants.js";
export default class endOfTurn extends Phase {
    constructor(name, messages) {
        super(name);

        this.messages = messages;
        this.timing = false;
        this.countDown = -1;

    }

    execute(otherplayer){

        if (this.countDown === -1)
        {
            console.log("ejecutando fin turno")

            this.timing = true;
    
            let id = Phases.FINAL_TURN;
            let text = ["END OF THE TURN.   NOW, TURN OF " + otherplayer];
            let messageObject = Message.create(text, id);
            
            //messageObject.cutInHalf(35);

            console.log(messageObject);
            
            this.messages.textos.push(messageObject);
    
            this.countDown ++;

        }

   

   
    }

}