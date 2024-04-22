import Phase from "./Phase.js"
import {CardStates, Phases, ButtonStates, State} from "./Constants.js";
import MessagePhases from "./MessagePhases.js";

export default class SelectPhase extends Phase {
    constructor(name, /*actionsAllowed,*/ phases, buttons, messages) {
        super(name/*, actionsAllowed*/);
        this.phases = phases;
        this.buttons = buttons;
        this.messages = messages;
        this.countdownTexts = -1;
    }

    execute() {

        

       
       
            // if (this.countdownTexts === -1)
            // {
            //     message = this.messages.findId(Phases.PHASE_1);
            //     message.mode = "ON";
            //     this.countdownTexts ++;
            // }
            
            
            
            let phase = -1;

  

            for (let i = 0; i < this.buttons.length; ++i)
            {
                if (this.buttons[i].state === ButtonStates.SELECTED)
                {
                    phase = i;
                    this.countdownTexts = -1; ///reinicia textos          
                    
                }

            }

             
            
    
            return phase
        
    }
}