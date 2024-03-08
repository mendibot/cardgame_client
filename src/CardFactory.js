import Minion from "./Minion.js";
import Event from "./Event.js";
import Character from "./Character.js";


constructor (cardData)
{
    this.cardData = cardData;
}

createCard ()
{
    let cardId;
    let nameEn;
    let nameEu;
    let category;
    let cardDescriptionEn;
    let cardDEscriptionEu;
    let rarity;
    let type;



    for (let i = 0; i < this.CardData.length; ++i)
    {
        if (category === this.weaponData[i].category)
        {
            cardId;
        }
    }
    
}


































export default class CardFactory 
{

create(category)
{
    let cardType;

    switch (category)
    {
        case "minion":
    
            createMinionCard(name, description, );
            break;

        case "events":

            createEventCard(name, description);
            break;

        case "characters":

            createCharacterCard(name,description);
            break;

    }

    return cardType;
     
}

createMinion();

createEvent();

createCharacter();



   
    
        