import Button from "./Button.js";
import { ButtonStates } from "../Constants.js";

export default class ButtonContainer 
{

    constructor (arrayButtons)
    {
        this.arrayButtons = arrayButtons;

        this.phaseButons;
    }

    static createButtons(){

        const skipButon = Button.create(1500, 175, 120, 60, "SKIP");
        const prepareEventButon = Button.create(1500, 250, 120, 60, "PREPARE");
        const moveButon = Button.create(1500, 325, 120, 60, "MOVE");
        const playEventButon = Button.create(1500, 400, 120, 60, "PLAY EVENT");
        const attackButon = Button.create(1500, 475, 120, 60, "ATTACK");
        const defenceButton = Button.create(600, 475, 240, 120, " NOT DEFEND");
        const notDefenceButton = Button.create(1200, 475, 240, 120, "DEFEND");

        this.phaseButons = [skipButon, prepareEventButon, moveButon, playEventButon, attackButon]
        let defendButtons = [defenceButton,notDefenceButton]

        this.arrayButtons = [this.phaseButons,defendButtons]

        return new ButtonContainer (this.arrayButtons);
    }

    isAnyButtonSelected(){

        let isAnyButtonSelected = false;
        
        for(let i = 0; i < this.arrayButtons.length; i++){
            for(let j = 0; j < this.arrayButtons[i].length; j++){
                if (this.arrayButtons[i][j].state === ButtonStates.SELECTED){
                    isAnyButtonSelected = true;
                    break;
                }
            }
        }

        return isAnyButtonSelected;
    } 

}