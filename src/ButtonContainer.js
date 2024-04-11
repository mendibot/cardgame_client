import Button from "./Button.js";

export default class ButtonContainer 
{

    constructor ()
    {
        this.arrayButtons;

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

        return this.arrayButtons;
    }



}