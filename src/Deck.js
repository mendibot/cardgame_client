import CardFactory from "./CardFactory.js";
import { CardStates } from "./Constants.js";

export default class Deck {

    constructor (deck)
    {
        this.deck = deck;
    }
    

    static createGeneralDeck(cardData) //creara el mazo general con todas las cartas y STATIC no hay objetos creados de antes (se hace dentro de la funcion pero es local function)
    {
        let card;
        const generalDeck = [];

        const factory = new CardFactory(cardData);

        /*let cardId= 0;
        console.log(cardData.length);
        for (let i = 1; i <= cardData.length; i++)
        let cardId= 0;
        for (let i = 0; i < cardData.length - 1; i++)

        {
            cardId ++; //saca todos los Id con el length del array del database

            card = factory.createCard(cardId); //le mando el pedido (cardId) a la factoria de cartas y este me devuelve la carta
            generalDeck.push(card); //todas las cartas las meto en una general deck
        }*/

        let cardId = 0;
        let id = 0;
        let quantity;

        ////////////////////////////////////////////////////////

        for (let i = 1; i <= cardData.length; i++)
        {
            cardId++;
            //console.log(cardId);
            card = factory.createCard(cardId); //en console saldra este de extra y no tendra id
            console.log(card);
            quantity = card.quantity;
            //console.log(card);


            for (let j = 0; j < quantity; j++) 
            {
                id++;
                card = factory.createCard(cardId); //salen las cantidades exactas quitando el create de arriba y con su id
                card.id = id;
                generalDeck.push(card);
            }
        }

        ///////////////////////////////////////////////////////

        //console.log(generalDeck[5].id)
        // console.log(generalDeck);
        //this.generalDeck = generalDeck;
        return generalDeck;

    }


    getCardSelected() ///los decks serian deckMiononFoe, deckMinionCurrent.....
    {

        let cardSelected;

        for(let i = 0;i < this.deck.length ;i++){  

            if (this.deck[i].state === CardStates.SELECTED)
            {
                cardSelected = this.deck[i];
            }
            
        }

        return cardSelected; 
    }

    setDeck(card,deck) ////para la modificacion de los deck en cada fase
    {
        card.parentDeck = deck;
    }

   

    isAnyCardSelected() ////se llama desde class card is seria: (card.parentDeck).isAnyCardSelected() y el card.parentDeck seria el objeto deck que queremos y dentro de ese objeto deck pues sacamos el atriburto que tenee dentro this.deck
    {

        //console.log(this.deck);
        let isCardSelected = false;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.SELECTED)
            {
                
                isCardSelected = true;
                break;

            }
            
            
        }

        return isCardSelected; 
    }

    setAllCardsNotSelectedInPhase() ////se llama desde class card is seria: (card.parentDeck).isAnyCardSelected() y el card.parentDeck seria el objeto deck que queremos y dentro de ese objeto deck pues sacamos el atriburto que tenee dentro this.deck
    {
       
        for(let i = 0;i < this.deck.length ;i++){  
            if (this.deck[i].state != CardStates.PREPARED && this.deck[i].state != CardStates.EVENT_USED)
            {
                if (this.deck[i].zoomState === CardStates.HIDDEN){
                    this.deck[i].zoomState = CardStates.HIDDEN;
                }
                else{
                    this.deck[i].state = CardStates.NOT_SELECTED;
                    this.deck[i].zoomState = CardStates.NOT_SELECTED;
                }
                
            }
            
        }

     
    }

    setAllCardsNotSelectedEndOfTurn() ////se llama desde class card is seria: (card.parentDeck).isAnyCardSelected() y el card.parentDeck seria el objeto deck que queremos y dentro de ese objeto deck pues sacamos el atriburto que tenee dentro this.deck
    {

        for(let i = 0;i < this.deck.length ;i++){  
            if (this.deck[i].state != CardStates.PREPARED && this.deck[i].state != CardStates.EVENT_USED)
            {
        
            this.deck[i].state = CardStates.NOT_SELECTED;
            this.deck[i].zoomState = CardStates.NOT_SELECTED;
            }            
        }

     
    }


    isAnyCardZoom() ////se llama desde class card is seria: (card.parentDeck).isAnyCardSelected() y el card.parentDeck seria el objeto deck que queremos y dentro de ese objeto deck pues sacamos el atriburto que tenee dentro this.deck
    {

        ///console.log(this.deck);
        let isCardZoom = false;

        for(let i = 0;i < this.deck.length ;i++){  

            if (this.deck[i].zoomState === CardStates.ZOOM)
            {
                
                isCardZoom = true;
                break;

            }
            
            
        }

        return isCardZoom; 
    }

    getRandomCard(){
        let random = Math.floor(Math.random() * this.deck.length);
        return this.deck[random];
    }
    

    isNecesariToSteal(){

        if(this.deck.length < 5){
            return true
        }
        else{return false;}
    }

    howMuchCardsNeeded(){


        let howMuch = 5 - this.deck.length;
  
        
        return howMuch;

    }

    isAnyCardEquipping()
    {

        let isCardEquipping = false;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.EQUIPPING)
            {
                
                isCardEquipping = true;
                break;

            }
            
            
        }

        return isCardEquipping; 
    }

    

    

    getCardEquipping()
    {
        let cardEquipping;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.EQUIPPING)
            {
                
                cardEquipping = this.deck[i];
                break;

            }
            
            
        }

        return cardEquipping; 
    }

    getCardHover()
    {
        let card;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.HOVER)
            {
                
                card = this.deck[i];
                break;

            }
            
            
        }

        return card; 
    }

    SetAllCardToNormal()
    {
   

        for(let i = 0;i < this.deck.length ;i++){  
            
            this.deck[i].setCardNormal();

        }

    }
  
    getlifeplayer() {
        let life = 0; // Inicializa life con 0
        for (let index = 0; index < this.deck.length; index++) {
            if (!isNaN(this.deck[index].modifiedBaseHp)) { // Verifica si hp es un número válido 
                life += this.deck[index].modifiedBaseHp;
                
            }
        }
        
        return life;
    }

    isAnyJosephSelected()
    {
        let isAnyJosephSelected = false;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.SELECTED)
            {
                
                if (this.deck[i].category === "joseph")
                {
                    isAnyJosephSelected = true;
                    break;
                }
                

            }
            
            
        }

        return isAnyJosephSelected;

    }

    getJoseph()
    {
        let joseph;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.SELECTED)
            {
                
                if (this.deck[i].category === "joseph")
                {
                    joseph = this.deck[i];
                    break;
                }
                

            }
            
            
        }

        return joseph;


    }

    isAnyCardStatsChanging()
    {
        let isCardStatsChanging = false;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.STATSCHANGING)
            {
                
                isCardStatsChanging = true;

            }
            
            
        }

        return isCardStatsChanging; 
    }

    


    getStatsChangingCard()
    {
        let cardStatsChanging;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.STATSCHANGING)
            {
                
                cardStatsChanging = this.deck[i];
                

            }
            
            
        }

        return cardStatsChanging; 
    }

    isAnyCardEvent()
    {
        let isCardStatsChanging = false;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.USING)
            {
                
                isCardStatsChanging = true;

            }
            
            
        }

        return isCardStatsChanging; 
    }
    getEventCard()
    {
        let card;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.USING)
            {
                
                card = this.deck[i];
                

            }
            
            
        }

        return card; 
    }



    isAnyEventUsed()
    {
        let isEventUsed = false;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.EVENT_USED)
            {
                
                isEventUsed = true;

            }
            
            
        }

        return isEventUsed; 
    }

    


    getEventUsed()
    {
        let eventUsed = [];

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.EVENT_USED)
            {
                
                eventUsed[i] = this.deck[i];
                console.log(eventUsed);
                

            }
            
            
        }

        return eventUsed; 
    }


    findSelectedEventInMinion(selectedEvent)
    {
        let affectedMinion;

        for (let i = 0; i < this.deck.length; ++i)
        {
            for (let j = 0; j < this.deck[i].eventId.length; ++j)
            {
                if (this.deck[i].eventId[j] === selectedEvent.id)
                {
                    affectedMinion = this.deck[i]
                }

            }
            
        }

        return affectedMinion;

    }



   
    
}
