import Phase from "./Phase.js"
import EventFactory from "./EventFactory.js";
import EventAttack from "./EventAttack.js";
export default class Attack extends Phase {
    constructor(name, attackerGrid, defenderGrid, attackerMinions, defenderMinions) {
        super(name);

        this.attackerGrid = attackerGrid;
        this.defenderGrid = defenderGrid;
        this.attackerMinions = attackerMinions;
        this.defenderMinions = defenderMinions;
    }

    execute() {      
  
        if(this.attackerMinions.isAnyCardSelected() && this.defenderMinions.isAnyCardSelected()){
            console.log("a");
            let attackerMinion = this.attackerMinions.getCardSelected();
            let defenderMinion = this.defenderMinions.getCardSelected();
            // let attackerCell = this.attackerGrid.getCellSelected();
            // let defenderCell = this.attackerGrid.getCellSelected();
            // if(this.isPosibleToAttack(attackerMinion, defenderMinion)){
                console.log("Attacking");
                // let factoryEvent = new EventFactory (arrayDecks);
                let eventAttack = new EventAttack("attack", attackerMinion, defenderMinion); //"attack" lo utilizamos mediante constantes???

                console.log(this.defenderMinions.deck.length);

                

                eventAttack.execute();

                for (let i = 0; i < this.defenderMinions.deck.length; i++){

                    if (this.defenderMinions.deck[i].hp <= 0){
                    this.defenderMinions.deck.splice(i,1)
                    }
                }

                return true;
                
            // }
        }
        return false;
    }

    isPosibleToAttack(attackerMinion, defenderMinion){

        let distanceX = (attackerMinion.xPos + attackerMinion.xSize); 
        let distanceY = (attackerMinion.yPos + attackerMinion.ySize); 


        if (attackerMinion.weapon === undefined){

            if(distanceX < 100 && distanceX > - 100 && distanceY < 200 && distanceY > - 200 ){
                console.log("posible");
                return true;
            }
        }

        else if (attackerMinion.weapon.type === melee){
            if(distanceX < 100 && distanceX > - 100 && distanceY < 200 && distanceY > - 200 ){
                console.log("posible");
                return true;
            }
        }

        else if (attackerMinion.weapon.type === range){
            if(distanceX < 200 && distanceX > - 200 && distanceY < 400 && distanceY > - 400 ){
                console.log("posible");
                return true;
            }
        }
        else{
            console.log("distance x" + distanceX);
            console.log("distance y" + distanceY);
            console.log("not posible");
            return false;
        }
    }
}