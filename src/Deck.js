import CardFactory from "./CardFactory";

export default class Deck {

    //constructor (cardData)
    //{
        //this.cardData = cardData;
    //}
    

    createGeneralDeck(cardData) //creara el mazo general con todas las cartas
    {
        let card;
        const generalDeck = [];

        const factory = new CardFactory(cardData);
        let cardId= 0;

        for (let i = 1; i < this.cardData.length; i++)
        {
            cardId ++; //saca todos los Id con el length del array del database

            card = factory.createCard(cardId); //le mando el pedido (cardId) a la factoria de cartas y este me devuelve la carta
            generalDeck.push(card); //todas las cartas las meto en una general deck
        }

        return generalDeck;
    }
}