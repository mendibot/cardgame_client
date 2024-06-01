import {MessageCategory, MessageStates} from "../Constants.js";
import Message from "./Message.js";

export default class MessageContainer{
    constructor (textos, battlefieldMessages)
    {
        this.textos       = textos;
        this.temporalText = [];
        this.battlefieldMessages = battlefieldMessages;
    }

    static createTextPhases(language) {
        const phaseMessages = [];
        const battlefieldMessages = [];
        let text;
        let messageObject;
    
        text = ["select a phase", "aukeratu fasea"];
        messageObject = Message.create(text, 170, 70, 60, "white", language);
        phaseMessages.push(messageObject);
    
        text = ["choose a weapon from your hand and put it in your preparation area", "aukeratu arma bat zure eskutik eta jarri ezazu prestaketa eremuan"];
        messageObject = Message.create(text, 170, 70, 60, "white", language);
        phaseMessages.push(messageObject);
    
        text = ["choose your own minion and move one space", "aukeratu zure miniona eta mugitu espazio bat"];
        messageObject = Message.create(text, 170, 70, 60, "white", language);
        phaseMessages.push(messageObject);
    
        text = ["choose a prepared weapon and apply to one of your minions", "aukeratu prestatuta dagoen arma bat eta aplikatu zure minion batean"];
        messageObject = Message.create(text, 170, 70, 60, "white", language);
        phaseMessages.push(messageObject);
    
        text = ["choose foe minion to attack", "aukeratu atakatu nahi duzun aurkari miniona "];
        messageObject = Message.create(text, 170, 70, 60, "white", language);
        phaseMessages.push(messageObject);
    
        text = ["discard a card from your hand", "deskartatu karta bat zure eskutik"];
        messageObject = Message.create(text, 170, 70, 60, "white", language);
        phaseMessages.push(messageObject);

        ///////////////////////////////////BATTLEFIELD MESSAGES////////////////////////////////////////////

        text = ["I  AM  HERE.  IS  TIME  FOR  YOU  ALL  TO  FIGHT  LIKE  A  PIG  .    .    .    ", "HEMEN  NAGO.  BADA  GARAIA  ZUEN  ARTEAN  TXERRIAK  BEZALA  BORROKATZEA  .    .    .    "];
        messageObject = Message.create(text, 330, 900, 45, "white", language);
        battlefieldMessages.push(messageObject);
    
        text = ["DOES  IT  MEAN  MORE  KALIMOTXO  ??  .    .    .    ", "HORREK  ZER  ESAN  NAHI  DU?  KALIMOTXO  GEHIAGO?  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);
    
        text = ["WHAT  IS  GOING  ON?  DON'T  WORRY,  MY  MUSCLES  WILL  .  .  .  .  WAIT,  JOSEPH??  AHHHHHHHHHH  .    .    .    ", "ZER  GERTATZEN  DA?  EZ  KEZKATU,  NIRE  MUSKULOEK  .  .  .  .  ITXARON,  JOSEPH??  AHHHHHHHH  "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);
    
        text = ["NO  ONE  IS  MOVING  ME  FROM  THE  CHAIR  .    .    .    ", "INORK  EZ  NAU  MUGITUKO  AULKITIK  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);
     
        text = ["PUFF,  TERRORIFIC?  NO  ONE  IS  EVEN  CLOSE  TO  MY  DEAR  LORD:  FREDY  MERKKKKURY  .    .    .    ", "PUFF,  TERRORIFIKOA?  INOR  EZ  DAGO  EZTA  GERTU  ERE  NIRE  LORD  MAITEAREKIN:  FREDY  MERKKKURY  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["YOU  LOOK  TIRED  OZANTUS  .    .    .    ", "NEKATUTA  EMATEN  DUZU  OZANTUS  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["I  WAS  AWAKE  CREATING  NEW  TORTURES  FOR  MY  PUPILS  .    .    .    ", "ESNA  NEGOEN  NIRE IKASLEENTZAR  TORTURA  BERRIAK  SORTZEN  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["ARE  YOU  WAITING  FOR  SOMEONE  PAZUS  BIZUPS??  .    .    .    ", "NORBAITERI  ITXAROTEN  ARI  ZARA  OZANTUS??  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["I  AM  WAITING  FOR  MY  BELOVED  LUCRETIA  .    .    .    ", "NIRE  LUCRETIA  MAITEAREN  ZAIN  NABIL  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["ALDAKUS,  THAT  CHAIR  IS  RESERVED  FOR  SOMEONE  TERRORIFIC  .    .    .    ", "ALDAKUS,  AULKI  HORI  IZAKI  TERRORIFIKO  BATENTZAT  ERRESERBATUA  DAGO  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["THAT  PERSON  WILL  ONLY  HAVE  RESERVED  MY  PUNCHES  .    .    .    ", "PERTSONA  HORREK  NIRE  UKABILAK  BAINO  EZ  DITU  ERRESERBATUKO  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["AITOSTUS,  YOU  LOOK  HURT  FROM  YOUR  JOURNEY  .    .    .    ", "AITOSTUS,  MINDUTA  DIRUDIZU  BIDAIATIK  HONERANTZ  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["I  FELL  FROM  THE  HORSE  86  TIMES  .    .    .    ", "ZALDITIK  86  ALDIZ  ERORI  NAIZ  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["WHERE  IS  MY  BABY  PATXIKI  ??  .    .    .    ", "NON  DAGO  NIRE  PATXIKI  MAITIA   .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = [".   .   .   CHAIRS  DON'T  TALK  .    .    .    ", ".   .   .   AULKIEK  EZ  DUTE  HITZ  EGITEN  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["LET'S  GO  EVERYONE  MAD  .    .    .    ", "BILAKATU  GAITEZ  GUZTIOK  ZORO  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);

        text = ["I  LIKE  TO  EAT  HEARTS  .    .    .    ", "BIHOTZAK  JATEA  GUSTATZEN  ZAIT  .    .    .    "];
        messageObject = Message.create(text, 170, 70, 45, "white", language);
        battlefieldMessages.push(messageObject);
    
        return new MessageContainer(phaseMessages, battlefieldMessages);
    }

    updatePhaseTexts(phase) {
        if (phase < 0) {
            phase = 0;
        }
        for (let index = 0; index < this.textos.length; index++) {
            switch (this.textos[index].state) {
                case MessageStates.NOT_PRINTING:
                    if (index === phase) {
                        this.textos[index].state = MessageStates.PRINTING;
                    }
                    break;
                case MessageStates.PRINTING:
                    if (index !== phase) {
                        this.textos[index].state = MessageStates.NOT_PRINTING;
                    }
                    break;
            }
        }
    }
    

    updateTemporalTexts() {
        for (let index = 0; index < this.temporalText.length; index++) {
            if (this.temporalText[index].category === MessageCategory.DAMAGE) {
                switch (this.temporalText[index].state) {
                    case MessageStates.PRINTING:
                        this.temporalText[index].state = MessageStates.FADING;
                        break;
                    case MessageStates.FADING:
                        this.temporalText[index].timer.update();
                        this.temporalText[index].yPos -= 0.1;
                        if (this.temporalText[index].timer.value === 0) {
                            this.temporalText[index].state = MessageStates.OFF;
                        }
                        break;
                    case MessageStates.OFF:
                        this.temporalText.splice(index, 1);
                        break;
                }
            } else {
                switch (this.temporalText[index].state) {
                    case MessageStates.PRINTING:
                        this.temporalText[index].timer.update();
                        if (this.temporalText[index].timer.value === 0) {
                            this.temporalText[index].state = MessageStates.OFF;
                        }
                        break;
                    case MessageStates.OFF:
                        this.temporalText.splice(index, 1);
                        break;
                }
            }
        }
    }
    





}