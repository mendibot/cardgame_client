import Deck from "./Deck.js";

export default class DeckContainer 
{

    constructor ()
    {
        this.arrayDecks;
        this.objectEvent;
        this.characterObjectDeck;
        this.handPlayer1;
        this.handPlayer2;
        this.startMinionDeck1;
        this.startMinionDecks2;
        this.boardMinionsDeck1;
        this.boardMinionsDeck2;
        this.minionPlayer1;
        this.minionPlayer2;
        this.prepareEventDeck1;
        this.prepareEventDeck2;
    }

    static createDecks(cardData, assets) {
        const deckMinion = [];
        const deckEvents = [];
        const deckCharacter = [];
    
        const minions1 = [];
        const minions2 = [];
        const minionDecks = [];
    
        const tableMinions1 = [];
        const tableMinions2 = [];
        const startMinionsDeck = [];
    
        const hands = [];
    
        const hand1 = [];
        const hand2 = [];
    
        const playableCharactersDeck = [];
    
        const prepDeck = [];
        const prepDeck2 = [];
    
        const boardDeck = [];
        const boardDeck2 = [];
    
        const generalDeck = Deck.createGeneralDeck(cardData, assets);
    
        for (let i = 0; i < generalDeck.length; i++) {
            const card = generalDeck[i];
            switch (card.category) {
                case "minion":
                    deckMinion.push(card);
                    break;
                case "event":

                case "weapon":

                case "joseph":
                    deckEvents.push(card);
                    break;
                case "character":
                    deckCharacter.push(card);
                    break;
            }
        }
    
        for (let i = 0; i < 5; i++) {
            let random = Math.floor(Math.random() * deckEvents.length);
            hand1.push(deckEvents.splice(random, 1)[0]);
            random = Math.floor(Math.random() * deckEvents.length);
            hand2.push(deckEvents.splice(random, 1)[0]);
        }
    
        const deckEvent = [];
        const objectEvent = new Deck(deckEvents);
        deckEvent.push(objectEvent);
        hands.push(new Deck(hand1));
        hands.push(new Deck(hand2));
    
        const tempMinions = [];
        for (let i = 0; i < 6; i++) {
            let minion = Math.floor(Math.random() * deckMinion.length);
            while (deckMinion[minion].hp !== 10) {
                minion = Math.floor(Math.random() * deckMinion.length);
            }
            tempMinions.push(deckMinion[minion]);
            deckMinion.splice(minion, 1);
        }
    
        const reps1 = tempMinions.length;
        for (let i = 0; i < reps1 / 2; i++) {
            tableMinions1.push(tempMinions.shift());
            tableMinions2.push(tempMinions.shift());
        }
    
        startMinionsDeck.push(new Deck(tableMinions1));
        startMinionsDeck.push(new Deck(tableMinions2));
    
        const reps2 = deckMinion.length;
        for (let i = 0; i < reps2 / 2; i++) {
            minions1.push(deckMinion.shift());
            minions2.push(deckMinion.shift());
        }
    
        minionDecks.push(new Deck(minions1));
        minionDecks.push(new Deck(minions2));
        
        let temp = 0;
        let character = 0;

        for (let i = 0; i < 2; i++){
            while (character === temp){
                character = Math.floor(Math.random() * 4);
            }
            temp = character;
            playableCharactersDeck.push(deckCharacter[character])
        }          
    
        let charactersDeck = [];
        charactersDeck.push(new Deck(playableCharactersDeck));
    
        const preparationDeck = [];
        preparationDeck.push(new Deck(prepDeck));
        preparationDeck.push(new Deck(prepDeck2));
    
        const boardMinionDeck = [];
        boardMinionDeck.push(new Deck(boardDeck));
        boardMinionDeck.push(new Deck(boardDeck2));

        const joseph = [];
        const joseph1 = [];
        const joseph2 = [];
        joseph.push(new Deck(joseph1));
        joseph.push(new Deck(joseph2));

        const arrayDecks = [deckEvent, charactersDeck, hands, minionDecks, startMinionsDeck, preparationDeck, boardMinionDeck, joseph];
        
        for (let i = 0; i < arrayDecks.length; i++) {
            for (let j = 0; j < arrayDecks[i].length; j++) {
                const deck = arrayDecks[i][j];
                console.log(deck);
                for (let k = 0; k < deck.deck.length; k++) {
                    const card = deck.deck[k];
                    card.setParentDeck(deck);
                }
            }
        }
        return arrayDecks;
    }
}
