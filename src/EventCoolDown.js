import { CardStates } from "./Constants.js";
import Events from "./Events.js";

export default class EventCoolDown extends Events
{
    constructor(name, weaponInPreparation) 
    {
    super (name);

    
        this.weaponInPreparation = weaponInPreparation;
        // console.log(this.weaponInPreparation);
    }


    execute()
    {

        // console.log("ejecuta cool down");

        if (this.weaponInPreparation.deck.length > 0)
        {
            // console.log(this.weaponInPreparation.deck[0].turnForUse);
        }

    
        for (let i = 0; i < this.weaponInPreparation.deck.length; i++)
        {
            console.log(this.weaponInPreparation.deck);

            
            // if (this.weaponInPreparation.deck[i].turnForUse === 0)
            // {
            //     this.weaponInPreparation.deck[i].state = CardStates.PREPARED;
            // } ////SI PONEMOS ALGUN EVENTO QUE BAJE DE TURNO DE USO

            if (this.weaponInPreparation.deck[i].turnForUse > 0)
            {
                // console.log("bajado de turno");
                this.weaponInPreparation.deck[i].turnForUse --;

                
                if (this.weaponInPreparation.deck[i].turnForUse === 0)
                {
                    this.weaponInPreparation.deck[i].state = CardStates.PREPARED;
                }

            }

            
        }

        console.log(this.weaponInPreparation.deck);


        if (this.weaponInPreparation.deck.length > 0)
        {
            // console.log(this.weaponInPreparation.deck[0].turnForUse);
            // console.log(this.weaponInPreparation.deck[0].state);
        }
    }
}