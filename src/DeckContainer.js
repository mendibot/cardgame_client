import Deck from "./Deck.js";

export default class DeckContainer 
{

    //constructor (cardData)
    //{
        //this.cardData = cardData;
    //}

    createDecks (cardData)
    {
        const deckGeneral = Deck.createGeneralDeck(cardData);

        for (let i = 0 ; i < deckGeneral.length; i++)
        {
            category = deckGeneral[i].category;
            card = deckGeneral[i];

            switch(category)
        {
            case "minion":
                deckMinion.push(card)
                break;

            case "events":
                deckEvents.push(card)
                break

        }

        }

        ///return arrayDecks
        
    }

}


//////////luego coge random deckMInion y deckEvent y repartelo en plan random

///en game vamos a tener un array de decks (cardHand 1, cardHand 2, deckCommon, deckDismissed vacio)