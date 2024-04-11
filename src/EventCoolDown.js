import { CardStates } from "./Constants.js";
import Events from "./Events.js";

export default class EventCoolDown extends Events
{
    constructor(name, weaponInPreparation) 
    {
    super (name);

    
        this.weaponInPreparation = weaponInPreparation;
    }


    execute()
    {


        for (let i = 0; i < this.weaponInPreparation.length; i++)
        {
            if (this.weaponInPreparation[i].turnOfUse === 0)
            {
                this.weaponInPreparation[i].state = CardStates.PREPARED;
            }

            else 
            {
                this.weaponInPreparation[i].turnOfUse --;
            }
            
        }
    }
}