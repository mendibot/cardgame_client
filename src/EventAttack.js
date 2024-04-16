import Events from "./Events.js";
export default class EventAttack extends Events
{
    constructor(name, attackerMinion, defenderMinion) 
    {
    super (name);

        this.attackerMinion = attackerMinion;
        this.defenderMinion = defenderMinion;
    }

    damageCalculation() {
        // Implementar cálculo de daño

        let D20 = Math.floor(Math.random() * 20) + 1;
        let damage;

        if (this.attackerMinion.weapon === undefined){
            if (D20 <= 3){
                damage = Math.floor((this.attackerMinion.attack) - this.defenderMinion.defense) / 2;
            }
            else if (D20 >= 18){
                damage = Math.floor((this.attackerMinion.attack) - this.defenderMinion.defense) * 1.5;
            }
            else{
                damage = Math.floor((this.attackerMinion.attack) - this.defenderMinion.defense);
            }
            // console.log(D20);
            // console.log(damage);
            return damage;
        }
        else{
            switch(this.attackerMinion.weapon.type){
              
                case "melee":
                    if (D20 <= 3){
                        damage = Math.floor(((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * Math.pow(1.1, this.attackerMinion.weapon.turnForUse) - this.defenderMinion.defense) / 2);
                    }
                    else if (D20 >= 18){
                        damage = Math.floor(((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * Math.pow(1.1, this.attackerMinion.weapon.turnForUse) - this.defenderMinion.defense) * 1.5);
                    }
                    else{
                        damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * Math.pow(1.1, this.attackerMinion.weapon.turnForUse) - this.defenderMinion.defense);
                    }

                    // console.log(D20);
                    // console.log(damage);
                    break;
    
                case "range":
                    if (D20 <= 3){
                        damage = Math.floor(((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.7 * Math.pow(1.1, this.attackerMinion.weapon.turnForUse) - this.defenderMinion.defense) / 2);
                    }
                    else if (D20 >= 18){
                        damage = Math.floor(((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.7 * Math.pow(1.1, this.attackerMinion.weapon.turnForUse) - this.defenderMinion.defense) * 1.5);
                    }
                    else{
                        damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.7 * Math.pow(1.1, this.attackerMinion.weapon.turnForUse) - this.defenderMinion.defense);
                    }
                    // console.log(D20);
                    // console.log(damage);
                    break;
                    
            }
            return damage;
        }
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
                
                this.attackerMinion.weapon.durability -= durReduction;
                // console.log(durReduction);

                break;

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

                this.attackerMinion.weapon.amount -= amounReduction;
                // console.log(amounReduction);

                break;
        }
    }

    execute()
    { 

        let damage = Math.floor(this.damageCalculation());

        if (this.attackerMinion.weapon != undefined){
            this.attackerWeaponDurabilityReduction();
        }
        
        // console.log(damage );
        return damage;
    }


}