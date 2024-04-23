import Events from "./Events.js";
export default class EventAttack extends Events
{
    constructor(name, attackerMinion, defenderMinion,defend) 
    {
    super (name);

        this.attackerMinion = attackerMinion;
        this.defenderMinion = defenderMinion;
        this.defend         = defend;

    }

    damageCalculation() {
        // Implementar cálculo de daño
        console.log("calculando daño");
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

            
        }
        else{

            switch(this.attackerMinion.weapon.type){
              
                case "melee":
                    if (D20 <= 3){
                        damage = Math.floor(((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * Math.pow(1.1, this.attackerMinion.weapon.baseTurnForUse) - this.defenderMinion.defense) / 2);
                    }
                    else if (D20 >= 18){
                        damage = Math.floor(((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * Math.pow(1.1, this.attackerMinion.weapon.baseTurnForUse) - this.defenderMinion.defense) * 1.5);
                    }
                    else{
                        damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * Math.pow(1.1, this.attackerMinion.weapon.baseTurnForUse) - this.defenderMinion.defense);
                    }

                    break;
    
                case "range":
                    if (D20 <= 3){
                        damage = Math.floor(((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.85 * Math.pow(1.1, this.attackerMinion.weapon.baseTurnForUse) - this.defenderMinion.defense) / 2);
                    }
                    else if (D20 >= 18){
                        damage = Math.floor(((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.85 * Math.pow(1.1, this.attackerMinion.weapon.baseTurnForUse) - this.defenderMinion.defense) * 1.5);
                    }
                    else{
                        damage = Math.floor((this.attackerMinion.attack + this.attackerMinion.weapon.attack) * 0.85 * Math.pow(1.1, this.attackerMinion.weapon.baseTurnForUse) - this.defenderMinion.defense);
                    }
                    
                    break;
          
                }
            }
            return damage ;
        }
        
       

        blocking(){
            if(this.defend){
                let D20 = Math.floor(Math.random() * 20) + 1;

                if(this.attackerMinion.weapon != undefined && this.defenderMinion.weapon.amount === null && this.attackerMinion.weapon.amount === null){
                    
                    if (D20 <= 3){
                        this.defenderMinion.weapon.durability -= Math.floor((this.attackerMinion.weapon.attack + Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block)*1.5);
                        this.attackerMinion.weapon.durability -= Math.ceil(this.defenderMinion.weapon.block / 2);
                        return Math.ceil(this.defenderMinion.weapon.block / 2);
                    }
                    else if (D20 >= 18){
                        this.attackerMinion.weapon.durability -= this.defenderMinion.weapon.block;
                        return Math.floor(this.defenderMinion.weapon.block * 1.5);
                    }
                    else{
                        this.defenderMinion.weapon.durability -= (this.attackerMinion.weapon.attack + Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block);
                        this.attackerMinion.weapon.durability -= Math.ceil(this.defenderMinion.weapon.block / 2);
                        return this.defenderMinion.weapon.block;
                    } 
                }
                else if(this.attackerMinion.weapon != undefined && this.defenderMinion.weapon.amount != null && (this.attackerMinion.weapon.amount != null ||  this.attackerMinion.weapon.amount === null)){
                    if (D20 <= 3){
                        this.defenderMinion.weapon.durability -= Math.floor((this.attackerMinion.weapon.attack + Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block)*1.5)
                        if (this.defenderMinion.weapon.durability <= 0){
                            this.defenderMinion.weapon.durability = this.defenderMinion.weapon.baseDurability;
                            this.defenderMinion.weapon.amount -= 1;
                        }
                        return Math.ceil(this.defenderMinion.weapon.block / 2);
                    }
                    else if (D20 >= 18){
                        return Math.floor(this.defenderMinion.weapon.block * 1.5);
                    }
                    else{
                        this.defenderMinion.weapon.durability -= (this.attackerMinion.weapon.attack + Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block);
                        if (this.defenderMinion.weapon.durability <= 0){
                            this.defenderMinion.weapon.durability = this.defenderMinion.weapon.baseDurability;
                            this.defenderMinion.weapon.amount -= 1;
                        }
                        
                        return this.defenderMinion.weapon.block;
                    }
                }
                else if(this.attackerMinion.weapon === undefined && this.defenderMinion.weapon.amount != null ){
                    if (D20 <= 3){
                        this.defenderMinion.weapon.durability -= Math.floor((this.attackerMinion.weapon.attack + Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block)*1.5)
                        if (this.defenderMinion.weapon.durability <= 0){
                            this.defenderMinion.weapon.durability = this.defenderMinion.weapon.baseDurability;
                            this.defenderMinion.weapon.amount -= 1;
                        }
                        return Math.ceil(this.defenderMinion.weapon.block / 2);
                    }
                    else if (D20 >= 18){
                        return Math.floor(this.defenderMinion.weapon.block * 1.5);
                    }
                    else{
                        this.defenderMinion.weapon.durability -= (this.attackerMinion.weapon.attack + Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block);
                        if (this.defenderMinion.weapon.durability <= 0){
                            this.defenderMinion.weapon.durability = this.defenderMinion.weapon.baseDurability;
                            this.defenderMinion.weapon.amount -= 1;
                        }
                        
                        return this.defenderMinion.weapon.block;
                    }
                }
                else if(this.attackerMinion.weapon != undefined && this.defenderMinion.weapon.amount === null && this.attackerMinion.weapon.amount != null){
                    if (D20 <= 3){
                        this.defenderMinion.weapon.durability -= Math.floor((this.attackerMinion.weapon.attack + Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block)*1.5);
                        return Math.ceil(this.defenderMinion.weapon.block / 2);
                    }
                    else if (D20 >= 18){
                        return Math.floor(this.defenderMinion.weapon.block * 1.5);
                    }
                    else{
                        this.defenderMinion.weapon.durability -= (this.attackerMinion.weapon.attack + Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block);
                        return this.defenderMinion.weapon.block;
                    }
                }
                else if (this.attackerMinion.weapon === undefined && this.defenderMinion.weapon.amount === null){
                    if (D20 <= 3){
                        this.defenderMinion.weapon.durability -= (Math.ceil(this.attackerMinion.attack * 1.5) - this.defenderMinion.weapon.block);
                        return Math.ceil(this.defenderMinion.weapon.block / 2);
                    }
                    else if (D20 >= 18){
                        return Math.floor(this.defenderMinion.weapon.block * 1.5);
                    }
                    else{
                        this.defenderMinion.weapon.durability -= (Math.ceil(this.attackerMinion.attack / 2) - this.defenderMinion.weapon.block);
                        return this.defenderMinion.weapon.block;
                    }
                }
                 
                
                
            }
            else {
                return 0;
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
        return damage ;
    }


}