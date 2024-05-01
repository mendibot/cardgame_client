import EventJoseph from "./EventJoseph.js";
import EventCoolDown from "./EventCoolDown.js";
import EventAttack from "./EventAttack.js";
import EventStatsChanger from "./EventStatsChangers.js";
import EventDuration from "./EventDuration.js";
import EventOiled from "./EventOiled.js";


export default class EventFactory {  //////////////DESPUES DE LA DEMO


        constructor (arrayDeck, gridsArray)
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
            console.log(otherPlayer);

            let starterDeckCurrent = this.arrayDeck[4][currentTurn];
            let starterDeckFoe = this.arrayDeck[4][otherPlayer];
            let boardDeckCurrent = this.arrayDeck[6][currentTurn];
            let boardDeckFoe = this.arrayDeck[6][otherPlayer];
            //console.log(eventPreparation);
            let weaponsInPreparation = [];
            let deckEvents = this.arrayDeck[0][0];
            let foeSelectedMinion;

            console.log(this.gridsArray);

            //let foeBoardGrid = this.gridsArray[0][otherPlayer];
            
    
            
                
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
                            console.log(starterDeckCurrent, starterDeckFoe, boardDeckCurrent, boardDeckFoe);

                        event = new EventJoseph (name, starterDeckCurrent, starterDeckFoe, boardDeckCurrent, boardDeckFoe)

                            break;

                        
                        case "statsChanger":


                            console.log(eventPreparation);
                            let selectedEvent = eventPreparation.getEventCommonUsing();

                            if (selectedEvent.type === "buff")
                            {
                                let currentSelectedMinion = boardDeckCurrent.getCardSelected();
                                event = new EventStatsChanger (name, selectedEvent, currentSelectedMinion, deckEvents);

                            }

                            
                            if (selectedEvent.type === "debuff")
                            {
                                foeSelectedMinion = boardDeckFoe.getCardSelected();
                                console.log(otherPlayer);
                                console.log(boardDeckFoe);
                                console.log(boardDeckFoe.getCardSelected());
                                event = new EventStatsChanger (name, selectedEvent, foeSelectedMinion, deckEvents);
                            }


                            break;

                        case "stun": //cant move or attack

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new Stun (name, selectedEvent, foeSelectedMinion, deckEvents);
                            break;
                        
                        case "oiled": //for burn

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new EventOiled (name, selectedEvent, foeSelectedMinion, deckEvents);
                            break;


                        case "burn": //damage +3 start turn

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new Burn (name, selectedEvent, foeSelectedMinion, deckEvents);

                            break;


                        case "confusion": //want action to happen %50 (you select action like play event and goes to done directy)

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new Confusion (name, selectedEvent, foeSelectedMinion, deckEvents);

                            break;

                        

                        case "root": // can't move but can attack . xPos and yPos can't change, stays base pos

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new Root (name, selectedEvent, foeSelectedMinion, deckEvents);

                            break;

                        ///case lamp
                        //case book
                        //case spell book
                        //case water bucket
                        //case friend


    
                    }
    
                
            
            return event;   
        }
    
    
   
}