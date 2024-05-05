import { CardStates } from "../Constants.js";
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


    
        for (let i = 0; i < this.weaponInPreparation.deck.length; i++)
        {
          

            
            // if (this.weaponInPreparation.deck[i].turnForUse === 0)
            // {
            //     this.weaponInPreparation.deck[i].state = CardStates.PREPARED;
            // } ////SI PONEMOS ALGUN EVENTO QUE BAJE DE TURNO DE USO

            if (this.weaponInPreparation.deck[i].turnForUse > 0)
            {
               
                this.weaponInPreparation.deck[i].turnForUse --;

                
                if (this.weaponInPreparation.deck[i].turnForUse === 0)
                {
                    this.weaponInPreparation.deck[i].state = CardStates.PREPARED;
                }

            }

            
        }

  

    }
}