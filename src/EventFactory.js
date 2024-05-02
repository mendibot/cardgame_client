import EventJoseph from "./EventJoseph.js";
import EventCoolDown from "./EventCoolDown.js";
import EventAttack from "./EventAttack.js";
import EventStatsChanger from "./EventStatsChangers.js";
import EventDuration from "./EventDuration.js";
import GraseBarrel from "./GraseBarrel.js";


export default class EventFactory {  //////////////DESPUES DE LA DEMO


        constructor (arrayDeck,gridsArray)
        {
            this.arrayDeck = arrayDeck; //lo coge desde Game (this.deckArray)
            this.gridsArray = gridsArray;
        }
    
        createEvent (name, currentTurn, otherPlayer, condition)
        {
            
            let event;
            let minionAttacker;
            let minionDefender;
            let tableMinionDeck = this.arrayDeck[6]; 
            let eventPreparation = this.arrayDeck[5][currentTurn];


            let starterDeckCurrent = this.arrayDeck[4][currentTurn];
            let starterDeckFoe = this.arrayDeck[4][otherPlayer];
            let boardDeckCurrent = this.arrayDeck[6][currentTurn];
            let boardDeckFoe = this.arrayDeck[6][otherPlayer];
            
            let boardGrid =  this.gridsArray;
  
            let weaponsInPreparation = [];
            let deckEvents = this.arrayDeck[0][0];
            let foeSelectedMinion;
            
    
            
                
                    switch(name)
                    {

                        case "attack": ///in this demo only statsChangers are available  

                        ///y poner deckEvent[i], los extras que quieres
    
                        minionAttacker = tableMinionDeck[currentTurn].giveSelectedMinion();
                        minionDefender = tableMinionDeck[currentTurn].giveSelectedMinion();
                        
                        event = new EventAttack(name, minionAttacker, minionDefender); //mejor desde factory esto
            
                            break;

                        case "coolDown":

                        // for (let i = 0; i < this.eventPreparation.deck.length; ++i) //esto en la factory
                        // {
                        //     if (eventPreparation[i].category === weapon)
                        //     {
                        //         weaponsInPreparation.push(eventPreparation[i]);
                        //     }
                        // }

                        event = new EventCoolDown(name, eventPreparation); //en vez de new haz desde factory

                        //haz un for del eventPreparation deck y coge todos los que son weapon y bajale un turno de uso (los que se pueda eeee if 0 already then no)  
                            
                        
                            break;

                        case "eventDuration":

                            event = new EventDuration(name, deckEvents, eventPreparation, boardDeckCurrent, boardDeckFoe, condition)

                            break;

                        case "joseph":
   

                        event = new EventJoseph (name, starterDeckCurrent, starterDeckFoe, boardDeckCurrent, boardDeckFoe)

                            break;

                        
                        case "statsChanger":


                            let selectedEvent = eventPreparation.getStatsChangingCard();

                            if (selectedEvent.type === "buff")
                            {
                                let currentSelectedMinion = boardDeckCurrent.getCardSelected();
                                event = new EventStatsChanger (name, selectedEvent, currentSelectedMinion, deckEvents);

                            }

                            
                            if (selectedEvent.type === "debuff")
                            {
                                foeSelectedMinion = boardDeckFoe.getCardSelected();

                                event = new EventStatsChanger (name, selectedEvent, foeSelectedMinion, deckEvents);
                            }


                            break;
                        
                        case "Grease Barrel":
   

                        event =  new GraseBarrel (name,boardGrid);

                            break;
    
                    }
    
                
            
            return event;   
        }
    
    
   
}