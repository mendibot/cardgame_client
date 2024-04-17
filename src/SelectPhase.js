import Phase from "./Phase.js"
import {CardStates, Phases, ButtonStates, State} from "./Constants.js";

export default class SelectPhase extends Phase {
    constructor(name, /*actionsAllowed,*/ phases, buttons, messages) {
        super(name/*, actionsAllowed*/);
        this.phases = phases;
        this.buttons = buttons;
        this.messages = messages;
    }

    execute() {

        ///crear texto aqui tambien
        ////cuando esta en esta fase , cuando le das al boton, simplemente te manda a esa fase y se ejecuta

            let phase = -1;

            console.log(this.buttons);

            for (let i = 0; i < this.buttons.length; ++i)
            {
                if (this.buttons[i].state === ButtonStates.SELECTED)
                {
                    phase = i;
                    console.log(phase);
                    
                }

            }
    
            return phase
        
    }
}