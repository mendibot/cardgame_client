import Phase from "./Phase.js"
class Attack extends Phase {
    constructor(name, actionsAllowed, attackerMinion, defenderMinion, weaponAtk, weaponBlock) {
        super(name, actionsAllowed);
        this.attackerMinion = attackerMinion;
        this.defenderMinion = defenderMinion;
        this.weaponAtk = weaponAtk;
        this.weaponBlock = weaponBlock;
    }

    damageCalculation() {
        // Implementar cálculo de daño
    }

    weaponDurabilityReduction() {
        // Implementar reducción de durabilidad de arma
    }
}