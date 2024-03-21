import Deck from "./Deck.js";

export default class DeckContainer 
{

    //constructor (cardData)
    //{
        //this.cardData = cardData;
    //}

    static createDecks (cardData) ////la funcion splice cuando se utiliza???? y STATIC porque no hay objetos creados de antes
    {
        let arrayDecks = []; //array de objetos decks y no puede ser CONST !!!!!!
        const deckMinion = [];
        const deckEvents = [];
        const deckCharacter = [];

        const minions1 = [];
        const minions2 = [];
        const minionDecks = [];

        const tableMinions1 = [];
        const tableMinions2 = [];
        const tableMinionsDeck = [];

        const hands = [];

        const hand1 = [];
        const hand2 = [];

        const playableCharactersDeck = [];

        //const deckCommon = []
        let category;
        let card;
        const deckGeneral = Deck.createGeneralDeck(cardData); //crea la baraja general 
       

        for (let i = 0 ; i < deckGeneral.length; i++) //reparte la baraja general en diferentes decks segun category y demás
        {
            category = deckGeneral[i].category; //coge cada carta de la baraja general y metelo en la baraja correspondiente
            card = deckGeneral[i];

            switch(category)
        {
            case "minion":
                deckMinion.push(card)
                break;

            // case "event":
            //     deckEvents.push(card)
            //     break;

            case "weapon":
                deckEvents.push(card);
                break;

            case "character":
                deckCharacter.push(card);
                break;

            // case "joseph":
            //     deckEvents.push(card);
            //     break;

        }

        }        

        //codigo para randomizar las cartas
        // deckCharacter.sort(() => Math.random() - 0.5);

        //Create the players hands

        // console.log(deckEvents);
        for (let i = 0; i < 5; i++){
            let random = Math.floor(Math.random() * deckEvents.length - 1)+ 1;
            hand1.push(deckEvents[random]);
            deckEvents.splice(random,1);
            random = Math.floor(Math.random() * deckEvents.length - 1)+ 1;
            hand2.push(deckEvents[random]);
            deckEvents.splice(random,1);

        }

        let deckEvent = new Deck (deckEvents);

        ///////////////////////////

        //hands.push(hand1);
        let handPlayer1 = new Deck (hand1);
        hands.push(handPlayer1);

        let handPlayer2 = new Deck (hand2);
        hands.push(handPlayer2);
        //hands.push(hand2);
        // console.log(hand1,hand2);

        //create the minions decks for the table
        let minion = 0;
        let tempMinions = [];
        for (let i = 0;i < 6; i++){
            minion = Math.floor(Math.random() * deckMinion.length);
            while(deckMinion[minion].hp != 10){
                minion = Math.floor(Math.random() * deckMinion.length);
            }
            tempMinions.push(deckMinion[minion])
            deckMinion.splice(minion,1);
        }

        const reps1 = tempMinions.length;
        for (let i = 0; i < reps1 / 2; i++){
            tableMinions1.push(tempMinions[0]);
            tempMinions.splice(0,1);
            tableMinions2.push(tempMinions[0]);
            tempMinions.splice(0,1);
        }

        //tableMinionsDeck.push(tableMinions1);
        let boardMinionDeck1 = new Deck (tableMinions1);
        tableMinionsDeck.push(boardMinionDeck1);
        
        //tableMinionsDeck.push(tableMinions2);
        let boardMinionDeck2 = new Deck (tableMinions2);
        tableMinionsDeck.push(boardMinionDeck2);

        //create the minions decks

        const reps2 = deckMinion.length;

        for (let i = 0; i < reps2 / 2; i++){
            minion = Math.floor(Math.random() * deckMinion.length);
            minions1.push(deckMinion[minion]);
            deckMinion.splice(minion,1);
            minion = Math.floor(Math.random() * deckMinion.length);
            minions2.push(deckMinion[minion]);
            deckMinion.splice(minion,1);
        }

        //minionDecks.push(minions1);
        let minionPlayer1 = new Deck (minions1);
        minionDecks.push(minionPlayer1);

        //minionDecks.push(minions2);
        let minionPlayer2 = new Deck (minions2);
        minionDecks.push(minionPlayer2);

        //random characte asignation

        let temp = 0;
        let character = 0;

        //for (let i = 0; i < 2; i++){
            while (character === temp){
                character = Math.floor(Math.random() * 4);
            }
            temp = character;

            let player1CharacterDeck = new Deck (deckCharacter[character]);
            playableCharactersDeck.push(player1CharacterDeck);



            //player1CharacterDeck.push(deckCharacter[character]);

            while (character === temp){
                character = Math.floor(Math.random() * 4);
            }
            temp = character;

            
            let player2CharacterDeck = new Deck (deckCharacter[character]);
            playableCharactersDeck.push(player2CharacterDeck);
            //player2CharacterDeck.push(deckCharacter[character]);


            

        



        

        ////////////////////////crea los objetos deck y metelos en el array como objeto deck//////////////



        arrayDecks = [ deckEvent,playableCharactersDeck, hands, minionDecks, tableMinionsDeck]; ////////const??????? //en los calculos no cojas deckEvent
        
        // console.log(arrayDecks);
        
        return arrayDecks;
       
        
    }  

    

}


//////////luego coge random deckMInion y deckEvent y repartelo en plan random

///en game vamos a tener un array de decks (cardHand 1, cardHand 2, deckCommon, deckDismissed vacio)  