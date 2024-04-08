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
        let startMinionsDeck = [];

        const hands = [];

        const hand1 = [];
        const hand2 = [];

        const playableCharactersDeck = [];

        let prepDeck = [];

        const boardDeck = [];

    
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


        let deckEvent = [];
        this.objectEvent = new Deck (deckEvents);

        //////////////////assign Parent Deck////////////////////////////

        for (let i = 0; i < this.objectEvent.deck.length; i++)
        {
            this.objectEvent.deck[i].setParentDeck(this.objectEvent);
            
         
        }

        ////////////////////////////////////////////////////////////////
        
        deckEvent.push(this.objectEvent);

        /////add origin Deck to the cards////////////////////
        /*for (let i = 0; i < this.deckObjectEvent.deck.length; i++)
        {
            card = this.deckObjectEvent.deck[i];
            card.setParentDeck(this.deckObjectDeck) //añadir de argumento this porque los objetos todavia no estan creados
         
        }*/

        ///////////////////////////


          /*/////add origin Deck to the cards////////////////////
          for (let i = 0; i < hand1.length; i++)
          {
              hand1[i].parentDeck = hand1;
          }*/

        //hands.push(hand1);
        this.handPlayer1 = new Deck (hand1);
        
        /////add origin Deck to the cards////////////////////
        for (let i = 0; i < this.handPlayer1.deck.length; i++)
        {
            this.handPlayer1.deck[i].setParentDeck(this.handPlayer1);
            
         
        }
        //////////////////////////////////////////////////////

        //this.parentDeck.bind(handPlayer1);
        hands.push(this.handPlayer1);

        

        this.handPlayer2 = new Deck (hand2);

        for (let i = 0; i < this.handPlayer2.deck.length; i++)
        {
            this.handPlayer2.deck[i].setParentDeck(this.handPlayer2);
            
         
        }
        //////////////////////////////////////////////////////

        hands.push(this.handPlayer2);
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
        this.startMinionDeck1= new Deck (tableMinions1);

        /////////assign parentDeck////////////////////////////////
        for (let i = 0; i < this.startMinionDeck1.deck.length; i++)
        {
            this.startMinionDeck1.deck[i].setParentDeck(this.startMinionDeck1);
            
         
        }
        //////////////////////////////////////////////////////

        startMinionsDeck.push(this.startMinionDeck1);
        
        //tableMinionsDeck.push(tableMinions2);
        this.startMinionDeck2 = new Deck (tableMinions2);

        /////////assign parentDeck////////////////////////////////
        for (let i = 0; i < this.startMinionDeck2.deck.length; i++)
        {
            this.startMinionDeck2.deck[i].setParentDeck(this.startMinionDeck2);
            
         
        }
        //////////////////////////////////////////////////////

        startMinionsDeck.push(this.startMinionDeck2);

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
        this.minionPlayer1 = new Deck (minions1);

        /////////assign parentDeck////////////////////////////////
        for (let i = 0; i < this.minionPlayer1.deck.length; i++)
        {
            this.minionPlayer1.deck[i].setParentDeck(this.minionPlayer1);
            
         
        }
        //////////////////////////////////////////////////////

        minionDecks.push(this.minionPlayer1);

        //minionDecks.push(minions2);
        this.minionPlayer2 = new Deck (minions2);

        /////////assign parentDeck////////////////////////////////
        for (let i = 0; i < this.minionPlayer2.deck.length; i++)
        {
            this.minionPlayer2.deck[i].setParentDeck(this.minionPlayer2);
            
         
        }
        //////////////////////////////////////////////////////
        minionDecks.push(this.minionPlayer2);

        //random characte asignation

        let temp = 0;
        let character = 0;

        for (let i = 0; i < 2; i++){
            while (character === temp){
                character = Math.floor(Math.random() * 4);
            }
            temp = character;
            playableCharactersDeck.push(deckCharacter[character])
        }
           
        let charactersDeck = []
        
        this.characterObjectDeck = new Deck (playableCharactersDeck);

        /////////assign parentDeck////////////////////////////////
        for (let i = 0; i < this.characterObjectDeck.deck.length; i++)
        {
            this.characterObjectDeck.deck[i].setParentDeck(this.characterObjectDeck);
            
         
        }
        //////////////////////////////////////////////////////

        charactersDeck.push(this.characterObjectDeck); 


        ///////////////create 2 decks of event preparation Deck//////////////////////

        let preparationDeck = [];


        /////prepareDeck1
        prepDeck = [playableCharactersDeck[0]];

        this.prepareEventDeck1 = new Deck (prepDeck);

         /////////assign parentDeck////////////////////////////////
         for (let i = 0; i < this.prepareEventDeck1.deck.length; i++)
         {
             this.prepareEventDeck1.deck[i].setParentDeck(this.prepareEventDeck1);
             
          
         }
         //////////////////////////////////////////////////////

        preparationDeck.push(this.prepareEventDeck1);

        ///////prepareDeck2


        this.prepareEventDeck2 = new Deck (prepDeck); //prepDeck2???


        /////////assign parentDeck////////////////////////////////
         for (let i = 0; i < this.prepareEventDeck2.deck.length; i++)
         {
             this.prepareEventDeck2.deck[i].setParentDeck(this.prepareEventDeck2);
             
          
         }
         //////////////////////////////////////////////////////

        preparationDeck.push(this.prepareEventDeck2);
   


        /////////////////////CREATE PLAYING IN ACTION BOARD MINIONS///////////////////////////////////


        let boardMinionDeck = [];


        /////prepareDeck1

        this.boardMinionDeck1 = new Deck (boardDeck);

         /////////assign parentDeck////////////////////////////////
         for (let i = 0; i < this.boardMinionDeck1.deck.length; i++)
         {
             this.boardMinionDeck1.deck[i].setParentDeck(this.boardMinionDeck1);
             
          
         }
         //////////////////////////////////////////////////////

        boardMinionDeck.push(this.boardMinionDeck1);

        ///////boardMinion2


        this.boardMinionDeck2 = new Deck (boardDeck); //prepDeck2???


        /////////assign parentDeck////////////////////////////////
         for (let i = 0; i < this.boardMinionDeck2.deck.length; i++)
         {
             this.boardMinionDeck2.deck[i].setParentDeck(this.boardMinionDeck2);
             
          
         }
         //////////////////////////////////////////////////////

        boardMinionDeck.push(this.boardMinionDeck2);
          



            //player1CharacterDeck.push(deckCharacter[character]);


    

        

        ////////////////////////crea los objetos deck y metelos en el array como objeto deck//////////////



        this.arrayDecks = [ deckEvent,charactersDeck, hands, minionDecks, startMinionsDeck, preparationDeck, boardMinionDeck]; ////////const??????? //en los calculos no cojas deckEvent
        //this.arrayDecks???????????

        //this.setAllParentDeck.bind(this);
        let hola = [];
        //console.log(hola[0]);
        
        console.log(this.arrayDecks);//deck[0] no se puede porque daria error    
        
        return this.arrayDecks;
       
        
    }  

    setAllParentDeck()
    {
        let card;

        for (let i = 0; i < this.arrayDecks.length; i++)
        {
            for (let j = 0; j < this.arrayDecks[i].length; j++)
            {
                for (let k = 0; k < this.arrayDecks[i][j].deck.length; k++)
                {
                    card = this.arrayDecks[i][j].deck[k];
                    card.setParentDeck(this.arrayDecks[i][j]);

                }
            }
        }
    }


    setParentDeck(objectDeck)
    {
        for (let i = 0; i < objectDeck.length; i++)
        {
            objectDeck.deck[i].parentDeck = objectDeck;
        }
    }

    

}


//////////luego coge random deckMInion y deckEvent y repartelo en plan random

///en game vamos a tener un array de decks (cardHand 1, cardHand 2, deckCommon, deckDismissed vacio)  