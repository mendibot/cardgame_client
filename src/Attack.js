import Minion from "./Minion.js";
import Phase from "./Phase.js"
class Attack extends Phase {
    constructor(name, actionsAllowed, attackerMinion, defenderMinion, attackerWeapon, defenderWeapon) {
        super(name, actionsAllowed);
        this.attackerMinion = attackerMinion;
        this.defenderMinion = defenderMinion;
        this.attackerWeapon = attackerWeapon;
        this.defenderWeapon = defenderWeapon;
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
                    damage = Math.floor((this.attackerMinion.attack + this.attackerWeapon.attack) * 1.1^this.attackerWeapon.turnForUse - this.defenderMinion.defense) / 2;
                }
                else if (D20 >= 18){
                    damage = Math.floor((this.attackerMinion.attack + this.attackerWeapon.attack) * 1.1^this.attackerWeapon.turnForUse - this.defenderMinion.defense) * 1.5;
                }
                else{
                    damage = Math.floor((this.attackerMinion.attack + this.attackerWeapon.attack) * 1.1^this.attackerWeapon.turnForUse - this.defenderMinion.defense);
                }
                break;

            case range:
                if (D20 <= 3){
                    damage = Math.floor((this.attackerMinion.attack + this.attackerWeapon.attack) * 0.7 * 1.1^this.attackerWeapon.turnForUse - this.defenderMinion.defense) / 2;
                }
                else if (D20 >= 18){
                    damage = Math.floor((this.attackerMinion.attack + this.attackerWeapon.attack) * 0.7 * 1.1^this.attackerWeapon.turnForUse - this.defenderMinion.defense) * 1.5;
                }
                else{
                    damage = Math.floor((this.attackerMinion.attack + this.attackerWeapon.attack) * 0.7 * 1.1^this.attackerWeapon.turnForUse - this.defenderMinion.defense);
                }
                break;

        }

        

    }

    weaponDurabilityReduction() {
        // Implementar reducción de durabilidad de arma
    }
}