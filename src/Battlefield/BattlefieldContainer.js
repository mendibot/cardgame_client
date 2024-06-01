import { Battlefield, State } from "../Constants.js";
import Timer from "../Time/Timer.js";
import BattlefieldCard from "./BattlefieldCard.js";
import globals from "../globals.js";

export default class BattlefieldContainer {
    constructor(assets, canvas, messages, timer, battlefieldArray,camara){
        this.assets = assets;
        this.canvas = canvas;
        this.messages = messages;
        this.timer = timer;
        this.battlefieldArray = battlefieldArray;
        this.index = 0;
        this.camara = camara;
    }

    static create (assets, canvas, messages,camara){
        let timer = new Timer (1, 0.1);
        const battlefieldArray = [];
        const battlefieldCardJoseph = BattlefieldCard.create(assets.ImageBigArray[4 - 1], assets.borderImgBigArray[4 - 1], messages[0], canvas.width / 10 + 85, canvas.height / 10, timer); ///texto es un objeto message e x/y son pos para draw image
        const AitostusWithJoseph = BattlefieldCard.create(assets.ImageBigArray[27 - 1], assets.borderImgBigArray[27 - 1], messages[1], canvas.width / 2 + 200, canvas.height / 10, timer);
        const PazusWithJoseph = BattlefieldCard.create(assets.ImageBigArray[11 - 1], assets.borderImgBigArray[11 - 1], messages[2], canvas.width / 2 + 200, canvas.height / 10, timer);
        const AldakusWithJoseph = BattlefieldCard.create(assets.ImageBigArray[26 - 1], assets.borderImgBigArray[26 - 1], messages[3], canvas.width / 2 + 200, canvas.height / 10, timer);
        const OzantusWithJoseph = BattlefieldCard.create(assets.ImageBigArray[12 - 1], assets.borderImgBigArray[12 - 1], messages[4], canvas.width / 2 + 200, canvas.height / 10, timer);                                 
        const battlefieldArrayJoseph = [battlefieldCardJoseph, AitostusWithJoseph, PazusWithJoseph, AldakusWithJoseph, OzantusWithJoseph] ///estos y de los demas casos se crean en otra clase
        battlefieldArray.push(battlefieldArrayJoseph);

        const Waiter = BattlefieldCard.create(assets.ImageBigArray[28 - 1], assets.borderImgBigArray[28 - 1], messages[5], canvas.width / 10 + 85, canvas.height / 10, timer);
        const OzantusWithWaiter = BattlefieldCard.create(assets.ImageBigArray[12 - 1], assets.borderImgBigArray[12 - 1], messages[6], canvas.width / 2 + 200, canvas.height / 10, timer);
        const battlefieldArrayWaiterOzantus = [Waiter, OzantusWithWaiter];
        battlefieldArray.push(battlefieldArrayWaiterOzantus);

        const Waiter1 = BattlefieldCard.create(assets.ImageBigArray[28 - 1], assets.borderImgBigArray[28 - 1], messages[7], canvas.width / 10 + 85, canvas.height / 10, timer);
        const PazusWithWaiter = BattlefieldCard.create(assets.ImageBigArray[11 - 1], assets.borderImgBigArray[11 - 1], messages[8], canvas.width / 2 + 200, canvas.height / 10, timer);
        const battlefieldArrayWaiterPazus = [Waiter1, PazusWithWaiter];
        battlefieldArray.push(battlefieldArrayWaiterPazus);

        const Waiter2 = BattlefieldCard.create(assets.ImageBigArray[28 - 1], assets.borderImgBigArray[28 - 1], messages[9], canvas.width / 10 + 85, canvas.height / 10, timer);
        const AldakusWithWaiter = BattlefieldCard.create(assets.ImageBigArray[26 - 1], assets.borderImgBigArray[26 - 1], messages[10], canvas.width / 2 + 200, canvas.height / 10, timer);
        const battlefieldArrayWaiterAldakus = [Waiter2, AldakusWithWaiter];
        battlefieldArray.push(battlefieldArrayWaiterAldakus);

        const Waiter3 = BattlefieldCard.create(assets.ImageBigArray[28 - 1], assets.borderImgBigArray[28 - 1], messages[11], canvas.width / 10 + 85, canvas.height / 10, timer);
        const AitostusWithWaiter = BattlefieldCard.create(assets.ImageBigArray[27 - 1], assets.borderImgBigArray[27 - 1], messages[12], canvas.width / 2 + 200, canvas.height / 10, timer);
        const battlefieldArrayWaiterAitostus = [Waiter3, AitostusWithWaiter];
        battlefieldArray.push(battlefieldArrayWaiterAitostus);

        const Lukretia = BattlefieldCard.create(assets.ImageBigArray[9 - 1], assets.borderImgBigArray[9 - 1], messages[13], canvas.width / 10 + 85, canvas.height / 10, timer);
        const battlefieldArrayLukretia = [Lukretia];
        battlefieldArray.push(battlefieldArrayLukretia);

        const Chair = BattlefieldCard.create(assets.ImageBigArray[10 - 1], assets.borderImgBigArray[10 - 1], messages[14], canvas.width / 10 + 85, canvas.height / 10, timer);
        const battlefieldArrayChair = [Chair];
        battlefieldArray.push(battlefieldArrayChair);

        const XG = BattlefieldCard.create(assets.ImageBigArray[5 - 1], assets.borderImgBigArray[5 - 1], messages[15], canvas.width / 10 + 85, canvas.height / 10, timer);
        const battlefieldArrayXG = [XG];
        battlefieldArray.push(battlefieldArrayXG);

        const Angelo = BattlefieldCard.create(assets.ImageBigArray[8 - 1], assets.borderImgBigArray[8 - 1], messages[16], canvas.width / 10 + 85, canvas.height / 10, timer);
        const battlefieldArrayAngelo = [Angelo];
        battlefieldArray.push(battlefieldArrayAngelo);

        

        return new BattlefieldContainer (assets, canvas, messages, timer, battlefieldArray, camara)
    }


    update (battleId) {
        this.timer.update();
        let done;
        
        let battlefieldCards = this.battlefieldArray[battleId]; 
        battlefieldCards[0].toPrint = true;

        done = battlefieldCards[this.index].execute(); //ejecuta aqui la carta necesaria que se quiere en el render
        
        if (done === true) {
            if (this.index === this.battlefieldArray[battleId].length -1){
                    this.index = 0;
                    globals.gameState = State.PLAYING;
                }
            else {
                this.index ++
                if (this.index > 1) {battlefieldCards[this.index -1].toPrint = false}
                battlefieldCards[this.index].toPrint = true;
            }   
        }                
    }
}
