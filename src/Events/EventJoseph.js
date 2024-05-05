
import Events from "./Events.js";

export default class EventJoseph extends Events
{
    constructor(name, eventPreparation, eventPreparationFoe, boardDeckCurrent, boardDeckFoe) 
    {
    super (name);

    
        this.eventPreparation = eventPreparation;
        this.eventPreparationFoe = eventPreparationFoe;

        this.boardDeckCurrent = boardDeckCurrent;
        this.boardDeckFoe = boardDeckFoe;

        
    }


    execute ()
    {

        this.eventPreparation.deck.splice(0);
        this.eventPreparationFoe.deck.splice(0); ///recuerda haz un push a la baraja deckEvents para que se pueda volver a utilizar
        
        for (let i = 0; i < this.boardDeckCurrent.deck.length; ++i)
        {
            this.boardDeckCurrent.deck[i].weapon = null;
            
            if(this.boardDeckCurrent.deck[i].eventId.length > 0)
            {
                this.boardDeckCurrent.deck[i].eventId.splice(0);
            }
        }

        for (let i = 0; i < this.boardDeckFoe.deck.length; ++i)
        {
            this.boardDeckFoe.deck[i].weapon = null;

            if(this.boardDeckFoe.deck[i].eventId.length > 0)
            {
                this.boardDeckFoe.deck[i].eventId.splice(0);
            }
        }

        //splice minion eventId atributo array

    }

}