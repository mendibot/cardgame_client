import CardFactory from "./CardFactory.js";

export default class Deck {

    //constructor (cardData)
    //{
        //this.cardData = cardData;
    //}
    

    static createGeneralDeck(cardData) //creara el mazo general con todas las cartas y STATIC no hay objetos creados de antes (se hace dentro de la funcion pero es local function)
    {
        let card;
        const generalDeck = [];
        let repeats = 0;

        const factory = new CardFactory(cardData);
        let cardId= 0;
        for (let i = 0; i < cardData.length - 1; i++)
        {
            cardId ++; //saca todos los Id con el length del array del database
            for (let j = 0; j < cardData[cardId].quantity; j++){
                repeats++
                card = factory.createCard(cardId); //le mando el pedido (cardId) a la factoria de cartas y este me devuelve la carta
                card.cardId = repeats;
                generalDeck.push(card); //todas las cartas las meto en una general deck
            }
        }

        console.log(generalDeck);
        return generalDeck;

    }
}