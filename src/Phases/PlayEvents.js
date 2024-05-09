import { CardStates, EffectId, PlayEventsPhases } from "../Constants.js";
import Phase from "./Phase.js"
import EventFactory from "../Events/EventFactory.js";
export default class PlayEvents extends Phase {
    constructor(name, preparationDeck, boardDeckCurrent, gridArray, messages, current, decksArray, hand, gridJoseph, otherPlayer, boardDeckFoe) {
        super(name);
        this.decksArray                     = decksArray;
        this.gridArray                      = gridArray;
        this.hand                           = hand; 
        this.gridJoseph                     = gridJoseph;
        this.boardDeckCurrent               = boardDeckCurrent;
        this.preparationDeck                = preparationDeck;
        this.messages                       = messages;
        this.current                        = current;
        this.otherPlayer                    = otherPlayer;
        this.countdownTexts                 = -1;
        this.boardDeckFoe                   = boardDeckFoe;
        this.other                          = otherPlayer;
        this.state                          = PlayEventsPhases.CARD_SELECTION;
        this.factory                        = new EventFactory (this.decksArray,this.gridArray,messages);
        this.card;
        this.event;
        this.eventType
       

    }

    execute() {
        if (this.hand.isAnyJosephSelected()) {
            return this.joseph();
        } else if (this.preparationDeck.isAnyCardEquipping()) {
            return this.Weapon();
        } else if (this.preparationDeck.isAnyEventUsingCard()) {
            console.log("event ");
            return this.otherEvents();
        }
    }
    
    Weapon() {
        switch (this.state) {
            case PlayEventsPhases.EVENT_SELECTION:
                this.state = PlayEventsPhases.CARD_SELECTION;
                break;
            case PlayEventsPhases.CARD_SELECTION:
                if (this.boardDeckCurrent.isAnyCardSelected()) {
                    this.card = this.boardDeckCurrent.getCardSelected();
                    this.state = PlayEventsPhases.PLAY_EVENT;
                }
                break;
            case PlayEventsPhases.PLAY_EVENT:
                if (this.card.weapon === undefined) {
                    this.event = this.preparationDeck.getCardEquipping();
                    this.card.weapon = this.event;
                    const index = this.preparationDeck.deck.indexOf(this.event);
                    this.preparationDeck.deck.splice(index, 1);
                    this.state = PlayEventsPhases.EVENT_SELECTION;
                    return true;
                }
        }
        return false;
    }
    
    joseph() {
        let selectedJoseph = this.hand.getJoseph();
    
        if (this.gridJoseph.isAnyCellSelected()) {
            let cell = this.gridJoseph.getCellSelected();
            selectedJoseph.xPos = cell.xPos;
            selectedJoseph.yPos = cell.yPos;
            selectedJoseph.xSize = cell.xSize;
            selectedJoseph.ySize = cell.ySize;
            selectedJoseph.state = CardStates.JOSEPH;
            selectedJoseph.zoomState = CardStates.NOT_SELECTED;
    
            let eventJoseph = this.factory.createEvent(EffectId.JOSEPH, this.current, this.other);
            eventJoseph.execute();
            return true;
        }
        return false;
    }
    

    otherEvents() {
        let card;
        let currentSelectedMinion;
        let eventCurrent;
        let foeSelectedMinion;
        let eventFoe;
        let done;
    
        card = this.preparationDeck.getEventUsingCard();
        
        if (this.boardDeckCurrent.isAnyCardSelected() || this.boardDeckFoe.isAnyCardSelected()) {
            switch (card.type) {
                case "buff":
                    if(this.boardDeckCurrent.isAnyCardSelected()){
                    currentSelectedMinion = this.boardDeckCurrent.getCardSelected()

                    eventCurrent = this.factory.createEvent(EffectId.STATS_CHANGER, this.current, this.other); //current y foe sacalo de la class attack

                    currentSelectedMinion.events.push(eventCurrent); ///meterle al minion los efectos
                    eventCurrent.execute();

                    card.state = CardStates.EVENT_USED;
                    card.zoomState = CardStates.NOT_SELECTED;

                    return true;
                }
                break;
                
                
                case "debuff":
                    if (this.boardDeckFoe.isAnyCardSelected()) {
                        
                    
                    foeSelectedMinion = this.boardDeckFoe.getCardSelected()
                    console.log(foeSelectedMinion);
                    eventFoe = this.factory.createEvent(EffectId.STATS_CHANGER, this.current, this.other);
                    
                    foeSelectedMinion.events.push(eventFoe); ///////////////meterle al minion los efectos
                    eventFoe.execute();

                    card.state = CardStates.EVENT_USED;
                    card.zoomState = CardStates.NOT_SELECTED;

                    return true;

                }
                break;

                case "offensive":
                    if (this.boardDeckFoe.isAnyCardSelected()) {
                    console.log("OFFENSIVE");
                    foeSelectedMinion = this.boardDeckFoe.getCardSelected()
                    // let arrayEffectos = [];
                    let effects;
                    console.log(card);
                    if (card.cardId != 32)
                        {
                            for (let index = 0; index < card.events.length; index++) {
                                console.log("card effects");
                                console.log(this.other);
                                effects = this.factory.createEvent(card.events[index].value, this.current, this.other); 
                                
                               foeSelectedMinion.events.push(effects); ///meterle al minion los efectos
                               done =  effects.execute();
                            }

                        }

                    if (card.cardId === 32)
                        {
                            done = this.applyRandomBookEffect(card, foeSelectedMinion);
                            // switch (random)
                            // {
                            //     case 0:
                            //         index = [0,3]
                            //         for (let i = 0; i < index.length; ++i)
                            //             {
                            //                 effects = this.factory.createEvent(card.events[index[i]].value, this.current, this.other); 
                                
                            //                 foeSelectedMinion.events.push(effects); ///meterle al minion los efectos
                            //                 done =  effects.execute();
                            //             }
                                
                            //     case 1:
                            //         index = [1,3]
                            //         for (let i = 0; i < index.length; ++i)
                            //             {
                            //                 effects = this.factory.createEvent(card.events[index[i]].value, this.current, this.other); 
                                
                            //                 foeSelectedMinion.events.push(effects); ///meterle al minion los efectos
                            //                 done =  effects.execute();
                            //             }

                            //     case 2:
                            //         index = [2,3]
                            //         for (let i = 0; i < index.length; ++i)
                            //             {
                            //                 effects = this.factory.createEvent(card.events[index[i]].value, this.current, this.other); 
                                
                            //                 foeSelectedMinion.events.push(effects); ///meterle al minion los efectos
                            //                 done =  effects.execute();
                            //             }
                            // }

                        }                   

                    card.state = CardStates.EVENT_USED;
                    card.zoomState = CardStates.NOT_SELECTED;
                    
                        return done;
                    }

                case "defensive":                  
                    if(this.boardDeckCurrent.isAnyCardSelected()){
                    currentSelectedMinion = this.boardDeckCurrent.getCardSelected();
                    let effectDefensive;
                    for (let index = 0; index < card.events.length; index++) {
                        console.log("card effects");
                        console.log(this.other);
                        effectDefensive = this.factory.createEvent(card.events[index].value, this.current, this.other); 
                        currentSelectedMinion.events.push(effectDefensive); ///meterle al minion los efectos
                        done = effectDefensive.execute();
                    }

            
                    card.state = CardStates.EVENT_USED;
                    card.zoomState = CardStates.NOT_SELECTED;
            

                        return done;
                    }
            
                default:
                    break;
            }
        }
        return false;
    }
    
    getOtherTurn(){
        let other;
        if (this.currentTurn === 0){
            other = 1;
        }
        else{
            other = 0;
        }
        return other;
    }

    applyRandomBookEffect(card, foeSelectedMinion) {
        let random = Math.floor(Math.random() * 5);
        let index;
        let effects;
        let done;
    
        switch (random) {
            case 0:
            case 1:
                index = [0, 3];
                break;
    
            case 2:
                index = [1, 3];
                break;
    
            case 3:
            case 4:
                index = [2, 3];
                break;
    
            default:
                index = [];
                break;
        }
    
        for (let i = 0; i < index.length; i++) {
            let eventIndex = index[i];
            if (card.events[eventIndex]) {
                effects = this.factory.createEvent(card.events[eventIndex].value, this.current, this.other);
                foeSelectedMinion.events.push(effects); // Añadir los efectos al minion
                done = effects.execute();
            }
        }
    
        return done;
    }
    
}
