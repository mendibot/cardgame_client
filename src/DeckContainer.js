import Deck from "./Deck.js";

export default class DeckContainer 
{

    //constructor (cardData)
    //{
        //this.cardData = cardData;
    //}

    createDecks (cardData) ////la funcion splice cuando se utiliza????
    {
        const arrayDecks = []; //array de objetos decks
        const deckMinion = [];
        const deckEvents = [];
        const deckCharacter = [];
        //const deckCommon = []
        const deckGeneral = Deck.createGeneralDeck(cardData); //crea la baraja general 

        for (let i = 0 ; i < deckGeneral.length; i++) //reparte la baraja general en diferentes decks segun category y demás
        {
            category = deckGeneral[i].category; //coge cada carta de la baraja general y metelo en la baraja correspondiente
            card = deckGeneral[i];

            switch(category)
        {
            case "minion":
                deckMinion.push(card)
                break;

            case "events":
                deckEvents.push(card)
                break;

            case "weapon":
                deckEvents.push(card);
                break;

            case "character":
                deckCharacter.push(card);
                break;

            case "joseph":
                deckEvents.push(card);
                break;

        }

        }

        arrayDecks = [deckMinion, deckEvents, deckCharacter];

        return arrayDecks;
        
    }

}


//////////luego coge random deckMInion y deckEvent y repartelo en plan random

///en game vamos a tener un array de decks (cardHand 1, cardHand 2, deckCommon, deckDismissed vacio)  