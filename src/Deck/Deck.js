import CardFactory from "../Cards/CardFactory.js";
import { CardStates } from "../Constants.js";

export default class Deck {

    constructor (deck)
    {
        this.deck = deck;
    }
    

    static createGeneralDeck(cardData, assets) //creara el mazo general con todas las cartas y STATIC no hay objetos creados de antes (se hace dentro de la funcion pero es local function)
    {
        let card;
        const generalDeck = [];
        const factory = new CardFactory(cardData, assets);
        let cardId = 0;
        let id = 0;
        let quantity;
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
        return generalDeck;
    }
    


    getCardSelected() {
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].state === CardStates.SELECTED) {
                return this.deck[i];
            }
        }
        return undefined;
    }
    

    setDeck(card,deck) ////para la modificacion de los deck en cada fase
    {
        card.parentDeck = deck;
    }

   

    isAnyCardSelected() {
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].state === CardStates.SELECTED) {
                return true;
            }
        }
        return false;
    }

    isAnyCardZoomSelected() {
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].zoomState === CardStates.SELECTED) {
                return true;
            }
        }
        return false;
    }
    

    setAllCardsNotSelectedInPhase() {
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].state !== CardStates.PREPARED &&
                this.deck[i].state !== CardStates.EVENT_USED &&
                this.deck[i].state !== CardStates.EVENT_USING &&
                this.deck[i].state !== CardStates.EQUIPPING) {
                if (this.deck[i].zoomState === CardStates.HIDDEN) {
                    this.deck[i].zoomState = CardStates.HIDDEN;
                } else {
                    this.deck[i].state = CardStates.NOT_SELECTED;
                    this.deck[i].zoomState = CardStates.NOT_SELECTED;
                }
            }
            if (this.deck[i].state === CardStates.EVENT_USING) {
                this.deck[i].zoomState = CardStates.NOT_SELECTED;
                this.deck[i].state = CardStates.PREPARED;
            }
            if (this.deck[i].state === CardStates.EQUIPPING) {
                this.deck[i].zoomState = CardStates.NOT_SELECTED;
                this.deck[i].state = CardStates.PREPARED;
            }
        }
    }
    

    setAllCardsNotSelectedEndOfTurn() {
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].state !== CardStates.PREPARED &&
                this.deck[i].state !== CardStates.EVENT_USED &&
                this.deck[i].state !== CardStates.USING) {
                this.deck[i].state = CardStates.NOT_SELECTED;
                this.deck[i].zoomState = CardStates.NOT_SELECTED;
            }
            if (this.deck[i].state === CardStates.EVENT_USING) {
                this.deck[i].zoomState = CardStates.NOT_SELECTED;
                this.deck[i].state = CardStates.PREPARED;
            }
        }
    }
    

    isAnyCardZoom() {
        let isCardZoom = false;
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].zoomState === CardStates.ZOOM) {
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

    isAnyCardEquipping() {
        let isCardEquipping = false;
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].state === CardStates.EQUIPPING) {
                console.log(this.deck[i]);
                isCardEquipping = true;
                break;
            }
        }
        return isCardEquipping; 
    }
    isAnyCardUsing() {
        let isCardEquipping = false;
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].state === CardStates.EVENT_USING) {
                console.log(this.deck[i]);
                isCardEquipping = true;
                break;
            }
        }
        return isCardEquipping; 
    }

    getCardEquipping() {
        let cardEquipping;
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].state === CardStates.EQUIPPING) {
                cardEquipping = this.deck[i];
                break;
            }
        }
        return cardEquipping; 
    }    

    getCardHover() {
        let card;
        for (let i = 0; i < this.deck.length; i++) {
            if (this.deck[i].state === CardStates.HOVER) {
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
            if (!isNaN(this.deck[index].modifiedBaseHp)) { 
                life += this.deck[index].modifiedBaseHp;
                
            }
        }
        
        return life;
    }

    isAnyJosephSelected() {
        let isAnyJosephSelected = false;
    
        for (let i = 0; i < this.deck.length; i++) {  
            if (this.deck[i].state === CardStates.SELECTED && this.deck[i].category === "joseph") {
                isAnyJosephSelected = true;
                break;
            }
        }
    
        return isAnyJosephSelected;
    }
    

    getJoseph() {
        let joseph;
    
        for (let i = 0; i < this.deck.length; i++) {  
            if (this.deck[i].state === CardStates.SELECTED && this.deck[i].category === "joseph") {
                joseph = this.deck[i];
                break;
            }
        }
    
        return joseph;
    }
    

    

    isAnyEventUsingCard() {
        let isCardStatsChanging = false;
    
        for (let i = 0; i < this.deck.length; i++) {  
            if (this.deck[i].state === CardStates.EVENT_USING) {
                isCardStatsChanging = true;
                break;
            }
        }
    
        return isCardStatsChanging; 
    }
    
    getEventUsingCard() {
        let card;
    
        for (let i = 0; i < this.deck.length; i++) {  
            if (this.deck[i].state === CardStates.EVENT_USING) {
                card = this.deck[i];
                break;
            }
        }
        return card; 
    }
    
    isAnyEventUsed() {
        let isEventUsed = false;
    
        for (let i = 0; i < this.deck.length; i++) {  
            if (this.deck[i].state === CardStates.EVENT_USED) {
                isEventUsed = true;
                break;
            }
        }
    
        return isEventUsed; 
    }
    
    getEventUsed() {
        let eventUsed = [];
    
        for (let i = 0; i < this.deck.length; i++) {  
            if (this.deck[i].state === CardStates.EVENT_USED) {
                eventUsed.push(this.deck[i]);
            }
        }
    
        return eventUsed; 
    }
    


    findSelectedEventInMinion(selectedEvent) {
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

    isAnySelectedEventInMinion(selectedEvent) {
        let isAnyAffectedMinion = false;

        for (let j = 0; j < this.deck.length; ++j)
            {
                for (let k = 0; k < this.deck[j].events.length; ++k)
                {
                        
                    if (this.deck[j].events[k].parentEventCard === selectedEvent) ///busca aqui el parentDeck porqwue vento id se puede repetir
                        {
                            isAnyAffectedMinion = true;
                        }
                        
                }
                
            }

        return isAnyAffectedMinion;

    }  
    
}
