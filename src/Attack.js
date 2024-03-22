import Minion from "./Minion.js";
import Phase from "./Phase.js"
class Attack extends Phase {
    constructor(name, actionsAllowed, attackerMinion, defenderMinion) {
        super(name, actionsAllowed);
        this.attackerMinion = attackerMinion;
        this.defenderMinion = defenderMinion;
    }


    execute()
    {
        update()
        {
            updateX;
            updateCards();
            //...............
        

            if(tableMinionDeck[currentTurn].anyArrayMinionSelected() && tableMinionDeck[contrary].isAnyFoeSelected() && tableMinionDeck[currentTurn].isInRange())
            {
                let minionAttacker = tabelMinionDeck[currentTurn].giveSelectedMinion();
                let minionDefender = tableMinionDeck[currentTurn].giveSelectedMinion();
                let weaponToEqquip = eventPreparation[currentTurn].giveSelectedWeapon();
                
                eventAttack = new EventAttack(minionAttacker, minionDefender, weaponToEqquip)

                eventAttack.execute();
            }
        }
    }

    damageCalculation() {
        // Implementar cálculo de daño

        let D20 = Math.floor(Math.random() * 20) + 1;
        let damage;
        switch(this.attackerMinion.weapon.type){
            case undefined:
                if (D20 <= 3){
                    damage = Math.floor((this.attackerMinion.attack) - this.defenderMinion.defense) / 2;
                }
                else if (D20 >= 18){
                    damage = Math.floor((this.attackerMinion.attack) - this.defenderMinion.defense) * 1.5;
                }
                else{
                    damage = Math.floor((this.attackerMinion.attack) - this.defenderMinion.defense);
                }
                break;

            case melee:
                if (D20 <= 3){
                    damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 1.1^this.attackerMinion.weapon.turnForUse - this.defenderMinion.defense) / 2;
                }
                else if (D20 >= 18){
                    damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 1.1^this.attackerMinion.weapon.turnForUse - this.defenderMinion.defense) * 1.5;
                }
                else{
                    damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 1.1^this.attackerMinion.weapon.turnForUse - this.defenderMinion.defense);
                }
                break;

            case range:
                if (D20 <= 3){
                    damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.7 * 1.1^this.attackerMinion.weapon.turnForUse - this.defenderMinion.defense) / 2;
                }
                else if (D20 >= 18){
                    damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.7 * 1.1^this.attackerMinion.weapon.urnForUse - this.defenderMinion.defense) * 1.5;
                }
                else{
                    damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.7 * 1.1^this.attackerMinion.weapon.turnForUse - this.defenderMinion.defense);
                }
                break;

        }
        return damage;
        

    }

    attackerWeaponDurabilityReduction() {
        // Implementar reducción de durabilidad de arma
        let D20 = Math.floor(Math.random() * 20) + 1;
        let durReduction;
        let amounReduction;
        switch(this.attackerMinion.weapon.amount){
            case null:
                if (D20 <= 3){
                    durReduction = 2;
                }
                else if (D20 >= 18){
                    durReduction = 0;
                }
                else{
                    durReduction = 1;
                }

                return durReduction;

            default:
                if (D20 <= 3){
                    amounReduction  = 2;
                }
                else if (D20 >= 18){
                    durReduction = 0;
                    let luck = Math.floor(Math.random() * 2) + 1;
                    if (luck === 1){
                        amounReduction  = 1;
                    }
                    else{
                        amounReduction  = 0
                    }
                }
                else{
                    amounReduction  = 1;
                }

                return amounReduction;
        }
    }
}