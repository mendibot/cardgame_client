import Phase from "./Phase.js"
import EventFactory from "./EventFactory.js";
import EventAttack from "./EventAttack.js";
import MessagePhases from "./MessagePhases.js";
import MessageAttack from "./MessageAttack.js";
export default class Attack extends Phase {
    constructor(name, attackerGrid, defenderGrid, attackerMinions, defenderMinions, messages, timers) {
        super(name);

        this.attackerGrid = attackerGrid;
        this.defenderGrid = defenderGrid;
        this.attackerMinions = attackerMinions;
        this.defenderMinions = defenderMinions;
        this.messages = messages;
        this.countdownTexts = -1;
        this.timers = timers;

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
  
        if(this.attackerMinions.isAnyCardSelected() && this.defenderMinions.isAnyCardSelected()){
            let attackerMinion = this.attackerMinions.getCardSelected();
            let defenderMinion = this.defenderMinions.getCardSelected();
            // let attackerCell = this.attackerGrid.getCellSelected();
            // let defenderCell = this.attackerGrid.getCellSelected();
            if(this.isPosibleToAttack(attackerMinion, defenderMinion)){
                //console.log("Attacking");
                // let factoryEvent = new EventFactory (arrayDecks);
                let eventAttack = new EventAttack("attack", attackerMinion, defenderMinion); //"attack" lo utilizamos mediante constantes???               


                this.damageDealed = eventAttack.execute();

                defenderMinion.hp -= this.damageDealed;
                defenderMinion.damageRecived = this.damageDealed;

                //////////////////creacion texto events////////////////////////////////////////////////////
                if (this.countdownTexts === 1) ///creamos los mensajes y cada mensaje tendra en orden numero ascendente
                {
                    this.timers[0].value = 0;

                    //console.log(this.timers[0].value);

                    let attack = MessageAttack.create("-", this.damageDealed, attackerMinion, defenderMinion);

                    attack.timing = true;

                    //create time or start time or wahtever
        
                    attack.cutInHalf(35); ///si el texto es muy largo corta por la mitad
        
                    this.messages.push(attack);
        
                    this.countdownTexts ++; 
             
                }

                ////do splice when x Time comes

                /////////////////////////////////////////////////////////////////////////////////////////

                

                for (let i = 0; i < this.defenderMinions.deck.length; i++){

                    if (this.defenderMinions.deck[i].hp <= 0){
                    this.defenderMinions.deck.splice(i,1)
                    }
                }


                //this.messages.splice(0,this.countdownTexts); //elimina menssajes anteriores
                       
                this.countdownTexts = -1; //reinicia contador de textos
                
                    if (attackerMinion.weapon != undefined && (attackerMinion.weapon.durability <= 0 || (attackerMinion.weapon.amount <= 0 && attackerMinion.weapon.amount != null))){
                        attackerMinion.weapon = undefined;
                    }
                

                return true;
                
             }
        }

        this.countdownTexts = -1; ///REINICIA CONTADOR AQUI TAMBIEN !!!!!!!
        return false;
    }

    returnDamageDealed(){
        return this.damageDealed;
    }

    isPosibleToAttack(attackerMinion, defenderMinion){

        let distanceX = (attackerMinion.xPos + attackerMinion.xSize) - (defenderMinion.xPos + defenderMinion.xSize); 
        let distanceY = (attackerMinion.yPos + attackerMinion.ySize) - (defenderMinion.yPos + defenderMinion.ySize); 


        if (attackerMinion.weapon === undefined){

            if(distanceX < 100 && distanceX > - 100 && distanceY < 300 && distanceY > - 300 ){
                //console.log("posible");
                return true;
            }
        }

        else if (attackerMinion.weapon.type === "melee"){
            if(distanceX < 100 && distanceX > - 100 && distanceY < 300 && distanceY > - 300 ){
                //("posible");
                return true;
            }
        }

        else if (attackerMinion.weapon.type === "range"){
            if(distanceX < 200 && distanceX > - 200 && distanceY < 400 && distanceY > - 400 ){
                //console.log("posible");
                return true;
            }
        }
        else{
            // console.log("distance x" + distanceX);
            // console.log("distance y" + distanceY);
            //console.log("not posible");
            return false;
        }
    }
}