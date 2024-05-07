import EventJoseph from "./EventJoseph.js";
import EventCoolDown from "./EventCoolDown.js";
import EventAttack from "./EventAttack.js";
import EventStatsChanger from "./EventStatsChangers.js";
import EventDuration from "./EventDuration.js";
import GraseBarrel from "./GraseBarrel.js";
import EventRoot from "./EventRoot.js";
import EventStun from "./EventStun.js";
import EventConfusion from "./EventConfusion.js";
import EventDirectDamage from "./EventDirectDamage.js";
import EventFriend from "./EventFriend.js";
import EventWaterBucket from "./EventWaterBucket.js";
import EventOiled from "./EventOiled.js";
import EventBurn from "./EventBurn.js";
import EventSummon_character from "./EventSummon_character.js";
import { EffectId } from "../Constants.js";
import InitBurn from "./InitBurn.js";


export default class EventFactory {  //////////////DESPUES DE LA DEMO


        constructor (arrayDeck, gridsArray)
        {
            this.arrayDeck = arrayDeck; //lo coge desde Game (this.deckArray)
            this.gridsArray = gridsArray;
            console.log(this.gridsArray);
        }
    
        createEvent (name, currentTurn, otherPlayer, phase)
        {
            
            let event;
            let minionAttacker;
            let minionDefender;
            
            let tableMinionDeck = this.arrayDeck[6]; 

            let eventPreparation = this.arrayDeck[5][currentTurn];
            let eventPreparationFoe = this.arrayDeck[5][otherPlayer];
            console.log(this.arrayDeck[1][0].deck[currentTurn]);
            let characterDeck = this.arrayDeck[1][0].deck[currentTurn];

            let minionsdeck = this.arrayDeck[3][currentTurn];


            let starterDeckCurrent = this.arrayDeck[4][currentTurn];
            let starterDeckFoe = this.arrayDeck[4][otherPlayer];

            let boardDeckCurrent = this.arrayDeck[6][currentTurn];
            let boardDeckFoe = this.arrayDeck[6][otherPlayer];
            
            let boardGrid =  this.gridsArray[0][otherPlayer];
            console.log(boardGrid);
            let starterMinionGrid = this.gridsArray[1][currentTurn];

            let weaponsInPreparation = [];
            let deckEvents = this.arrayDeck[0][0];
            let foeSelectedMinion;
            let currentSelectedMinion;
            let selectedEvent;
            
    
            
                
                    switch(name)
                    {

                        case EffectId.ATTACK: ///in this demo only statsChangers are available  

                        ///y poner deckEvent[i], los extras que quieres
    
                        minionAttacker = tableMinionDeck[currentTurn].giveSelectedMinion();
                        minionDefender = tableMinionDeck[currentTurn].giveSelectedMinion();
                        
                        event = new EventAttack(name, minionAttacker, minionDefender); //mejor desde factory esto
            
                            break;

                        case EffectId.COOLDOWN:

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

                        case EffectId.EVENT_DURATION:

                            event = new EventDuration(name, deckEvents, eventPreparation, boardDeckCurrent, boardDeckFoe, phase)

                            break;

                        case EffectId.JOSEPH:
   

                        event = new EventJoseph (name, eventPreparation, eventPreparationFoe, boardDeckCurrent, boardDeckFoe)

                            break;

                        
                        case EffectId.STATS_CHANGER: ////hacer otro case de stats_changer_buff y otro de case stats_changer_debuff

                        selectedEvent = eventPreparation.getEventUsingCard();

                        if (selectedEvent.type === "buff")
                        {
                            console.log("buff");
                            currentSelectedMinion = boardDeckCurrent.getCardSelected();
                            console.log(currentSelectedMinion);
                            event = new EventStatsChanger (name, selectedEvent, currentSelectedMinion, deckEvents);
                            
                            break;
                        }

                        else if (selectedEvent.type === "debuff")
                        {
                            foeSelectedMinion = boardDeckFoe.getCardSelected();
                            event = new EventStatsChanger (name, selectedEvent, foeSelectedMinion, deckEvents);
                            break;
                        }

                        break;

                           
                        
                        case EffectId.POSITION_MODIFIERS:
                            
                            minionDefender = tableMinionDeck[otherPlayer].getCardSelected();
                           
                            event =  new GraseBarrel (name, boardGrid,minionDefender);

                            break;

                        case EffectId.STUN: //cant move or attack

                            selectedEvent = eventPreparation.getEventUsingCard();

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new EventStun (name, selectedEvent, foeSelectedMinion, deckEvents);
                            break;
                        
                        case EffectId.OILED: //for burn
                            selectedEvent = eventPreparation.getEventUsingCard();

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new EventOiled (name, selectedEvent, foeSelectedMinion, deckEvents);
                            break;


                        case EffectId.BURN: //damage +3 start turn

                            selectedEvent = eventPreparation.getEventUsingCard();

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new EventBurn (name, selectedEvent, foeSelectedMinion, deckEvents, eventPreparation);

                            break;


                        case EffectId.CONFUSION: //want action to happen %50 (you select action like play event and goes to done directy)

                            selectedEvent = eventPreparation.getEventUsingCard();

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new EventConfusion (name, selectedEvent, foeSelectedMinion, deckEvents);

                            break;

                        

                        case EffectId.ROOT: // can't move but can attack . xPos and yPos can't change, stays base pos

                            selectedEvent = eventPreparation.getEventUsingCard();

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new EventRoot (name, selectedEvent, foeSelectedMinion, deckEvents);

                            break;

                        case EffectId.DIRECT_DAMAGE:
                            selectedEvent = eventPreparation.getEventUsingCard();

                            foeSelectedMinion = boardDeckFoe.getCardSelected();

                            event = new EventDirectDamage (name, selectedEvent, foeSelectedMinion, deckEvents);

                            break;

                        case EffectId.FRIEND:
                            selectedEvent = eventPreparation.getEventUsingCard();

                            currentSelectedMinion = boardDeckCurrent.getCardSelected();

                            event = new EventFriend(name, selectedEvent, currentSelectedMinion, starterDeckCurrent, minionsdeck, starterMinionGrid);

                            break;

                        case EffectId.WATER_BUCKET:
                            selectedEvent = eventPreparation.getEventUsingCard();

                            currentSelectedMinion = boardDeckCurrent.getCardSelected();

                            event = new EventWaterBucket (name, selectedEvent, currentSelectedMinion, deckEvents);

                            break;

                        case EffectId.SUMMON_CHARACTER:

                            selectedEvent = eventPreparation.getEventUsingCard();

                            event = new EventSummon_character (name, selectedEvent, boardDeckCurrent, boardDeckFoe, characterDeck, starterDeckCurrent, starterDeckFoe)

                        case EffectId.INIT_BURN:

                            selectedEvent = eventPreparation.getEventUsingCard();

                            event = new InitBurn (name, eventPreparation, boardDeckFoe)
                        

    
                    }
    
                
            
            return event;   
        }
    
    
   
}