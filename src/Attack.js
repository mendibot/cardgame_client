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

        this.damageDealed;
    }

    execute() {      
  
        if(this.attackerMinions.isAnyCardSelected() && this.defenderMinions.isAnyCardSelected()){
            let attackerMinion = this.attackerMinions.getCardSelected();
            let defenderMinion = this.defenderMinions.getCardSelected();
            // let attackerCell = this.attackerGrid.getCellSelected();
            // let defenderCell = this.attackerGrid.getCellSelected();
            if(this.isPosibleToAttack(attackerMinion, defenderMinion)){
                console.log("Attacking");
                // let factoryEvent = new EventFactory (arrayDecks);
                let eventAttack = new EventAttack("attack", attackerMinion, defenderMinion); //"attack" lo utilizamos mediante constantes???               

                this.damageDealed = eventAttack.execute();

                defenderMinion.hp -= this.damageDealed;

                for (let i = 0; i < this.defenderMinions.deck.length; i++){

                    if (this.defenderMinions.deck[i].hp <= 0){
                    this.defenderMinions.deck.splice(i,1)
                    }
                }

                    if (attackerMinion.weapon.durability <= 0 || attackerMinion.weapon.amount <= 0){
                        attackerMinion.weapon = undefined;
                    }
                

                return true;
                
             }
        }
        return false;
    }

    returnDamageDealed(){
        return this.damageDealed;
    }

    isPosibleToAttack(attackerMinion, defenderMinion){

        let distanceX = (attackerMinion.xPos + attackerMinion.xSize) - (defenderMinion.xPos + defenderMinion.xSize); 
        let distanceY = (attackerMinion.yPos + attackerMinion.ySize) - (defenderMinion.yPos + defenderMinion.ySize); 


        if (attackerMinion.weapon === undefined){

            if(distanceX < 100 && distanceX > - 100 && distanceY < 300 && distanceY > - 300 ){
                console.log("posible");
                return true;
            }
        }

        else if (attackerMinion.weapon.type === "melee"){
            if(distanceX < 100 && distanceX > - 100 && distanceY < 300 && distanceY > - 300 ){
                console.log("posible");
                return true;
            }
        }

        else if (attackerMinion.weapon.type === "range"){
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