import Button from "./Button.js";
import { ButtonStates } from "./Constants.js";

export default class ButtonContainer 
{

    constructor (arrayButtons)
    {
        this.arrayButtons = arrayButtons;

        this.phaseButons;
    }

    static createButtons(){

        const skipButon = Button.create(1500, 175, 100, 50, "SKIP");
        const prepareEventButon = Button.create(1500, 250, 100, 50, "PREPARE EVENT");
        const moveButon = Button.create(1500, 325, 100, 50, "MOVE");
        const playEventButon = Button.create(1500, 400, 100, 50, "PALY EVENT");
        const attackButon = Button.create(1500, 475, 100, 50, "ATTACK");

        this.phaseButons = [skipButon, prepareEventButon, moveButon, playEventButon, attackButon]

        this.arrayButtons = [this.phaseButons]

        return new ButtonContainer (this.arrayButtons);
    }

    isAnyButtonSelected(){

        let isAnyButtonSelected = false;
        
        for(let i = 0; i < this.arrayButtons.length; i++){
            for(let j = 0; j < this.arrayButtons[i].length; j++){
                if (this.arrayButtons[i][j].state = ButtonStates.SELECTED){
                    isAnyButtonSelected = true;
                    break;
                }
            }
            if (isAnyButtonSelected = true){
                break;
            }
        }

        return isAnyButtonSelected;
    } 

}