import Minion from "./Minion.js";
import Event from "./Event.js";
import Character from "./Character.js";


constructor (cardData)
{
    this.cardData = cardData;
}

createCard (idCard)
{
    let card;
    let cardId;
    let nameEn;
    let nameEu;
    let category;
    let cardDescriptionEn;
    let cardDescriptionEu;
    let rarity;
    let type;
    let attributes = [];



    for (let i = 0; i < this.cardData.length; ++i)
    {
        if (cardId === this.cardData[i])
        {
            category = this.cardData[i].category
        
            switch(category)
            {
                case "minion":

                cardId = cardData[i].cardId;
                nameEn = cardData[i].nameEn;
                nameEu = cardData[i].nameEu;
                cardDescriptionEn = cardData[i].cardDescriptionEn;
                cardDescriptionEu = cardData[i].cardDescriptionEu;
                rarity = cardData[i].rarity;
                type = cardData[i].type;
                attributes = cardData[i].attributes;

                card = new Minion (cardId, nameEn, nameEu, cardDescriptionEn, cardDescriptionEu, rarity, type, attack, defend,);
                break;



                case "event":

                cardId = cardData[i].cardId;
                nameEn = cardData[i].nameEn;
                nameEu = cardData[i].nameEu;
                cardDescriptionEn = cardData[i].cardDescriptionEn;
                cardDescriptionEu = cardData[i].cardDescriptionEu;
                rarity = cardData[i].rarity;
                type = cardData[i].type;
                attributes = cardData[i].attributes;

                card = new Event (cardId, nameEn, nameEu, cardDescriptionEn, cardDescriptionEu, rarity, type);
                break;
                

            }

        }
        

        return card; 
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



   
    
        