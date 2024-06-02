import Phase from "./Phase.js"
import EventAttack from "../Events/EventAttack.js";
import TemporalMessage from "../Messages/TemporalMessages.js";
import { AttackPhases, CardStates, EffectId, MessageCategory, ParticleType, State } from "../Constants.js";
import globals from "../globals.js";
import Particles from "../Particles/Particles.js";
import { Sound } from "../Constants.js";
export default class Attack extends Phase {
    constructor(name, attackerGrid, defenderGrid, attackerMinions, defenderMinions, messages, timers,buttons, deckEvents,particlesArray,assets,camara, preparationDeck) {
        super(name);

        this.attackerGrid = attackerGrid;
        this.defenderGrid = defenderGrid;
        this.attackerMinions = attackerMinions;
        this.defenderMinions = defenderMinions;
        this.messages = messages;
        this.timers = timers;
        this.buttons = buttons;
        this.display = false;
        this.state = AttackPhases.SELECTION;
        this.defending = -1;
        this.attackerMinion;
        this.defenderMinion;
        this.deckEvents = deckEvents;
        this.countdown = 0;
        this.Stuned = false;
        this.Confused = false;
        this.startingXpos = 0;
        this.startingYpos = 0;
        this.particlesArray = particlesArray;
        this.assets = assets;
        this.camara = camara;
        this.preparationDeck = preparationDeck;
        

        this.damageDealed;
        this.blockedDamage;
    }

    execute() {
        

        switch (this.state) {
            case AttackPhases.SELECTION:
                this.defenderMinions.SetAllCardToNormal();
                if(this.attackerMinions.isAnyCardSelected()){
                    this.attackerMinion = this.attackerMinions.getCardSelected();
                    this.defenderMinion = this.defenderMinions.getCardHover()
                    if(this.defenderMinion != undefined){
                        if(this.isPosibleToAttack(this.attackerMinion, this.defenderMinion)){
                            this.defenderMinion.setCardPosible()
                        }
                        else{
                            this.defenderMinion.setCardNotPosible()
                        }
                    }
                    if(this.defenderMinions.isAnyCardSelected()){
                        this.state = AttackPhases.COMPROBATION;
                    } 
                }
                break;

            case AttackPhases.COMPROBATION:
                if(!this.attackerMinions.isAnyCardSelected() || !this.defenderMinions.isAnyCardSelected()){
                    this.state = AttackPhases.SELECTION;
                }
                else{
                    this.defenderMinion = this.defenderMinions.getCardSelected();
                    if(this.isPosibleToAttack(this.attackerMinion, this.defenderMinion)){
                        this.defenderMinion.setCardNormal();
                        this.state = AttackPhases.DEFEND;
                    }
                    else{
                        let notPosible =  TemporalMessage.create("Out of Range",900,500,40,2,"red",MessageCategory.DAMAGE)
                        this.messages.temporalText.push(notPosible);
                        return -1;
                    }
                }
                break;
            case AttackPhases.DEFEND:
                let attack;
                if (this.isConfused() === false && this.isStuned() === false) {
                    this.defending = this.defend();
                }
                else if (this.isConfused() === true){
                    this.defending = true;
                    attack = TemporalMessage.create("Confused", this.defenderMinion.xPos, this.defenderMinion.yPos + this.defenderMinion.xSize / 2,25,2,"darkorange",MessageCategory.DAMAGE);
                    this.messages.temporalText.push(attack);
                    this.display = false;
                    this.Confused = true;
                }
                else if (this.isStuned() === true){
                    this.defending = true;
                    attack = TemporalMessage.create("Stuned", this.defenderMinion.xPos, this.defenderMinion.yPos + this.defenderMinion.xSize / 2,25,2,"darkorange",MessageCategory.DAMAGE);
                    this.messages.temporalText.push(attack);
                    this.display = false;
                    this.Stuned = true;
                }
                
                if(this.defending != -1){
                    this.startingXpos = this.attackerMinion.xPos;
                    this.startingYpos = this.attackerMinion.yPos;
                    this.state = AttackPhases.ATTACK;
                 }
                break;
            case AttackPhases.MELEE_ATTACK:
                console.log("meeleee attack");
                 // Calcular el vector entre la posición actual y la posición de destino
                 const deltaX = this.defenderMinion.xPos - this.attackerMinion.xPos;
                 const deltaY = this.defenderMinion.yPos - this.attackerMinion.yPos;
                 const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                 const speed = 15; 
                 const stepX = (deltaX / distance) * speed;
                 const stepY = (deltaY / distance) * speed;
                 this.attackerMinion.xPos += stepX;
                 this.attackerMinion.yPos += stepY;                    
                 const tolerance = 10; 
                 console.log("xPos: " + deltaX);
                 console.log("yPos: " + deltaY);
                 if (Math.abs(this.attackerMinion.xPos - this.defenderMinion.xPos) < tolerance && Math.abs(this.attackerMinion.yPos - this.defenderMinion.yPos) < tolerance) {
                    Particles.initBlood(this.defenderMinion.xPos, this.defenderMinion.yPos, this.particlesArray);
                    this.soundMeele()
                    this.state = AttackPhases.GO_BACK;
                 }
                break;
                case AttackPhases.GO_BACK:
                     // Calcular el vector entre la posición actual y la posición de destino
                     const DX = this.startingXpos - this.attackerMinion.xPos;
                     const DY = this.startingYpos - this.attackerMinion.yPos;
                     const D = Math.sqrt(DX * DX + DY * DY);
                     const S = 5; 
                     const X = (DX / D) * S;
                     const Y = (DY / D) * S;
                     this.attackerMinion.xPos += X;
                     this.attackerMinion.yPos += Y;                    
                     const T = 5; 
                     if (Math.abs(this.attackerMinion.xPos - this.startingXpos) < T && Math.abs(this.attackerMinion.yPos - this.startingYpos) < T) {
                        this.state = AttackPhases.IS_ANY_MINION_DEAD;
                     }
                     
                    break;
            case AttackPhases.ATTACK:

                let random;

                for (let i = 0; i < this.attackerMinion.events.length; ++i)
                {
                    if (this.attackerMinion.events[i].name === EffectId.STUN)
                    {
                        this.countdown ++;
                    }
                    
                    if (this.attackerMinion.events[i].name === EffectId.CONFUSION)
                    {
                        random = Math.floor(Math.random() * 2);
                        this.countdown = this.countdown + random;
                    }
                }
                if (this.countdown > 0)
                {
                    this.state = AttackPhases.SELECTION;
                }
                if (this.countdown === 0)
                {
                    let eventAttack = new EventAttack(EffectId.ATTACK, this.attackerMinion, this.defenderMinion,this.defending); //"attack" lo utilizamos mediante constantes???               
                    let D20Attack = eventAttack.D20();
                    this.damageDealed = eventAttack.execute(D20Attack);

                    if (this.Confused === false && this.Stuned === false) {
                        let D20Block = eventAttack.D20();
                        this.blockedDamage = eventAttack.blocking(D20Block); 
                    }
                    else{
                        this.blockedDamage = 0;
                    }
                    let trueDamage = (this.damageDealed - this.blockedDamage);
                    
                    if (this.blockedDamage > 0){
                        if (trueDamage <= 0){
                            trueDamage = 0;
                        }
                    }
                    else{
                        if (trueDamage <= 0){
                            trueDamage = 1;
                        }
                    }
                    let oiled = false;
                    let id;
                    if (this.attackerMinion.weapon != undefined){
                        if (this.attackerMinion.weapon.effects[0].value != null) {

                            for (let i = 0; i < this.defenderMinion.events.length; i++) {
                                if (this.defenderMinion.events[i].name === EffectId.OILED) {
                                    id = this.defenderMinion.events[i].name;
                                    this.defenderMinion.events.splice(i, 1);
                                    oiled = true;
                                    break;
                                }
                                
                            }
                            for (let i = 0; i < this.preparationDeck.deck.length; i++) {
                                console.log(this.preparationDeck.deck[i].events[0]);
                                console.log(id);
                                if (this.preparationDeck.deck[i].events[0].value === id) {
                                    this.preparationDeck.deck[i].xPos = -500;
                                    this.preparationDeck.deck[i].yPos = -500;
                                    this.preparationDeck.deck[i].state = CardStates.NOT_SELECTED;
                                    this.preparationDeck.deck[i].durtion = baseDuration;
                                    this.deckEvents[0].deck.push(this.preparationDeck.deck[i]);
                                    this.preparationDeck.deck.splice(i, 1);
                                }    
                            }
                            if (oiled){
                                this.defenderMinion.modifiedBaseHp -= 1;
                                this.defenderMinion.hp -= 3;
                            }
                        }
                    }
                    
    
                    this.defenderMinion.hp -= trueDamage;
                    this.defenderMinion.damageRecived = (trueDamage);
                    let attack;
                    if (this.attackerMinion.weapon === undefined || this.attackerMinion.weapon.type === "melee"){
                        globals.gameData.ataques[0].quantity++;
                        if (D20Attack <= 3){
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + this.defenderMinion.xSize / 2, this.defenderMinion.yPos + 20,25,2,"darkorange",MessageCategory.DAMAGE);
                        }
                        else if (D20Attack >= 18){
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived + "!", this.defenderMinion.xPos + this.defenderMinion.xSize / 2, this.defenderMinion.yPos + 20,55,2,"crimson",MessageCategory.DAMAGE);
                        }
                        else{
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + this.defenderMinion.xSize / 2, this.defenderMinion.yPos + 20,40,2,"red",MessageCategory.DAMAGE);
                        }
                        this.camara.initShake(5 + this.defenderMinion.damageRecived , 1.5);
                        this.state = AttackPhases.MELEE_ATTACK;
                    }
                    else{
                        globals.gameData.ataques[1].quantity++;
                        if (D20Attack <= 3){
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + this.defenderMinion.xSize / 2, this.defenderMinion.yPos + 20,25,2,"#48C9B0",MessageCategory.DAMAGE);
                        }
                        else if (D20Attack >= 18){
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived + "!", this.defenderMinion.xPos + this.defenderMinion.xSize / 2, this.defenderMinion.yPos + 20,55,2,"#145A32",MessageCategory.DAMAGE);
                        }
                        else{
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + this.defenderMinion.xSize / 2, this.defenderMinion.yPos + 20,40,2,"#1E8449",MessageCategory.DAMAGE);
                        }
                        this.initParticle(this.attackerMinion.weapon.name);
                        this.soundDistance();
                        this.state = AttackPhases.IS_ANY_MINION_DEAD;   
                    }
                    this.messages.temporalText.push(attack);
                }
                else{
                    this.state = AttackPhases.IS_ANY_MINION_DEAD;
                }
            break;

            case AttackPhases.IS_ANY_MINION_DEAD:
                let index;
                let selectedEvent
                for (let i = 0; i < this.defenderMinions.deck.length; i++){

                    if (this.defenderMinions.deck[i].hp <= 0 && !this.isAnyParticleOnGame()){
                        for (let j = 0; j < this.defenderMinions.deck[i].events.length;)
                            {
                                selectedEvent = this.defenderMinions.deck[i].events[j].parentEventCard;
                                selectedEvent.xPos = -500;
                                selectedEvent.yPos = -500;
                                this.defenderMinions.deck[i].deleteDesiredEffect(selectedEvent);
                                selectedEvent.setToBaseDuration();
                                this.deckEvents[0].deck.push(selectedEvent);
                                index = selectedEvent.parentDeck.deck.indexOf(selectedEvent);
                                selectedEvent.parentDeck.deck.splice(index,1);   
                                
                            }
                            
                        this.defenderMinions.deck.splice(i,1);

                        if (this.defenderMinion.events.length != 0){
                            for (let i = 0; i < this.defenderMinions.deck.length; i++) {
                                for (let j = 0; j < this.defenderMinions.deck[i].events.length; j++) {
                                    console.log("asdasdasd");
                                    
                                }
                            }
                        }
                    }
                    
                } 
                if (this.attackerMinion.weapon != undefined && (this.attackerMinion.weapon.durability <= 0 || (this.attackerMinion.weapon.amount <= 0 && this.attackerMinion.weapon.amount != null))){
                    this.attackerMinion.weapon.state = CardStates.NOT_SELECTED;
                    if (this.attackerMinion.weapon != undefined){
                        this.attackerMinion.weapon.amount = this.attackerMinion.weapon.baseAmount;
                    } 
                    this.attackerMinion.weapon.durability = this.attackerMinion.weapon.baseDurability;
                    this.attackerMinion.weapon.turnForUse = this.attackerMinion.weapon.baseTurnForUse;
                    this.attackerMinion.weapon.xPos = -500;
                    this.attackerMinion.weapon.yPos = -500;
                    this.deckEvents[0].deck.push(this.attackerMinion.weapon);
                    this.attackerMinion.weapon = undefined;
                    let attack = TemporalMessage.create("weapon broken", this.attackerMinion.xPos + this.attackerMinion.xSize / 2, this.attackerMinion.yPos + 20,25,2,"red",MessageCategory.DAMAGE);
                    this.messages.temporalText.push(attack);
                } 
                if (this.defenderMinion.weapon != undefined && (this.defenderMinion.weapon.durability <= 0 || (this.defenderMinion.weapon.amount <= 0 && this.defenderMinion.weapon.amount != null))){
                    this.defenderMinion.weapon.state = CardStates.NOT_SELECTED;
                    if (this.defenderMinion.weapon != undefined){
                        this.defenderMinion.weapon.amount = this.defenderMinion.weapon.baseAmount;
                    } 
                    this.defenderMinion.weapon.durability = this.defenderMinion.weapon.baseDurability;
                    this.defenderMinion.weapon.turnForUse = this.defenderMinion.weapon.baseTurnForUse;
                    this.defenderMinion.weapon.xPos = -500;
                    this.defenderMinion.weapon.yPos = -500;
                    this.deckEvents[0].deck.push(this.defenderMinion.weapon);
                    this.defenderMinion.weapon = undefined;
                    let attack = TemporalMessage.create("weapon broken", this.defenderMinion.xPos + this.defenderMinion.xSize / 2, this.defenderMinion.yPos + 40,25,2,"red",MessageCategory.DAMAGE);
                    this.messages.temporalText.push(attack);
                } 
                if (this.defenderMinion.weapon != undefined && this.defenderMinion.hp <= 0){
                    this.defenderMinion.weapon.state = CardStates.NOT_SELECTED;
                    if (this.defenderMinion.weapon != undefined){
                        this.defenderMinion.weapon.amount = this.defenderMinion.weapon.baseAmount;
                    } 
                    this.defenderMinion.weapon.durability = this.defenderMinion.weapon.baseDurability;
                    this.defenderMinion.weapon.turnForUse = this.defenderMinion.weapon.baseTurnForUse;
                    this.defenderMinion.weapon.xPos = -500;
                    this.defenderMinion.weapon.yPos = -500;
                    this.deckEvents[0].deck.push(this.defenderMinion.weapon);
                    this.defenderMinion.weapon = undefined;
                    let attack = TemporalMessage.create("weapon broken", this.defenderMinion.xPos + this.defenderMinion.xSize / 2, this.defenderMinion.yPos + 40,25,2,"red",MessageCategory.DAMAGE);
                    this.messages.temporalText.push(attack);
                } 
                if (!this.isAnyParticleOnGame()) {
                    this.state = AttackPhases.SELECTION;
                    return true;
                }

            
                          
        }
        return false;
    }

    returnDamageDealed(){
        return this.damageDealed;
    }
    defend(){     
    if(this.defenderMinion.weapon != undefined){
        this.display = true;
        
            if(this.buttons[1][0].isPressed === true ){
                console.log("pressed not defend");
                this.display = false;
                return false;
            }
            else if(this.buttons[1][1].isPressed === true){
                console.log("pressed defend");
                this.display = false;
                Particles.initShield(this.defenderMinion.xPos,this.defenderMinion.yPos,this.particlesArray);
                return true;
            }
            else{
                return -1;
            }
    }
    else{
        return false;
    }

    }

    isPosibleToAttack(attackerMinion, defenderMinion){

        let distanceX = (attackerMinion.xPos + attackerMinion.xSize) - (defenderMinion.xPos + defenderMinion.xSize); 
        let distanceY = (attackerMinion.yPos + attackerMinion.ySize) - (defenderMinion.yPos + defenderMinion.ySize); 


        if (attackerMinion.weapon === undefined){

            if(distanceX < 100 && distanceX > - 100 && distanceY < 300 && distanceY > - 300 ){
             
                return true;
            }
        }

        else if (attackerMinion.weapon.type === "melee"){
            if(distanceX < 100 && distanceX > - 100 && distanceY < 300 && distanceY > - 300 ){
          
                return true;
            }
        }

        else if (attackerMinion.weapon.type === "range"){
            if(distanceX < 200 && distanceX > - 200 && distanceY < 400 && distanceY > - 400 ){
        
                return true;
            }
        }
        else{

            return false;
        }
    }

    isPosibleToAttackHover(attackerMinion, defenderMinion){

        let distanceX = (attackerMinion.xPos + attackerMinion.xSize) - (defenderMinion.xPos + defenderMinion.xSize); 
        let distanceY = (attackerMinion.yPos + attackerMinion.ySize) - (defenderMinion.yPos + defenderMinion.ySize); 


        if (attackerMinion.weapon === undefined){

            if(distanceX < 100 && distanceX > - 100 && distanceY < 300 && distanceY > - 300 ){
             
                return true;
            }
        }

        else if (attackerMinion.weapon.type === "melee"){
            if(distanceX < 100 && distanceX > - 100 && distanceY < 300 && distanceY > - 300 ){
          
                return true;
            }
        }

        else if (attackerMinion.weapon.type === "range"){
            if(distanceX < 200 && distanceX > - 200 && distanceY < 400 && distanceY > - 400 ){
        
                return true;
            }
        }
        else{

            return false;
        }
    }

    isConfused(){
        let random = Math.floor(Math.random() * 2)
        for (let i = 0; i < this.defenderMinion.events.length; ++i)
        {
            if (this.defenderMinion.events[i].name === EffectId.CONFUSION){
                if (random === 0){
                    return true;
                }
            }
        }
        return false;
    }
    isStuned(){
        for (let i = 0; i < this.defenderMinion.events.length; ++i)
        {
            if (this.defenderMinion.events[i].name === EffectId.STUN){
                console.log("esta turbo stuneado");
                return true;
            }
        }
        return false;
    }

    soundMeele() {
        this.assets.currentSound = Sound.MELEE;
        this.assets.sounds[Sound.MELEE].volume = 1;
    }
    soundDistance() {
        this.assets.currentSound = Sound.MISSILE;
        this.assets.sounds[Sound.MISSILE].volume = 1;
    }
    initParticle(weapon){
        switch (weapon[0]) {
            case "Metal Cutlery":
                Particles.initFork(this.attackerMinion.xPos,this.attackerMinion.yPos,this.particlesArray,this.defenderMinion.xPos, this.defenderMinion.yPos);
                break;
            case "Melon":
                Particles.initWatermelon(this.attackerMinion.xPos,this.attackerMinion.yPos,this.particlesArray,this.defenderMinion.xPos, this.defenderMinion.yPos);
                break;
            case "Chandelier":
                Particles.initChandelier(this.attackerMinion.xPos,this.attackerMinion.yPos,this.particlesArray,this.defenderMinion.xPos, this.defenderMinion.yPos);
                break;
            case "Crossbow":
                Particles.initCrossbow(this.attackerMinion.xPos,this.attackerMinion.yPos,this.particlesArray,this.defenderMinion.xPos, this.defenderMinion.yPos);
                break;
        
            default:
                break;
        }
    }
    isAnyParticleOnGame(){
        for (let i = 0; i < this.particlesArray.length; i++) {
           if(this.particlesArray[i].id != ParticleType.EXPLOSION){
            return true;
           }
            
        }
        return false;
    }
} 