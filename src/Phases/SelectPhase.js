import Phase from "./Phase.js"
import {ButtonStates} from "../Constants.js";


export default class SelectPhase extends Phase {
    constructor(name, phases, buttons, messages) {
        super(name);
        this.phases         = phases;
        this.buttons        = buttons;
        this.messages       = messages;
        this.countdownTexts = -1;
    }

    execute() {
        let phase = -1;
        for (let i = 0; i < this.buttons.length; ++i) {
            if (this.buttons[i].state === ButtonStates.SELECTED) {
                phase = i;         
            }
        }
        return phase;
    }
    
}