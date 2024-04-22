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

        //console.log(this.messages);

        ///crear texto aqui tambien
        ////cuando esta en esta fase , cuando le das al boton, simplemente te manda a esa fase y se ejecuta
        if (this.countdownTexts === -1) ///primero elimina todos los textos anteriores
        {
            
            
            if (this.messages.length === 0)
            {
                this.messages.splice(0);
                this.countdownTexts ++;
            }

            if (this.messages.length > 0)
            {
                for (let i = 0; i < this.messages.length; ++i)
                {
                    if (this.messages[i].timing === false)
                    {
                        index = this.messages.indexOf(this.messages[i]);
                        this.messages.splice(index, 1);

                    }

                }
                
                
                   
                    //this.countdownTexts ++;
                
            }
        }

        if (this.countdownTexts === 0) ///creamos los mensajes y cada mensaje tendra en orden numero ascendente
        {
            let texto = MessagePhases.create("Select a phase"); ////hay que hacer un split en x word

            texto.cutInHalf(35); ///si el texto es muy largo corta por la mitad

            this.messages.push(texto);

            this.countdownTexts ++; 
    
        }
            
            
            let phase = -1;

  

            for (let i = 0; i < this.buttons.length; ++i)
            {
                if (this.buttons[i].state === ButtonStates.SELECTED)
                {
                    phase = i;

                    for (let i = 0; i < this.messages.length; ++i)
                    {
                        this.messages[i].mode = "OFF";

                    }
                   

                    //this.countdownTexts = -1;
                    
                }

            }

           this.countdownTexts = -1;



            
            
    
            return phase
        
    }
}