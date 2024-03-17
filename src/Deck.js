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

        const factory = new CardFactory(cardData);
        let cardId= 0;
        console.log(cardData.length);
        for (let i = 1; i <= cardData.length; i++)
        {
            
            cardId ++; //saca todos los Id con el length del array del database
            
            card = factory.createCard(cardId); //le mando el pedido (cardId) a la factoria de cartas y este me devuelve la carta
            for (let j = 0; j < card.quantity; j++)
            {
            generalDeck.push(card); //todas las cartas las meto en una general deck
            }
        }

        return generalDeck;
        
    }
}