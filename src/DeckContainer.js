import Deck from "./Deck.js";

export default class DeckContainer 
{

    //constructor (cardData)
    //{
        //this.cardData = cardData;
    //}

    static createDecks (cardData) ////la funcion splice cuando se utiliza???? y STATIC porque no hay objetos creados de antes
    {
        let arrayDecks = []; //array de objetos decks y no puede ser CONST !!!!!!
        const deckMinion = [];
        const deckEvents = [];
        const deckCharacter = [];

        const deckMinionsPlayers = [];

        const minions1 = [];
        const minions2 = [];

        const hands = [];

        const hand1 = [];
        const hand2 = [];

        //const deckCommon = []
        let category;
        let card;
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

            case "event":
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

        deckEvents.sort(() => Math.random() - 0.5);
        deckMinion.sort(() => Math.random() - 0.5);
        deckCharacter.sort(() => Math.random() - 0.5);

        for (let i = 0; i < 5; i++){
            hand1.push(deckEvents[0]);
            deckEvents.splice(0,1);
            hand2.push(deckEvents[0]);
            deckEvents.splice(0,1);
        }

        hands.push(hand1);
        hands.push(hand2);


        for (let i = 0; i < 10; i++){
            minions1.push(deckMinion[6]);
            deckMinion.splice(6,1);
            minions2.push(deckMinion[6]);
            deckMinion.splice(6,1);
        }

        deckMinionsPlayers.push(minions1);
        deckMinionsPlayers.push(minions2);


        arrayDecks = [deckMinion, deckEvents, deckCharacter, hands, deckMinionsPlayers];
        console.log(arrayDecks);
        
        return arrayDecks;
        
    }  

}


//////////luego coge random deckMInion y deckEvent y repartelo en plan random

///en game vamos a tener un array de decks (cardHand 1, cardHand 2, deckCommon, deckDismissed vacio)  