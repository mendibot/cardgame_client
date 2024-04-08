import Phase from "./Phase.js"
export default class Attack extends Phase {
    constructor(name, attackerGrid, defenderGrid, attackerMinions, defenderMinions) {
        super(name);

        this.attackerGrid = attackerGrid;
        this.defenderGrid = defenderGrid;
        this.attackerMinions = attackerMinions;
        this.defenderMinions = defenderMinions;
    }

    execute() {      
        console.log("asdasdasd");
        if(this.attackerMinions.isAnyCardSelected() && this.defenderMinions.isAnyCardSelected()){
          
            if (this.grid.isAnyCellSelected()) {
                let attackerMinion = this.attackerMinions.getCardSelected();
                let defenderMinion = this.defenderMinions.getCardSelected();
                let attackerCell = this.attackerGrid.getCellSelected();
                let defenderCell = this.attackerGrid.getCellSelected();
                if(this.isPosibleToAttack(attackerMinion, attackerCell)){
                    console.log("Attacking");
                    let factoryEvent = new EventFactory (arrayDecks);
                    let eventAttack = factoryEvent.create("attack", attackerMinion, defenderMinion); //"attack" lo utilizamos mediante constantes???
                    eventAttack.execute();
                }
            }
        } 
    }

    isPosibleToAttack(attackerMinion, cell){

        let distanceX = (card.xPos + card.xSize) - (cell.xPos + cell.xSize); 
        let distanceY = (card.yPos + card.ySize) - (cell.yPos + cell.ySize); 

        if (attackerMinion.weapon.type === null || attackerMinion.weapon.type === melee){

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