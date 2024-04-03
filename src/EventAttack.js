

export default class EventAttack extends Events
{
    constructor(name, myMinion, foeMinion, weaponSelected) 
    {
    super (name);

    
        this.myMinion = myMinion;
        this.foeMinion = foeMinion;
        this.weaponSelected = weaponSelected;
    }


    execute()
    { 
        this.myMinion.attack = this.myMinion.atk + this.weaponSelected.atk ///cambia valor minion atk
        this.foeMinion.life = this.foeMinion.life - (this.myMinion.atk + this.weaponSelected.atk);
    }
}