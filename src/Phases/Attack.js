import Phase from "./Phase.js"
import EventAttack from "../Events/EventAttack.js";
import TemporalMessage from "../Messages/TemporalMessages.js";
import { AttackPhases, EffectId, MessageCategory } from "../Constants.js";
import Message from "../Messages/Message.js";
import globals from "../globals.js";
export default class Attack extends Phase {
    constructor(name, attackerGrid, defenderGrid, attackerMinions, defenderMinions, messages, timers,buttons, deckEvents) {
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
                    //this.isPosibleToAttackHover();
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
                    attack = TemporalMessage.create("Confused", this.defenderMinion.xPos, this.defenderMinion.yPos + -10,25,2,"darkorange",MessageCategory.DAMAGE);
                    this.display = false;
                    this.Confused = true;
                }
                else if (this.isStuned() === true){
                    this.defending = true;
                    attack = TemporalMessage.create("Stuned", this.defenderMinion.xPos, this.defenderMinion.yPos + -10,25,2,"darkorange",MessageCategory.DAMAGE);
                    this.display = false;
                    this.Stuned = true;
                }
                this.messages.temporalText.push(attack);
                if(this.defending != -1){
                    this.state = AttackPhases.ATTACK;
                 }
                break;
w 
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
                    console.log(this.damageDealed , this.blockedDamage);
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
    
                    this.defenderMinion.hp -= trueDamage;
                    this.defenderMinion.damageRecived = (trueDamage);
                    let attack;
                    if (this.attackerMinion.weapon === undefined || this.attackerMinion.weapon.type === "melee"){
                        globals.gameData.ataques[0].quantity++;
                        if (D20Attack <= 3){
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20,25,2,"darkorange",MessageCategory.DAMAGE);
                        }
                        else if (D20Attack >= 18){
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived + "!", this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20,55,2,"crimson",MessageCategory.DAMAGE);
                        }
                        else{
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20,40,2,"red",MessageCategory.DAMAGE);
                        }
                    }
                    else{
                        globals.gameData.ataques[1].quantity++;
                        if (D20Attack <= 3){
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20,25,2,"#48C9B0",MessageCategory.DAMAGE);
                        }
                        else if (D20Attack >= 18){
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived + "!", this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20,55,2,"#145A32",MessageCategory.DAMAGE);
                        }
                        else{
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20,40,2,"#1E8449",MessageCategory.DAMAGE);
                        }
                    }
     
                    
                        //  this.messages.temporalText.push(attack2);
                         this.messages.temporalText.push(attack);
    
                  
                    
                     this.state = AttackPhases.IS_ANY_MINION_DEAD;
                     
                }
                else{
                    this.state = AttackPhases.IS_ANY_MINION_DEAD;
                }
    
                    break;

            case AttackPhases.IS_ANY_MINION_DEAD:

                let index;
                let selectedEvent

                for (let i = 0; i < this.defenderMinions.deck.length; i++){

                    if (this.defenderMinions.deck[i].hp <= 0){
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
                    }
                } 
                if (this.attackerMinion.weapon != undefined && (this.attackerMinion.weapon.durability <= 0 || (this.attackerMinion.weapon.amount <= 0 && this.attackerMinion.weapon.amount != null))){
                    this.attackerMinion.weapon = undefined;
                } 
                if (this.defenderMinion.weapon != undefined && (this.defenderMinion.weapon.durability <= 0 || (this.defenderMinion.weapon.amount <= 0 && this.defenderMinion.weapon.amount != null))){
                    this.defenderMinion.weapon = undefined;
                } 
               
                this.state = AttackPhases.SELECTION;
                return true;            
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
            console.log("asdasdasd");
            if (this.defenderMinion.events[i].name === EffectId.STUN){
                console.log("esta turbo stuneado");
                return true;
            }
        }
        return false;
    }
} 