import { CardStates, EffectId, PlayEventsPhases, MessageCategory, Sound, CellStates, State, Battlefield } from "../Constants.js";
import globals from "../globals.js";
import Phase from "./Phase.js"
import EventFactory from "../Events/EventFactory.js";
import TemporalMessage from "../Messages/TemporalMessages.js";
export default class PlayEvents extends Phase {
    constructor(name, preparationDeck, boardDeckCurrent, gridArray, messages, current, decksArray, hand, gridJoseph, otherPlayer, boardDeckFoe, assets,camara) {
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
        this.assets                         = assets;
        this.state                          = PlayEventsPhases.CARD_SELECTION;
        this.factory                        = new EventFactory (this.decksArray,this.gridArray,messages);
        this.camara                         = camara;
        this.card;
        this.event;
        this.eventType
       

    }

    execute() {
        let selectCard;
        if (!this.gridJoseph[this.current].isAnyCellOccupied())
            {
            if (this.hand.isAnyJosephSelected() || this.preparationDeck.isAnyCardEquipping() || this.preparationDeck.isAnyEventUsingCard()) {
                if (this.hand.isAnyJosephSelected()) {
                    return this.joseph();
                } else if (this.preparationDeck.isAnyCardEquipping()) {
                    return this.Weapon();
                } else if (this.preparationDeck.isAnyEventUsingCard()) {
                    return this.otherEvents();
                }
            }
            else {
                    if (this.preparationDeck.isAnyCardSelected()){
                        selectCard = this.preparationDeck.getCardSelected();
                        this.messages.temporalText.push(TemporalMessage.create("Not prepared",selectCard.xPos + 30, selectCard.yPos - 10, 40, 0, "red", MessageCategory.NORMAL));
                    }  
                }
            }
        else {
            let joseph = this.findJoseph(this.decksArray[7]);
            this.messages.temporalText.push(TemporalMessage.create("I don't allow it",joseph.xPos + joseph.xSize / 2, joseph.yPos + 20, 40, 1, "yellow", MessageCategory.DAMAGE));
            return false;        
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

                    if (this.card.weapon != undefined)
                        {
                            this.messages.temporalText.push(TemporalMessage.create("Already has weapon",this.card.xPos + this.card.xSize / 2, this.card.yPos + 20, 40, 2, "yellow", MessageCategory.DAMAGE));
                            this.card.state = CardStates.NOT_SELECTED;
                            this.card.zoomState = CardStates.NOT_SELECTED;
                            return false;
                        }
                    
                    if (this.card.weapon === undefined)
                        {
                            this.state = PlayEventsPhases.PLAY_EVENT;
                        }
                }
                break;
            case PlayEventsPhases.PLAY_EVENT:
                if (this.card.weapon === undefined) {
                    this.soundApply();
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
        if (this.gridJoseph[this.current].isAnyCellSelected()) {
            this.soundJoseph();
            globals.battelfield = Battlefield.JOSEPH;
            globals.gameState = State.BATTLEFIELD;
            let cell = this.gridJoseph[this.current].getCellSelected();
            selectedJoseph.xPos = cell.xPos;
            selectedJoseph.yPos = cell.yPos;
            selectedJoseph.xSize = cell.xSize;
            selectedJoseph.ySize = cell.ySize;
            selectedJoseph.state = CardStates.NOT_SELECTED;
            selectedJoseph.zoomState = CardStates.NOT_SELECTED;


            let eventJoseph = this.factory.createEvent(EffectId.JOSEPH, this.current, this.other);
            eventJoseph.execute();
            this.camara.initShake(10,1.5);

            this.decksArray[7][this.current].deck.push(selectedJoseph);
            const index = this.hand.deck.indexOf(selectedJoseph);
            this.hand.deck.splice(index, 1);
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
                    this.soundApply();

                    card.state = CardStates.EVENT_USED;
                    card.zoomState = CardStates.NOT_SELECTED;

                    return true;
                }

                else if (this.boardDeckFoe.isAnyCardSelected()){
                        
                    let selectedMinion = this.boardDeckFoe.getCardSelected();
                    this.messages.temporalText.push(TemporalMessage.create("Wrong  side" ,selectedMinion.xPos + selectedMinion.xSize / 2,selectedMinion.yPos, 40, 0, "red", MessageCategory.NORMAL));
                    return false;
                }
                break;
                
                
                case "debuff":
                    if (this.boardDeckFoe.isAnyCardSelected()) {
                        
                    
                    foeSelectedMinion = this.boardDeckFoe.getCardSelected()
                    console.log(foeSelectedMinion);
                    eventFoe = this.factory.createEvent(EffectId.STATS_CHANGER, this.current, this.other);
                    
                    foeSelectedMinion.events.push(eventFoe); ///////////////meterle al minion los efectos
                    eventFoe.execute();
                    this.soundApply();

                    card.state = CardStates.EVENT_USED;
                    card.zoomState = CardStates.NOT_SELECTED;

                    return true;
                }

                else if (this.boardDeckCurrent.isAnyCardSelected()){
                        
                    let selectedMinion = this.boardDeckCurrent.getCardSelected();
                    this.messages.temporalText.push(TemporalMessage.create("Wrong  side" ,selectedMinion.xPos + selectedMinion.xSize / 2,selectedMinion.yPos, 40, 0, "red", MessageCategory.NORMAL));
                    return false;
                }
                break;

                case "offensive":
                    if (this.boardDeckFoe.isAnyCardSelected()) {
                    console.log("OFFENSIVE");
                    foeSelectedMinion = this.boardDeckFoe.getCardSelected();
                    let effects;
                    console.log(card);
                    if (card.cardId === 43) {
                        this.soundCharacter();
                    }
                    if (card.cardId != 32 && card.cardId != 34)
                        {
                            for (let index = 0; index < card.events.length; index++) {
                                console.log("card effects");
                                console.log(this.other);
                                effects = this.factory.createEvent(card.events[index].value, this.current, this.other); 
                                
                               foeSelectedMinion.events.push(effects); ///meterle al minion los efectos
                               done =  effects.execute();
                               if(done && card.cardId != 43) {this.soundApply();}
                            }
                        }

                    if (card.cardId === 32) //spell book
                        {
                            done = this.applyRandomBookEffect(card, foeSelectedMinion);
                            if(done){this.soundApply()}
                        }
                        
                    if (card.cardId === 34) //black out
                        {
                            effects = this.factory.createEvent(card.events[0].value, this.current, this.other);
                            for (let i = 0; i < this.decksArray[4][this.other].deck.length; ++i)
                                {
                                    this.decksArray[4][this.other].deck[i].events.push(effects); 
                                    this.messages.temporalText.push(TemporalMessage.create("Confused" ,this.decksArray[4][this.other].deck[i].xPos + this.decksArray[4][this.other].deck[i].xSize / 2, this.decksArray[4][this.other].deck[i].yPos, 40, 2, "red", MessageCategory.DAMAGE));
                                    this.soundApply();
                                    done = true; 
                                }
                            for (let i = 0; i < this.boardDeckFoe.deck.length; ++i)
                                {
                                    this.boardDeckFoe.deck[i].events.push(effects); 
                                    this.messages.temporalText.push(TemporalMessage.create("Confused" ,this.boardDeckFoe.deck[i].xPos + this.boardDeckFoe.deck[i].xSize / 2, this.boardDeckFoe.deck[i].yPos, 40, 2, "red", MessageCategory.DAMAGE));
                                    this.soundApply();
                                    done = true;
                                } 
                        }
                    

                    card.state = CardStates.EVENT_USED;
                    card.zoomState = CardStates.NOT_SELECTED;
                    
                        return done;
                    }

                    else if (this.boardDeckCurrent.isAnyCardSelected()){
                        
                        let selectedMinion = this.boardDeckCurrent.getCardSelected();
                        this.messages.temporalText.push(TemporalMessage.create("Wrong  side" ,selectedMinion.xPos + selectedMinion.xSize / 2,selectedMinion.yPos, 40, 0, "red", MessageCategory.NORMAL));
                        return false;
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
                        if(done){this.soundApply()}
                    }

            
                    card.state = CardStates.EVENT_USED;
                    card.zoomState = CardStates.NOT_SELECTED;
            
                        return done;
                    }

                    else if (this.boardDeckFoe.isAnyCardSelected()){
                        
                        let selectedMinion = this.boardDeckFoe.getCardSelected();
                        this.messages.temporalText.push(TemporalMessage.create("Wrong  side" ,selectedMinion.xPos + selectedMinion.xSize / 2,selectedMinion.yPos, 40, 0, "red", MessageCategory.NORMAL));
                        return false;
                    }
            
                // default:
                //     break;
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

    soundApply() {
        this.assets.currentSound = Sound.APPLY;
        this.assets.sounds[Sound.APPLY].volume = 0.7;
    }

    soundJoseph() {
        this.assets.currentSound = Sound.JOSEPH;
        this.assets.sounds[Sound.JOSEPH].volume = 1;
    }

    soundCharacter() {
        this.assets.currentSound = Sound.CHARACTER;
        this.assets.sounds[Sound.CHARACTER].volume = 0.5;
    }

    findJoseph(decksJoseph) {
        let joseph;
        for (let i = 0; i < decksJoseph.length; ++i)
            {
                if (decksJoseph[i].deck.length > 0) {
                    joseph = decksJoseph[i].deck[0];
                }
            }
        return joseph;
    }

    applyLifeMessage(){
        const decksToApply = [this.boardDeckCurrent.deck, this.decksArray[6][this.otherPlayer].deck, this.decksArray[4][this.current].deck, this.decksArray[4][this.otherPlayer].deck]

        for (let i = 0; i < decksToApply.length; ++i)
            {
                for (let j = 0; j < decksToApply[i].length; ++j) {
                    if (decksToApply[i][j].events != "joseph") {
                        this.messages.temporalText.push(TemporalMessage.create(decksToApply[i][j],decksToApply[i][j].xPos + 75, decksToApply[i][j].yPos + 20, 40, 1, "yellow", MessageCategory.DAMAGE));
                    }
                }
            }
    }
    
}
