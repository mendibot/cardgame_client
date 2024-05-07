import CardFactory from "../Cards/CardFactory.js";
import { CardStates } from "../Constants.js";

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

        let cardId = 0;
        let id = 0;
        let quantity;

        ////////////////////////////////////////////////////////

        for (let i = 1; i <= cardData.length; i++)
        {
            cardId++;
            
            card = factory.createCard(cardId); //en console saldra este de extra y no tendra id
            
            quantity = card.quantity;
           


            for (let j = 0; j < quantity; j++) 
            {
                id++;
                card = factory.createCard(cardId); //salen las cantidades exactas quitando el create de arriba y con su id
                card.id = id;
                generalDeck.push(card);
            }
        }

        ///////////////////////////////////////////////////////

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
            if (this.deck[i].state != CardStates.PREPARED && this.deck[i].state != CardStates.EVENT_USED && this.deck[i].state != CardStates.EVENT_USING)
            {
                if (this.deck[i].zoomState === CardStates.HIDDEN){
                    this.deck[i].zoomState = CardStates.HIDDEN;
                }
                else{
                    this.deck[i].state = CardStates.NOT_SELECTED;
                    this.deck[i].zoomState = CardStates.NOT_SELECTED;
                }
                
            }
            if (this.deck[i].state === CardStates.EVENT_USING){
                this.deck[i].zoomState = CardStates.NOT_SELECTED;
                this.deck[i].state = CardStates.PREPARED;
            }
            
        }

     
    }

    setAllCardsNotSelectedEndOfTurn() ////se llama desde class card is seria: (card.parentDeck).isAnyCardSelected() y el card.parentDeck seria el objeto deck que queremos y dentro de ese objeto deck pues sacamos el atriburto que tenee dentro this.deck
    {

        for(let i = 0;i < this.deck.length ;i++){  
            if (this.deck[i].state != CardStates.PREPARED && this.deck[i].state != CardStates.EVENT_USED && this.deck[i].state != CardStates.USING)
            {

                this.deck[i].state = CardStates.NOT_SELECTED;
                this.deck[i].zoomState = CardStates.NOT_SELECTED;

            }   
            if (this.deck[i].state === CardStates.EVENT_USING){
                this.deck[i].zoomState = CardStates.NOT_SELECTED;
                this.deck[i].state = CardStates.PREPARED;
            }         
        }

     
    }


    isAnyCardZoom() ////se llama desde class card is seria: (card.parentDeck).isAnyCardSelected() y el card.parentDeck seria el objeto deck que queremos y dentro de ese objeto deck pues sacamos el atriburto que tenee dentro this.deck
    {

        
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

    

    isAnyEventUsingCard()
    {
        let isCardStatsChanging = false;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.EVENT_USING)
            {
                
                isCardStatsChanging = true;

            }
            
            
        }

        return isCardStatsChanging; 
    }
    getEventUsingCard()
    {
        let card;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.EVENT_USING)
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
        let j = 0;

        for(let i = 0;i < this.deck.length ;i++){  
            
            if (this.deck[i].state === CardStates.EVENT_USED)
            {
                
                eventUsed[j] = this.deck[i];
                j++;
            }
            
            
        }

        return eventUsed; 
    }


    findSelectedEventInMinion(selectedEvent)
    {
        let affectedMinion;

        for (let j = 0; j < this.deck.length; ++j)
            {
                for (let k = 0; k < this.deck[j].events.length; ++k)
                {
                        
                    if (this.deck[j].events[k].parentEventCard === selectedEvent) ///busca aqui el parentDeck porqwue vento id se puede repetir
                        {
                            affectedMinion = this.deck[j];
                        }
                        
                }
                
            }

        return affectedMinion;

    }



   
    
}
