


createDecks (CardData)
{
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
    
}



//////////luego coge random deckMInion y deckEvent y repartelo en plan random

///en game vamos a tener un array de decks (cardHand 1, cardHand 2, deckCommon, deckDismissed vacio)