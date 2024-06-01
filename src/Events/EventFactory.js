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
import EventSpellBook from "./EventSpellBook.js";
import EventBook from "./EventBook.js";
import EventBlackOut from "./EventBlackOut.js";


export default class EventFactory {


        constructor (arrayDeck, gridsArray,messages)
        {
            this.arrayDeck  = arrayDeck;
            this.gridsArray = gridsArray;
            this.messages   = messages;
        }
    
        createEvent(name, currentTurn, otherPlayer, phase) {

            let tableMinionDeck         = this.arrayDeck[6]; 
            let eventPreparation        = this.arrayDeck[5][currentTurn];
            let eventPreparationFoe     = this.arrayDeck[5][otherPlayer];
            let characterDeck           = this.arrayDeck[1][0].deck[currentTurn];
            let minionsdeck             = this.arrayDeck[3][currentTurn];
            let starterDeckCurrent      = this.arrayDeck[4][currentTurn];
            let starterDeckFoe          = this.arrayDeck[4][otherPlayer];
            let boardDeckCurrent        = this.arrayDeck[6][currentTurn];
            let boardDeckFoe            = this.arrayDeck[6][otherPlayer];
            let boardGrid               = this.gridsArray[0][otherPlayer];
            let starterMinionGrid       = this.gridsArray[1][currentTurn];
            let deckEvents              = this.arrayDeck[0][0];
            let deckJoseph              = this.arrayDeck[7][currentTurn];
            let foeSelectedMinion;
            let currentSelectedMinion;
            let selectedEvent;
            let event;
            let minionAttacker;
            let minionDefender;
            
            switch(name) {
                case EffectId.ATTACK:
                    minionAttacker = tableMinionDeck[currentTurn].giveSelectedMinion();
                    minionDefender = tableMinionDeck[currentTurn].giveSelectedMinion();
                    event = new EventAttack(name, minionAttacker, minionDefender);
                    break;
        
                case EffectId.COOLDOWN:
                    event = new EventCoolDown(name, eventPreparation);
                    break;
        
                case EffectId.EVENT_DURATION:
                    event = new EventDuration(name, deckEvents, eventPreparation, boardDeckCurrent, boardDeckFoe, phase, starterDeckCurrent, starterDeckFoe, deckJoseph);
                    break;
        
                case EffectId.JOSEPH:
                    event = new EventJoseph(name, eventPreparation, eventPreparationFoe, boardDeckCurrent, boardDeckFoe, deckEvents, starterDeckCurrent, starterDeckFoe, this.messages);
                    break;
        
                case EffectId.STATS_CHANGER:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    if (selectedEvent.type === "buff") {
                        currentSelectedMinion = boardDeckCurrent.getCardSelected();
                        event = new EventStatsChanger(name, selectedEvent, currentSelectedMinion, deckEvents, this.messages);
                    } else if (selectedEvent.type === "debuff") {
                        foeSelectedMinion = boardDeckFoe.getCardSelected();
                        event = new EventStatsChanger(name, selectedEvent, foeSelectedMinion, deckEvents, this.messages);
                    }
                    break;
        
                case EffectId.POSITION_MODIFIERS:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    console.log(selectedEvent);
                    minionDefender = tableMinionDeck[otherPlayer].getCardSelected();
                    event = new GraseBarrel(name, boardGrid, minionDefender, selectedEvent,this.messages);
                    break;
        
                case EffectId.STUN:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    foeSelectedMinion = boardDeckFoe.getCardSelected();
                    event = new EventStun(name, selectedEvent, foeSelectedMinion, deckEvents,this.messages);
                    break;
        
                case EffectId.OILED:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    foeSelectedMinion = boardDeckFoe.getCardSelected();
                    event = new EventOiled(name, selectedEvent, foeSelectedMinion, deckEvents,this.messages);
                    break;
        
                case EffectId.BURN:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    foeSelectedMinion = boardDeckFoe.getCardSelected();
                    event = new EventBurn(name, selectedEvent, foeSelectedMinion, deckEvents, eventPreparation,this.messages);
                    break;
        
                case EffectId.CONFUSION:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    foeSelectedMinion = boardDeckFoe.getCardSelected();
                    event = new EventConfusion(name, selectedEvent, foeSelectedMinion, deckEvents,this.messages);
                    break;
        
                case EffectId.ROOT:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    foeSelectedMinion = boardDeckFoe.getCardSelected();
                    event = new EventRoot(name, selectedEvent, foeSelectedMinion, deckEvents, this.messages);
                    break;
        
                case EffectId.DIRECT_DAMAGE:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    foeSelectedMinion = boardDeckFoe.getCardSelected();
                    event = new EventDirectDamage(name, selectedEvent, foeSelectedMinion, deckEvents, this.messages);
                    break;
        
                case EffectId.FRIEND:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    currentSelectedMinion = boardDeckCurrent.getCardSelected();
                    event = new EventFriend(name, selectedEvent, currentSelectedMinion, starterDeckCurrent, minionsdeck, starterMinionGrid,this.messages);
                    break;
        
                case EffectId.WATER_BUCKET:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    currentSelectedMinion = boardDeckCurrent.getCardSelected();
                    event = new EventWaterBucket(name, selectedEvent, currentSelectedMinion, deckEvents,this.messages);
                    break;
        
                case EffectId.SUMMON_CHARACTER:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    event = new EventSummon_character(name, selectedEvent, boardDeckCurrent, boardDeckFoe, characterDeck, starterDeckCurrent, starterDeckFoe, this.messages);
                    break;
            
                case EffectId.INIT_BURN:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    event = new InitBurn (name, eventPreparation, boardDeckFoe);
                    break;
                
                case EffectId.SPELL_BOOK:
                    console.log(eventPreparation);
                    selectedEvent = eventPreparation.getEventUsingCard();
                    console.log(selectedEvent);
                    foeSelectedMinion = boardDeckFoe.getCardSelected();
                    event = new EventSpellBook(name, selectedEvent, foeSelectedMinion, deckEvents, this.messages);
                    break;

                case EffectId.BOOK:
                    selectedEvent = eventPreparation.getEventUsingCard();
                    currentSelectedMinion = boardDeckCurrent.getCardSelected();
                    event = new EventBook(name, selectedEvent, currentSelectedMinion, deckEvents, this.messages)
                    break;
                }
                
            return event;   
        }
        
    
    
   
}