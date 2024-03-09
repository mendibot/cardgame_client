import CardFactory from "./CardFactory";

let card;
let generalDeck = [];

createGeneralDeck(CardData) //creara el mazo general con todas las cartas
{
    const factory = new CardFactory(cardData);
    let idCard = 0;

    for (let i = 1; i < CardData.length; i++)
    {
        card = factory.createCard(idCard);
        generalDeck.push(card);
    }

    return generalDeck;
}