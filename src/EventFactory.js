


export default class EventFactory {  //////////////DESPUES DE LA DEMO


        constructor (deckEvent)
        {
            this.deckEvent = deckEvent;
            //console.log(eventData);
        }
    
        createEvent (eventCardId)
        {
            let event;
            let eventCardId; ///el objeto evento ya dado desde el deck
            let nameEn;
            let nameEu;
            let category;
            let cardDescriptionEn;
            let cardDescriptionEu;
            letdeckEvent
            let type;
            let quantity;
    
            let smallBorder;
            let bigBorder;
            let smallImg;
            let bigImg;
    
            let attributes = [];
            let attack;
            let defense;
            let hp;
            let block; 
            let durability;
            let turnForUse;
            let amount;
          
    
    
    
            for (let i = 0; i < this.deckEvent.length; ++i)
            {
                         
                if (cardId === this.cardData[i].cardsid) ///cada cardId va a un constante (inicio de cardId del primero y tambien saca del ultimo)
                {
                    category = this.cardData[i].category
                
                    switch(category)
                    {

                        case "event": ///in this demo only statsChangers are available  

                        ///y poner deckEvent[i], los extras que quieres
    
                            eventCardId = this.deckEvent[i].cardsId;
                            nameEn = this.deckEvent[i].nameEn;
                            nameEu = this.deckEvent[i].nameEu;
                            cardDescriptionEn = this.deckEvent[i].cardDescriptionEn;
                            cardDescriptionEu = this.deckEvent[i].cardDescriptionEu;
                            rarity = this.deckEvent[i].rarity;
                            quantity = this.deckEvent[i].quantity;
    
                            smallBorder = this.deckEvent[i].border_small;
                            bigBorder = this.deckEvent[i].border_big;
                            smallImg = this.deckEvent[i].img_small;
                            bigImg = this.deckEvent[i].img_big;
    s
                            card = new StatsChangers (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity, quantity,smallImg,bigImg, attack, defense);
            
                            break;

                        case "weapon":

                            cardId = this.deckEvent[i].cardsid;
                            nameEn = this.deckEvent[i].card_nameen;
                            nameEu = this.deckEvent[i].card_nameeu;
                            cardDescriptionEn = this.deckEvent[i].card_descriptionen;
                            cardDescriptionEu = this.deckEvent[i].card_descriptioneu;
                            rarity = this.deckEvent[i].rarity;
                            quantity = this.deckEvent[i].quantity;
                            type = this.deckEvent[i].type;
                            attributes = this.deckEvent[i].attributes;
                            attack = attributes[0].atk;
                            block = attributes[1].blk;
                            durability = attributes[2].dur;
                            turnForUse = attributes[3].turns_for_use;
                            amount = attributes[4].amount;
    
                            smallBorder = this.deckEvent[i].border_small;
                            bigBorder = this.deckEvent[i].border_big;
                            smallImg = this.deckEvent[i].img_small;
                            bigImg = this.deckEvent[i].img_big;
                            
                            
                            card = new Weapon (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, rarity, quantity, type, attack, block, durability, turnForUse, amount,smallImg,bigImg)
                          
                            break;
    
    
    
                        case "joseph":
    
                            cardId = this.deckEvent[i].cardId;
                            nameEn = this.deckEvent[i].nameEn;
                            nameEu = this.deckEvent[i].nameEu;
                            cardDescriptionEn = this.deckEvent[i].cardDescriptionEn;
                            cardDescriptionEu = this.deckEvent[i].cardDescriptionEu;
                            quantity = this.deckEvent[i].quantity;
                            smallBorder = this.deckEvent[i].smallBorder;
                            bigBorder = this.deckEvent[i].bigBorder;
                            smallImg = this.deckEvent[i].smallImg;
                            bigImg = this.deckEvent[i].bigImg;
    
                            card = new Joseph (cardId, nameEn, nameEu, category, cardDescriptionEn, cardDescriptionEu, quantity,smallImg,bigImg);

                            break;
    
    

                        //case "temporal_event"

                        //despues de la demo

                        //case "spell_Book_event"

                        //case "effects_On_Grid"
                        
    
                    }
    
                }
             
            }
            
            return event;   
        }
    
    
   
}