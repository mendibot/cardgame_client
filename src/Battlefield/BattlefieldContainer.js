import { Battlefield, State } from "../Constants.js";
import Timer from "../Time/Timer.js";
import BattlefieldCard from "./BattlefieldCard.js";
import globals from "../globals.js";

export default class BattlefieldContainer {
    constructor(assets, canvas, messages, timer, battlefieldArray){
        this.assets = assets;
        this.canvas = canvas;
        this.messages = messages;
        this.timer = timer;
        this.battlefieldArray = battlefieldArray;
        this.index = 0;
    }

    static create (assets, canvas, messages){
        let timer = new Timer (1, 0.1);
        const battlefieldArray = [];

        console.log(messages);
        const battlefieldCardJoseph = BattlefieldCard.create(assets.ImageBigArray[4 - 1], assets.borderImgBigArray[4 - 1], messages[0], canvas.width / 10 + 85, canvas.height / 10, timer); ///texto es un objeto message e x/y son pos para draw image
        const AitostusWithJoseph = BattlefieldCard.create(assets.ImageBigArray[27 - 1], assets.borderImgBigArray[27 - 1], messages[1], canvas.width / 2 + 200, canvas.height / 10, timer);
        const PazusWithJoseph = BattlefieldCard.create(assets.ImageBigArray[11 - 1], assets.borderImgBigArray[11 - 1], messages[2], canvas.width / 2 + 200, canvas.height / 10, timer);
        const AldakusWithJoseph = BattlefieldCard.create(assets.ImageBigArray[26 - 1], assets.borderImgBigArray[26 - 1], messages[3], canvas.width / 2 + 200, canvas.height / 10, timer);
        const OzantusWithJoseph = BattlefieldCard.create(assets.ImageBigArray[12 - 1], assets.borderImgBigArray[12 - 1], messages[4], canvas.width / 2 + 200, canvas.height / 10, timer);                                 


        const battlefieldArrayJoseph = [battlefieldCardJoseph, AitostusWithJoseph, PazusWithJoseph, AldakusWithJoseph, OzantusWithJoseph] ///estos y de los demas casos se crean en otra clase
        battlefieldArray.push(battlefieldArrayJoseph);



        return new BattlefieldContainer (assets, canvas, messages, timer, battlefieldArray)
    }


    update (battleId) {
        this.timer.update();
        //console.log(this.timer.value);
        let done;
        switch (battleId) {
            case Battlefield.JOSEPH:
                let battlefieldCards = this.battlefieldArray[battleId]; ///array de battlefieldCards objects de solo Joseph
                battlefieldCards[0].toPrint = true;

                done = battlefieldCards[this.index].execute(); //ejecuta aqui la carta necesaria que se quiere en el render
                
                if (done === true) {
                    console.log("funciona");
                    if (this.index === this.battlefieldArray[battleId].length -1){
                            globals.gameState = State.PLAYING;
                        }
                    else {
                        console.log("llega aqui");
                        this.index ++
                        if (this.index > 1) {battlefieldCards[this.index -1].toPrint = false}
                        battlefieldCards[this.index].toPrint = true;
                    }   
                }
                else {

                }
                break;

            // case BattlefieldCharacter: ///With Lucretia askiing for pazus like a dog ans pazus appears saying yes yes my lady
                
            //     break;

            // case BattleFieldWaiterWithAitostus: ///Anyone wants a drink? aitostus replies saying sorry I only drink onr barrel of kalimotxo per time

            //     break;

            // case BattleFieldWaiterWithAldakus: ///Has anyone have an spare chair? No one takes my chair

            //     break;

            // case BattlefieldWaiterWithPazus: ///Anyone can help moving the chair? pazus replies saying I can move the entire inn with my arms
            
            //     break;

            // case BattlefieldWaiterWithOzantus: ///

            //     break;
                    

        }
    }

}
