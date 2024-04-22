import Phase from "./Phase.js"
import EventAttack from "./EventAttack.js";
import MessagePhases from "./MessagePhases.js";
import MessageAttack from "./MessageAttack.js";
import { AttackPhases } from "./Constants.js";
export default class Attack extends Phase {
    constructor(name, attackerGrid, defenderGrid, attackerMinions, defenderMinions, messages, timers,buttons) {
        super(name);

        this.attackerGrid = attackerGrid;
        this.defenderGrid = defenderGrid;
        this.attackerMinions = attackerMinions;
        this.defenderMinions = defenderMinions;
        this.messages = messages;
        this.countdownTexts = -1;
        this.timers = timers;
        this.buttons = buttons;
        this.display = false;
        this.state = AttackPhases.SELECTION;
        this.defending = -1;
        this.attackerMinion;
        this.defenderMinion;

        this.damageDealed;
    }

    execute() {
        
        if (this.countdownTexts === -1) ///primero elimina todos los textos anteriores
        {
            this.messages.splice(0);
            this.countdownTexts ++;
        }

        if (this.countdownTexts === 0) ///creamos los mensajes y cada mensaje tendra en orden numero ascendente
        {
            let texto = MessagePhases.create("Select one of your minions and next, select foe minion to attack"); ////hay que hacer un split en x word

            texto.cutInHalf(35); ///si el texto es muy largo corta por la mitad

            this.messages.push(texto);

            this.countdownTexts ++; 
     
        }

        switch (this.state) {
            case AttackPhases.SELECTION:
                if(this.attackerMinions.isAnyCardSelected() && this.defenderMinions.isAnyCardSelected()){

                    this.state = AttackPhases.COMPROBATION;

                }
                
                break;

            case AttackPhases.COMPROBATION:
                this.attackerMinion = this.attackerMinions.getCardSelected();
                this.defenderMinion = this.defenderMinions.getCardSelected();
                if(this.isPosibleToAttack(this.attackerMinion, this.defenderMinion)){
                    this.state = AttackPhases.DEFEND;
                }
                break;

            case AttackPhases.DEFEND:
                 this.defending = this.defend();
                 if(this.defending != -1){
                    this.state = AttackPhases.ATTACK;
                 }
                break;

            case AttackPhases.ATTACK:

                

                let eventAttack = new EventAttack("attack", this.attackerMinion, this.defenderMinion,this.defending); //"attack" lo utilizamos mediante constantes???               

                this.damageDealed = eventAttack.execute();
                 
                this.defenderMinion.hp -= (this.damageDealed + 1);
                this.defenderMinion.damageRecived = (this.damageDealed + 1);
                 //////////////////creacion texto events////////////////////////////////////////////////////
                 if (this.countdownTexts === 1) ///creamos los mensajes y cada mensaje tendra en orden numero ascendente
                 {
 
                     let attack = MessageAttack.create("-", this.damageDealed, this.attackerMinion, this.defenderMinion);
 
                     attack.timing = true;
 
                     attack.timingToAttack = true;
 
                     //create time or start time or wahtever
         
                     attack.cutInHalf(35); ///si el texto es muy largo corta por la mitad
         
                     this.messages.push(attack);
         
                     this.countdownTexts ++; 
              
                 }
                 this.state = AttackPhases.IS_ANY_MINION_DEAD;   

                break;

            case AttackPhases.IS_ANY_MINION_DEAD:

                for (let i = 0; i < this.defenderMinions.deck.length; i++){

                    if (this.defenderMinions.deck[i].hp <= 0){
                        this.defenderMinions.deck.splice(i,1);
                    }
                } 
                if (this.attackerMinion.weapon != undefined && (this.attackerMinion.weapon.durability <= 0 || (this.attackerMinion.weapon.amount <= 0 && this.attackerMinion.weapon.amount != null))){
                    this.attackerMinion.weapon = undefined;
                } 
                this.countdownTexts = -1; ///REINICIA CONTADOR AQUI TAMBIEN !!!!!!!
                this.state = AttackPhases.SELECTION;
                return true;            
        }

               


        this.countdownTexts = -1; ///REINICIA CONTADOR AQUI TAMBIEN !!!!!!!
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
}